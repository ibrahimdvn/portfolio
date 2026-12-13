import { json, sessionIsValid } from "../db/security.mjs";

export default async function sessionHandler(request) {
  try { return json(200, { authenticated: await sessionIsValid(request) }); }
  catch (error) {
    console.error("Oturum doğrulama veritabanı hatası:", error.code || error.name || "Error");
    return json(503, { authenticated: false, message: "Oturum doğrulanamadı." });
  }
}
