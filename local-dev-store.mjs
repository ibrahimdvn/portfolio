import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { readFile, rename, writeFile } from "node:fs/promises";
import { json, sameOrigin } from "./netlify/lib/security.mjs";

const COOKIE_NAME = "icd_admin_session";
const SESSION_TTL_MS = 30 * 60 * 1000;
const BODY_LIMIT = 2 * 1024 * 1024;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;

function digest(value) {
  return createHash("sha256").update(value).digest("hex");
}

function requestToken(request) {
  const cookies = request.headers.get("cookie") || "";
  for (const part of cookies.split(";")) {
    const [name, ...value] = part.trim().split("=");
    if (name === COOKIE_NAME) return value.join("=");
  }
  return "";
}

function setCookie(request, token, maxAge) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`;
}

function contentShape(value) {
  return {
    projects: Array.isArray(value?.projects) ? value.projects : [],
    notes: Array.isArray(value?.notes) ? value.notes : [],
    podcasts: Array.isArray(value?.podcasts) ? value.podcasts : []
  };
}

function constantTimeMatch(value, expected) {
  const suppliedHash = createHash("sha256").update(String(value)).digest();
  const expectedHash = createHash("sha256").update(String(expected)).digest();
  return timingSafeEqual(suppliedHash, expectedHash);
}

export function createLocalDevStore({ seedPath, contentPath, username, password }) {
  let content;
  const sessions = new Map();
  const failures = new Map();

  async function initialize() {
    try {
      content = contentShape(JSON.parse(await readFile(contentPath, "utf8")));
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
      content = contentShape(JSON.parse(await readFile(seedPath, "utf8")));
    }
  }

  function isAuthenticated(request) {
    const token = requestToken(request);
    const expiresAt = sessions.get(digest(token));
    if (!token || !expiresAt) return false;
    if (expiresAt <= Date.now()) {
      sessions.delete(digest(token));
      return false;
    }
    return true;
  }

  async function handle(request, pathname, ip) {
    if (pathname === "/api/content") {
      if (request.method === "GET") return json(200, { content, storageMode: "local-file" });
      if (request.method !== "PUT") return json(405, { message: "Bu istek yöntemi desteklenmiyor." }, { allow: "GET, PUT" });
      if (!sameOrigin(request)) return json(403, { message: "İstek doğrulanamadı." });
      if (!isAuthenticated(request)) return json(401, { message: "İçeriği kaydetmek için yönetici girişi gerekli." });
      const raw = await request.text();
      if (new TextEncoder().encode(raw).byteLength > BODY_LIMIT) return json(413, { message: "İçerik çok büyük." });
      let body;
      try { body = JSON.parse(raw || "{}"); } catch { return json(400, { message: "İçerik okunamadı." }); }
      if (!body?.content || !Array.isArray(body.content.projects) || !Array.isArray(body.content.notes) || (body.content.podcasts !== undefined && !Array.isArray(body.content.podcasts))) {
        return json(400, { message: "İçerik biçimi geçersiz." });
      }
      const nextContent = contentShape(body.content);
      const temporaryPath = `${contentPath}.tmp`;
      await writeFile(temporaryPath, JSON.stringify(nextContent, null, 2), "utf8");
      await rename(temporaryPath, contentPath);
      content = nextContent;
      return json(200, { saved: true, storageMode: "local-file" });
    }

    if (pathname === "/api/session") {
      return json(200, { authenticated: isAuthenticated(request) });
    }

    if (pathname === "/api/logout") {
      if (request.method !== "POST") return json(405, { message: "Bu istek yöntemi desteklenmiyor." }, { allow: "POST" });
      if (!sameOrigin(request)) return json(403, { message: "İstek doğrulanamadı." });
      const token = requestToken(request);
      if (token) sessions.delete(digest(token));
      return json(200, { authenticated: false }, { "set-cookie": setCookie(request, "", 0) });
    }

    if (pathname === "/api/login") {
      if (request.method !== "POST") return json(405, { message: "Bu istek yöntemi desteklenmiyor." }, { allow: "POST" });
      if (!sameOrigin(request)) return json(403, { message: "İstek doğrulanamadı." });
      if (!username || !password) return json(503, { message: "Yerel yönetici hesabı .env dosyasında tanımlı değil." });
      const now = Date.now();
      const attempt = failures.get(ip);
      if (attempt?.blockedUntil > now) {
        return json(429, { message: "Çok fazla başarısız deneme yapıldı. Bir süre sonra yeniden dene." }, { "retry-after": String(Math.ceil((attempt.blockedUntil - now) / 1000)) });
      }
      const raw = await request.text();
      if (new TextEncoder().encode(raw).byteLength > 4096) return json(400, { message: "Giriş bilgileri okunamadı." });
      let body;
      try { body = JSON.parse(raw || "{}"); } catch { return json(400, { message: "Giriş bilgileri okunamadı." }); }
      const suppliedUsername = typeof body.username === "string" ? body.username.trim() : "";
      const suppliedPassword = typeof body.password === "string" ? body.password : "";
      const valid = suppliedUsername.length <= 64 && suppliedPassword.length <= 1024 &&
        constantTimeMatch(suppliedUsername, username.trim()) && constantTimeMatch(suppliedPassword, password);
      if (!valid) {
        const count = attempt?.windowEndsAt > now ? attempt.count + 1 : 1;
        failures.set(ip, { count, windowEndsAt: attempt?.windowEndsAt > now ? attempt.windowEndsAt : now + LOGIN_WINDOW_MS, blockedUntil: count >= 5 ? now + LOGIN_WINDOW_MS : 0 });
        return json(count >= 5 ? 429 : 401, { message: count >= 5 ? "Çok fazla başarısız deneme yapıldı. Bir süre sonra yeniden dene." : "Kullanıcı adı veya şifre hatalı. Yeniden dene." });
      }
      failures.delete(ip);
      const token = randomBytes(32).toString("base64url");
      sessions.set(digest(token), now + SESSION_TTL_MS);
      return json(200, { authenticated: true }, { "set-cookie": setCookie(request, token, Math.floor(SESSION_TTL_MS / 1000)) });
    }

    return json(404, { message: "API yolu bulunamadı." });
  }

  return { initialize, handle, isAuthenticated };
}
