import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { labels, portfolio as data } from "./content.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const output = join(root, "dist");
const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);

function render(language) {
  const text = labels[language];
  const prefix = language === "tr" ? "../" : "";
  const localize = (value) => {
    const result = typeof value === "string" ? value : value?.[language];
    if (typeof result !== "string") throw new Error(`Missing ${language} translation: ${JSON.stringify(value)}`);
    return result;
  };
  const t = (value) => escape(localize(value));

  function externalLink(label, url) {
    if (!url) return "";
    let parsed;
    try {
      parsed = new URL(url);
    } catch {
      throw new Error(`Invalid URL for ${label}: ${url}`);
    }
    if (!["http:", "https:"].includes(parsed.protocol)) {
      throw new Error(`URL for ${label} must use http or https: ${url}`);
    }
    return `<a class="text-link" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)} <span aria-hidden="true">↗</span><span class="sr-only"> (${escape(text.newTab)})</span></a>`;
  }

  function image(project) {
    if (!project.image) return "";
    if (!localize(project.imageAlt)) throw new Error(`Add ${language} imageAlt for ${project.name}.`);
    if (/^[a-z][a-z\d+.-]*:/i.test(project.image) && !/^https?:\/\//i.test(project.image)) {
      throw new Error(`Image for ${project.name} must use an http(s) URL or a relative path.`);
    }
    const src = /^(https?:\/\/|\/)/i.test(project.image) ? project.image : prefix + project.image;
    return `<img class="project-image" src="${escape(src)}" alt="${t(project.imageAlt)}" loading="lazy" decoding="async">`;
  }

  function section(number, title, id, body) {
    return `<section class="section" id="${id}" aria-labelledby="${id}-heading">
      <div class="section-label"><span>${number} /</span><h2 id="${id}-heading">${escape(title)}</h2></div>
      <div class="section-content">${body}</div>
    </section>`;
  }

  function backgroundEntries(entries) {
    return entries.map((entry) => `<article class="background-entry">
      <div><h4>${t(entry.role)}</h4><p class="organization">${t(entry.organization)}</p></div>
      ${entry.date ? `<p class="date">${t(entry.date)}</p>` : ""}
      <p class="background-description">${t(entry.description)}</p>
    </article>`).join("");
  }

  const projects = data.projects.map((project, index) => `<article class="project">
    <div class="project-number">${String(index + 1).padStart(2, "0")}</div>
    <div class="project-content">
      <h3>${t(project.name)}</h3>
      <p class="project-description">${t(project.description)}</p>
      ${image(project)}
      <p class="project-tech">${project.technologies.map(t).join(' <span aria-hidden="true">/</span> ')}</p>
      <div class="project-links">${externalLink(text.source, project.repository)}${externalLink(text.live, project.live)}</div>
    </div>
  </article>`).join("");
  const technologyRows = data.technologies.map((group) => `<div class="technology-row">
    <dt>${t(group.category)}</dt><dd>${group.items.map(t).join(", ")}</dd>
  </div>`).join("");
  const email = data.contact.email;
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error(`Invalid contact email: ${email}`);
  const contactLinks = [
    email ? `<a class="text-link" href="mailto:${escape(email)}">${escape(email)} <span aria-hidden="true">↗</span></a>` : `<span class="contact-placeholder">${escape(text.emailPlaceholder)}</span>`,
    ...data.contact.links.map((link) => externalLink(localize(link.label), link.url) || `<span class="contact-placeholder">[${t(link.label)}: ${escape(text.linkPlaceholder)}]</span>`),
  ].join("");

  return `<!doctype html>
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${t(data.seo.description)}">
  <meta name="color-scheme" content="dark">
  <title>${t(data.name)} | ${t(data.title)}</title>
  <link rel="icon" type="image/svg+xml" href="${prefix}logo.svg">
  <link rel="stylesheet" href="${prefix}styles.css">
  <link rel="alternate" hreflang="en" href="${language === "en" ? "./" : "../"}">
  <link rel="alternate" hreflang="tr" href="${language === "en" ? "tr/" : "./"}">
</head>
<body>
  <a class="skip-link" href="#main">${escape(text.skip)}</a>
  <header class="site-header" id="home">
    <div class="header-inner wrap">
      <a class="brand" href="#home" aria-label="${t(data.name)} | ${escape(text.home)}"><img class="brand-mark" src="${prefix}logo.svg" alt="" width="40" height="40"><span>${t(data.name)}</span></a>
      <div class="header-actions">
        <nav class="main-nav" aria-label="${escape(text.navigation)}"><ul>
          <li><a href="#home">${escape(text.home)}</a></li><li><a href="#about">${escape(text.about)}</a></li><li><a href="#projects">${escape(text.projects)}</a></li><li><a href="#technologies">${escape(text.technologies)}</a></li><li><a href="#contact">${escape(text.contact)}</a></li>
        </ul></nav>
        <nav class="language-switch" aria-label="${escape(text.language)}">
          <a href="${language === "en" ? "./" : "../"}" hreflang="en" lang="en"${language === "en" ? ' aria-current="page"' : ""}>EN</a><span aria-hidden="true">/</span><a href="${language === "en" ? "tr/" : "./"}" hreflang="tr" lang="tr"${language === "tr" ? ' aria-current="page"' : ""}>TR</a>
        </nav>
      </div>
    </div>
  </header>
  <main id="main" class="wrap">
    <section class="intro" aria-labelledby="intro-heading">
      <div class="intro-main">
        <p class="eyebrow">${escape(text.personalPortfolio)} <span class="eyebrow-separator">/</span> ${escape(text.introduction)}</p>
        <h1 id="intro-heading">${t(data.name)}</h1>
        <p class="intro-title">${t(data.title)}</p>
        <p class="intro-copy">${t(data.introduction)}</p>
        <a class="intro-link" href="#projects">${escape(text.explore)} <span aria-hidden="true">↓</span></a>
      </div>
      <aside class="intro-aside" aria-label="${escape(text.personalDetails)}">
        <div><span class="meta-label">${escape(text.basedIn)}</span><p>${t(data.location)}</p></div>
        <div><span class="meta-label">${escape(text.focus)}</span><p>${t(data.status)}</p></div>
      </aside>
    </section>
    ${section("01", text.about, "about", `<div class="about-copy">${data.about.map((paragraph) => `<p>${t(paragraph)}</p>`).join("")}</div>`)}
    ${section("02", text.selectedProjects, "projects", `<div class="section-intro"><p>${escape(text.projectIntro)}</p><span>${escape(text.projectIndex)}</span></div><div class="project-list">${projects}</div>`)}
    ${section("03", text.technologies, "technologies", `<p class="section-lead">${escape(text.technologyIntro)}</p><dl class="technology-list">${technologyRows}</dl>`)}
    ${section("04", text.background, "background", `${data.experience.length ? `<div class="background-group"><h3 class="group-label">${escape(text.experience)}</h3>${backgroundEntries(data.experience)}</div>` : ""}${data.education.length ? `<div class="background-group"><h3 class="group-label">${escape(text.education)}</h3>${backgroundEntries(data.education)}</div>` : ""}`)}
    ${section("05", text.contact, "contact", `<p class="contact-heading">${escape(text.contactHeading)}</p><p class="contact-copy">${escape(text.contactCopy)}</p><div class="contact-links">${contactLinks}</div>`)}
  </main>
  <footer class="site-footer wrap"><p>© ${new Date().getFullYear()} ${t(data.name)}</p><p>${t(data.footer)}</p><a href="#home">${escape(text.backToTop)} ↑</a></footer>
</body>
</html>`;
}

for (const language of ["en", "tr"]) {
  const directory = language === "tr" ? join(output, "tr") : output;
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "index.html"), render(language));
}
cpSync(join(root, "styles.css"), join(output, "styles.css"));
if (existsSync(join(root, "public"))) cpSync(join(root, "public"), output, { recursive: true });
console.log("Built English and Turkish portfolios to dist/");
