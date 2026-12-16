// Edit this file, then run `npm run build`. Leave optional URLs empty to hide their links.
export const portfolio = {
  name: "İbrahim Can Düven",
  title: { en: "Full-Stack Developer", tr: "Full-Stack Geliştirici" },
  introduction: {
    en: "I build web applications with a focus on backend architecture, API development, and thoughtful data design.",
    tr: "Backend mimarisi, API geliştirme ve özenli veri tasarımına odaklanarak web uygulamaları geliştiriyorum.",
  },
  location: "Balıkesir, Türkiye",
  status: { en: "Backend engineering & API design", tr: "Backend mühendisliği ve API tasarımı" },
  about: [
    {
      en: "I’m a full-stack developer interested in structured, maintainable, and database-driven web applications. My work centers on backend engineering, relational data modeling, and functional interfaces.",
      tr: "Yapılandırılmış, sürdürülebilir ve veri tabanı odaklı web uygulamalarıyla ilgilenen bir full-stack geliştiriciyim. Çalışmalarım backend mühendisliği, ilişkisel veri modelleme ve işlevsel arayüzler üzerine yoğunlaşıyor.",
    },
    {
      en: "I studied Computer Programming at Hitit University and participated in an Erasmus+ exchange in Šiauliai, Lithuania. I approach development by understanding the problem, designing practical solutions, and continually improving my skills.",
      tr: "Hitit Üniversitesi'nde Bilgisayar Programcılığı eğitimi aldım ve Litvanya'nın Šiauliai kentinde Erasmus+ değişim programına katıldım. Geliştirme sürecinde problemi anlamaya, pratik çözümler tasarlamaya ve becerilerimi sürekli geliştirmeye önem veriyorum.",
    },
  ],
  projects: [
    {
      name: "Network Learning Platform",
      description: { en: "An educational platform for exploring computer networks through structured lessons, interactive simulations, and technical references.", tr: "Bilgisayar ağlarını yapılandırılmış dersler, etkileşimli simülasyonlar ve teknik kaynaklarla keşfetmeye yönelik bir eğitim platformu." },
      technologies: ["Python", "FastAPI", "Jinja2"],
      repository: "https://github.com/ibrahimdvn/Network-Learning-Platform",
      live: "",
      image: "",
      imageAlt: "",
    },
    {
      name: "CineScope",
      description: { en: "A film discovery and community platform that integrates movie data from the TMDB API.", tr: "TMDB API üzerinden film verilerini kullanan bir film keşif ve topluluk platformu." },
      technologies: ["PHP", "Laravel", "MySQL", "TMDB API"],
      repository: "https://github.com/ibrahimdvn/CineScope",
      live: "",
      image: "",
      imageAlt: "",
    },
    {
      name: "SupportDesk",
      description: { en: "A support ticket management system with role-based access, API workflows, and relational data modeling.", tr: "Rol tabanlı erişim, API iş akışları ve ilişkisel veri modelleme içeren bir destek talebi yönetim sistemi." },
      technologies: ["React", "TypeScript", "ASP.NET Core", "PostgreSQL"],
      repository: "https://github.com/ibrahimdvn/supportdesk",
      live: "",
      image: "",
      imageAlt: "",
    },
    {
      name: "SkyCast",
      description: { en: "A weather dashboard using the Open-Meteo API to provide current conditions and forecasts.", tr: "Güncel hava koşulları ve tahminler için Open-Meteo API kullanan bir hava durumu paneli." },
      technologies: ["PHP", "Laravel", "Open-Meteo API"],
      repository: "https://github.com/ibrahimdvn/SkyCast",
      live: "",
      image: "",
      imageAlt: "",
    },
    {
      name: "loop",
      description: { en: "A minimal social platform built around server-side rendering and database-backed interactions.", tr: "Sunucu taraflı işleme ve veri tabanı destekli etkileşimler üzerine kurulu minimal bir sosyal platform." },
      technologies: ["PHP", "Laravel", "Blade"],
      repository: "https://github.com/ibrahimdvn/loop",
      live: "",
      image: "",
      imageAlt: "",
    },
  ],
  technologies: [
    { category: { en: "Programming languages", tr: "Programlama dilleri" }, items: ["PHP", "Python", "JavaScript", "SQL"] },
    { category: { en: "Frontend development", tr: "Frontend geliştirme" }, items: ["HTML", "CSS", "Tailwind CSS"] },
    { category: { en: "Backend development", tr: "Backend geliştirme" }, items: ["Laravel", "Django", "REST API"] },
    { category: { en: "Databases", tr: "Veri tabanları" }, items: ["MySQL", { en: "Relational data modeling", tr: "İlişkisel veri modelleme" }] },
    { category: { en: "Tools & platforms", tr: "Araçlar ve platformlar" }, items: ["Git", "Docker"] },
  ],
  experience: [],
  education: [
    {
      organization: { en: "Hitit University", tr: "Hitit Üniversitesi" },
      role: { en: "Associate Degree in Computer Programming", tr: "Bilgisayar Programcılığı Ön Lisans" },
      date: "",
      description: { en: "Participated in the Erasmus+ exchange program in Šiauliai, Lithuania.", tr: "Litvanya'nın Šiauliai kentinde Erasmus+ değişim programına katıldım." },
    },
  ],
  contact: {
    email: "ibrahimcanduven1@gmail.com",
    links: [
      { label: "GitHub", url: "https://github.com/ibrahimdvn" },
      { label: "ORCID", url: "https://orcid.org/0009-0005-1113-0315" },
    ],
  },
  seo: {
    description: { en: "İbrahim Can Düven is a full-stack developer focused on backend engineering, APIs, and maintainable web applications.", tr: "İbrahim Can Düven; backend mühendisliği, API'ler ve sürdürülebilir web uygulamalarına odaklanan bir full-stack geliştiricidir." },
  },
  footer: { en: "A personal space on the web.", tr: "Web üzerinde kişisel bir alan." },
};

export const labels = {
  en: {
    skip: "Skip to content", home: "Home", about: "About", projects: "Projects",
    technologies: "Technologies", contact: "Contact", background: "Background",
    navigation: "Main navigation", language: "Language", newTab: "opens in a new tab",
    personalPortfolio: "Personal portfolio", introduction: "Introduction",
    explore: "Explore selected work", personalDetails: "Personal details",
    basedIn: "Based in", focus: "Current focus", selectedProjects: "Selected projects",
    projectIntro: "A selection of personal work.", projectIndex: "Project index",
    source: "Source", live: "Live site", technologyIntro: "The tools and technologies I work with.",
    experience: "Experience", education: "Education", contactHeading: "Get in touch.",
    contactCopy: "Find me through the links below.", emailPlaceholder: "[Your email address]",
    linkPlaceholder: "Add link", backToTop: "Back to top",
  },
  tr: {
    skip: "İçeriğe geç", home: "Ana sayfa", about: "Hakkımda", projects: "Projeler",
    technologies: "Teknolojiler", contact: "İletişim", background: "Geçmiş",
    navigation: "Ana menü", language: "Dil", newTab: "yeni sekmede açılır",
    personalPortfolio: "Kişisel portföy", introduction: "Giriş",
    explore: "Seçili projeleri incele", personalDetails: "Kişisel bilgiler",
    basedIn: "Konum", focus: "Güncel odağım", selectedProjects: "Seçili projeler",
    projectIntro: "Kişisel çalışmalarımdan bir seçki.", projectIndex: "Proje dizini",
    source: "Kaynak kodu", live: "Canlı site", technologyIntro: "Çalıştığım araç ve teknolojiler.",
    experience: "Deneyim", education: "Eğitim", contactHeading: "İletişime geçin.",
    contactCopy: "Aşağıdaki bağlantılardan bana ulaşabilirsiniz.", emailPlaceholder: "[E-posta adresiniz]",
    linkPlaceholder: "Bağlantı ekle", backToTop: "Başa dön",
  },
};
