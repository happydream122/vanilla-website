
const languageSelector = document.querySelector(".language-selector")
const langBtn = document.querySelector(".lang-btn")
const langOptions = document.querySelectorAll(".lang-dropdown li")

const pagesSelector = document.querySelector(".pages-selector")
const pagesBtn = document.querySelector(".pages-btn")

const mobileMenuBtn = document.querySelector(".mobile-menu-btn")
const navLinks = document.querySelector(".nav-links")


langBtn.addEventListener("click", (e) => {
  e.stopPropagation()
  languageSelector.classList.toggle("open")
  pagesSelector.classList.remove("open")
})

pagesBtn.addEventListener("click", (e) => {
  e.stopPropagation()
  pagesSelector.classList.toggle("open")
  languageSelector.classList.remove("open")
})

document.addEventListener("click", (e) => {
  if (!e.target.closest(".language-selector")) languageSelector.classList.remove("open")
  if (!e.target.closest(".pages-selector")) pagesSelector.classList.remove("open")
})


mobileMenuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open")
})

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    languageSelector.classList.remove("open")
    pagesSelector.classList.remove("open")
  }
})


const translations = {
  en: {
    nav: ["Home", "Get in Touch", "Profiles"],
    navLearning: ["Home", "Courses", "Resources"],
    navProjects: ["Home", "All Projects"],
    pages: ["Contact", "Learning", "Projects"],

    contactTitle: "Get in Touch",
    contactDesc: "Feel free to reach out for collaborations or just a friendly hello!",
    placeholders: ["Your Name", "Your Email", "Your Message"],
    sendBtn: "Send Message",

    profilesTitle: "My Profiles",
    roles: ["@happydream122"],
    descriptions: [
      "Senior Software Developer with 8+ years of experience in full-stack development, system architecture, and team leadership. Check out my repositories and contributions!"
    ],
    links: ["View GitHub"],

    // Learning page
    learningHeroTitle: "Continuous Learning",
    learningHeroDesc: "My journey of growth, courses, certifications, and resources that fuel my passion for technology.",
    coursesTitle: "Courses & Certifications",
    resourcesTitle: "Learning Resources",
    course1Title: "Full Stack Development",
    course1Provider: "Meta (Coursera)",
    course1Desc: "Comprehensive full-stack web development course covering HTML, CSS, JavaScript, React, Node.js, databases, and deployment. Building production-ready applications with modern frameworks and best practices.",
    course2Title: "Advanced React",
    course2Provider: "Udemy",
    course2Desc: "Deep dive into React ecosystem including hooks, context API, state management, performance optimization, testing, and building scalable React applications with TypeScript.",
    course3Title: "UI/UX Design Mastery",
    course3Provider: "Interaction Design Foundation",
    course3Desc: "Learn design thinking, user research, prototyping, visual design principles, and creating intuitive user experiences. Master tools like Figma, Sketch, and Adobe XD.",
    resource1Title: "Documentation",
    resource1Desc: "MDN Web Docs, React Docs, Angular Docs, Vue.js Docs, and official documentation for all technologies I work with.",
    resource2Title: "Video Tutorials",
    resource2Desc: "FreeCodeCamp, Traversy Media, The Net Ninja, and other YouTube channels for hands-on coding tutorials.",
    resource3Title: "Practice Platforms",
    resource3Desc: "LeetCode, HackerRank, Codewars, and Frontend Mentor for coding challenges and real-world projects.",
    resource4Title: "Blogs & Articles",
    resource4Desc: "Dev.to, CSS-Tricks, Smashing Magazine, and Medium for staying updated with latest trends and best practices.",
    resource5Title: "Podcasts",
    resource5Desc: "Syntax, JavaScript Jabber, React Native Radio, and CodeNewbie for learning on the go and industry insights.",
    resource6Title: "Communities",
    resource6Desc: "Stack Overflow, GitHub Discussions, Reddit (r/webdev, r/reactjs), and Discord communities for peer learning.",
    viewCourse: "View Course",
    explore: "Explore →",
    watch: "Watch →",
    practice: "Practice →",
    read: "Read →",
    listen: "Listen →",
    join: "Join →",

    // Projects page
    projectsHeroTitle: "My Projects",
    projectsHeroDesc: "A collection of projects showcasing my skills in web development, design, and problem-solving.",
    allProjectsTitle: "All Projects",
    viewProject: "View Project →",

    footer: "Building the web, one line at a time."
  },

  es: {
    nav: ["Inicio", "Contacto", "Perfiles"],
    navLearning: ["Inicio", "Cursos", "Recursos"],
    navProjects: ["Inicio", "Todos los Proyectos"],
    pages: ["Contacto", "Aprendizaje", "Proyectos"],

    contactTitle: "Contáctame",
    contactDesc: "No dudes en escribirme para colaboraciones o simplemente para saludar.",
    placeholders: ["Tu Nombre", "Tu Correo", "Tu Mensaje"],
    sendBtn: "Enviar Mensaje",

    profilesTitle: "Mis Perfiles",
    roles: ["@happydream122"],
    descriptions: [
      "Desarrolladora de Software Senior con más de 8 años de experiencia en desarrollo full-stack, arquitectura de sistemas y liderazgo de equipos. ¡Revisa mis repositorios y contribuciones!"
    ],
    links: ["Ver GitHub"],

    // Learning page
    learningHeroTitle: "Aprendizaje Continuo",
    learningHeroDesc: "Mi viaje de crecimiento, cursos, certificaciones y recursos que alimentan mi pasión por la tecnología.",
    coursesTitle: "Cursos y Certificaciones",
    resourcesTitle: "Recursos de Aprendizaje",
    course1Title: "Desarrollo Full Stack",
    course1Provider: "Meta (Coursera)",
    course1Desc: "Curso completo de desarrollo web full-stack que cubre HTML, CSS, JavaScript, React, Node.js, bases de datos y despliegue. Construyendo aplicaciones listas para producción con frameworks modernos y mejores prácticas.",
    course2Title: "React Avanzado",
    course2Provider: "Udemy",
    course2Desc: "Profundización en el ecosistema React incluyendo hooks, API de contexto, gestión de estado, optimización de rendimiento, testing y construcción de aplicaciones React escalables con TypeScript.",
    course3Title: "Maestría en Diseño UI/UX",
    course3Provider: "Interaction Design Foundation",
    course3Desc: "Aprende design thinking, investigación de usuarios, prototipado, principios de diseño visual y creación de experiencias de usuario intuitivas. Domina herramientas como Figma, Sketch y Adobe XD.",
    resource1Title: "Documentación",
    resource1Desc: "MDN Web Docs, React Docs, Angular Docs, Vue.js Docs y documentación oficial de todas las tecnologías con las que trabajo.",
    resource2Title: "Tutoriales en Video",
    resource2Desc: "FreeCodeCamp, Traversy Media, The Net Ninja y otros canales de YouTube para tutoriales de programación prácticos.",
    resource3Title: "Plataformas de Práctica",
    resource3Desc: "LeetCode, HackerRank, Codewars y Frontend Mentor para desafíos de programación y proyectos del mundo real.",
    resource4Title: "Blogs y Artículos",
    resource4Desc: "Dev.to, CSS-Tricks, Smashing Magazine y Medium para mantenerse actualizado con las últimas tendencias y mejores prácticas.",
    resource5Title: "Podcasts",
    resource5Desc: "Syntax, JavaScript Jabber, React Native Radio y CodeNewbie para aprender sobre la marcha e insights de la industria.",
    resource6Title: "Comunidades",
    resource6Desc: "Stack Overflow, GitHub Discussions, Reddit (r/webdev, r/reactjs) y comunidades de Discord para aprendizaje entre pares.",
    viewCourse: "Ver Curso",
    explore: "Explorar →",
    watch: "Ver →",
    practice: "Practicar →",
    read: "Leer →",
    listen: "Escuchar →",
    join: "Unirse →",

    // Projects page
    projectsHeroTitle: "Mis Proyectos",
    projectsHeroDesc: "Una colección de proyectos que muestran mis habilidades en desarrollo web, diseño y resolución de problemas.",
    allProjectsTitle: "Todos los Proyectos",
    viewProject: "Ver Proyecto →",

    footer: "Construyendo la web, una línea a la vez."
  },

  fr: {
    nav: ["Accueil", "Contact", "Profils"],
    navLearning: ["Accueil", "Cours", "Ressources"],
    navProjects: ["Accueil", "Tous les Projets"],
    pages: ["Contact", "Apprentissage", "Projets"],

    contactTitle: "Me contacter",
    contactDesc: "N'hésitez pas à me contacter pour des collaborations ou simplement dire bonjour.",
    placeholders: ["Votre Nom", "Votre Email", "Votre Message"],
    sendBtn: "Envoyer le message",

    profilesTitle: "Mes Profils",
    roles: ["@happydream122"],
    descriptions: [
      "Développeuse Logiciel Senior avec plus de 8 ans d'expérience en développement full-stack, architecture de systèmes et leadership d'équipe. Découvrez mes dépôts et contributions !"
    ],
    links: ["Voir GitHub"],

    // Learning page
    learningHeroTitle: "Apprentissage Continu",
    learningHeroDesc: "Mon parcours de croissance, cours, certifications et ressources qui alimentent ma passion pour la technologie.",
    coursesTitle: "Cours et Certifications",
    resourcesTitle: "Ressources d'Apprentissage",
    course1Title: "Développement Full Stack",
    course1Provider: "Meta (Coursera)",
    course1Desc: "Cours complet de développement web full-stack couvrant HTML, CSS, JavaScript, React, Node.js, bases de données et déploiement. Construire des applications prêtes pour la production avec des frameworks modernes et les meilleures pratiques.",
    course2Title: "React Avancé",
    course2Provider: "Udemy",
    course2Desc: "Plongée approfondie dans l'écosystème React incluant hooks, API de contexte, gestion d'état, optimisation des performances, tests et construction d'applications React évolutives avec TypeScript.",
    course3Title: "Maîtrise du Design UI/UX",
    course3Provider: "Interaction Design Foundation",
    course3Desc: "Apprenez le design thinking, la recherche utilisateur, le prototypage, les principes de design visuel et la création d'expériences utilisateur intuitives. Maîtrisez des outils comme Figma, Sketch et Adobe XD.",
    resource1Title: "Documentation",
    resource1Desc: "MDN Web Docs, React Docs, Angular Docs, Vue.js Docs et documentation officielle pour toutes les technologies avec lesquelles je travaille.",
    resource2Title: "Tutoriels Vidéo",
    resource2Desc: "FreeCodeCamp, Traversy Media, The Net Ninja et autres chaînes YouTube pour des tutoriels de codage pratiques.",
    resource3Title: "Plateformes de Pratique",
    resource3Desc: "LeetCode, HackerRank, Codewars et Frontend Mentor pour des défis de codage et des projets réels.",
    resource4Title: "Blogs et Articles",
    resource4Desc: "Dev.to, CSS-Tricks, Smashing Magazine et Medium pour rester à jour avec les dernières tendances et meilleures pratiques.",
    resource5Title: "Podcasts",
    resource5Desc: "Syntax, JavaScript Jabber, React Native Radio et CodeNewbie pour apprendre en déplacement et insights de l'industrie.",
    resource6Title: "Communautés",
    resource6Desc: "Stack Overflow, GitHub Discussions, Reddit (r/webdev, r/reactjs) et communautés Discord pour l'apprentissage entre pairs.",
    viewCourse: "Voir le Cours",
    explore: "Explorer →",
    watch: "Regarder →",
    practice: "Pratiquer →",
    read: "Lire →",
    listen: "Écouter →",
    join: "Rejoindre →",

    // Projects page
    projectsHeroTitle: "Mes Projets",
    projectsHeroDesc: "Une collection de projets démontrant mes compétences en développement web, design et résolution de problèmes.",
    allProjectsTitle: "Tous les Projets",
    viewProject: "Voir le Projet →",

    footer: "Construire le web, une ligne à la fois."
  }
}

function setLanguage(lang) {
  const t = translations[lang]

  // Navigation - check which page we're on
  const navLinks = document.querySelectorAll(".nav-links a")
  if (navLinks.length > 0) {
    const currentPath = window.location.pathname
    if (currentPath.includes('learning.html')) {
      navLinks.forEach((el, i) => el.textContent = t.navLearning[i] || t.nav[i])
    } else if (currentPath.includes('projects.html')) {
      navLinks.forEach((el, i) => el.textContent = t.navProjects[i] || t.nav[i])
    } else {
      navLinks.forEach((el, i) => el.textContent = t.nav[i])
    }
  }

  document.querySelectorAll(".pages-dropdown a").forEach((el, i) => el.textContent = t.pages[i])

  // Contact page elements (if they exist)
  const contactTitle = document.querySelector(".contact-left-title h2")
  if (contactTitle) {
    contactTitle.textContent = t.contactTitle
    document.querySelector(".contact-left-title p").textContent = t.contactDesc
    document.querySelectorAll(".contact-input").forEach((el, i) => {
      el.placeholder = t.placeholders[i]
    })
    const contactBtn = document.querySelector(".contact-btn")
    if (contactBtn && contactBtn.childNodes[0]) {
      contactBtn.childNodes[0].textContent = t.sendBtn + " "
    }
  }

  // Profiles section (if it exists)
  const profilesTitle = document.querySelector(".profiles-section .section-title")
  if (profilesTitle) {
    profilesTitle.textContent = t.profilesTitle
    document.querySelectorAll(".profile-role").forEach((el, i) => el.textContent = t.roles[i] || el.textContent)
    document.querySelectorAll(".profile-description").forEach((el, i) => el.textContent = t.descriptions[i] || el.textContent)
    document.querySelectorAll(".profile-link").forEach((el, i) => {
      if (el.lastChild && t.links[i]) {
        el.lastChild.textContent = " " + t.links[i]
      }
    })
  }

  // Learning page elements
  const learningHeroTitleEl = document.querySelector("#learning-hero-title")
  if (learningHeroTitleEl) {
    learningHeroTitleEl.textContent = t.learningHeroTitle
    const learningHeroDescEl = document.querySelector("#learning-hero-desc")
    if (learningHeroDescEl) learningHeroDescEl.textContent = t.learningHeroDesc
  }
  
  const coursesTitleEl = document.querySelector("#courses-title")
  if (coursesTitleEl) coursesTitleEl.textContent = t.coursesTitle
  
  const resourcesTitleEl = document.querySelector("#resources-title")
  if (resourcesTitleEl) resourcesTitleEl.textContent = t.resourcesTitle

  // Update course cards using data-course and data-translate attributes
  const course1Card = document.querySelector("[data-course='1']")
  if (course1Card) {
    const course1Title = course1Card.querySelector("[data-translate='course1Title']")
    const course1Provider = course1Card.querySelector("[data-translate='course1Provider']")
    const course1Desc = course1Card.querySelector("[data-translate='course1Desc']")
    if (course1Title) course1Title.textContent = t.course1Title
    if (course1Provider) course1Provider.textContent = t.course1Provider
    if (course1Desc) course1Desc.textContent = t.course1Desc
  }

  const course2Card = document.querySelector("[data-course='2']")
  if (course2Card) {
    const course2Title = course2Card.querySelector("[data-translate='course2Title']")
    const course2Provider = course2Card.querySelector("[data-translate='course2Provider']")
    const course2Desc = course2Card.querySelector("[data-translate='course2Desc']")
    if (course2Title) course2Title.textContent = t.course2Title
    if (course2Provider) course2Provider.textContent = t.course2Provider
    if (course2Desc) course2Desc.textContent = t.course2Desc
  }

  const course3Card = document.querySelector("[data-course='3']")
  if (course3Card) {
    const course3Title = course3Card.querySelector("[data-translate='course3Title']")
    const course3Provider = course3Card.querySelector("[data-translate='course3Provider']")
    const course3Desc = course3Card.querySelector("[data-translate='course3Desc']")
    if (course3Title) course3Title.textContent = t.course3Title
    if (course3Provider) course3Provider.textContent = t.course3Provider
    if (course3Desc) course3Desc.textContent = t.course3Desc
  }
  
  // Update all viewCourse links
  document.querySelectorAll("[data-translate='viewCourse']").forEach(el => {
    el.textContent = t.viewCourse
  })

  // Update resource cards using IDs
  const resource1Title = document.querySelector("#resource-1-title")
  const resource1Desc = document.querySelector("#resource-1-desc")
  const resource1Link = document.querySelector("#resource-1-link")
  if (resource1Title) resource1Title.textContent = t.resource1Title
  if (resource1Desc) resource1Desc.textContent = t.resource1Desc
  if (resource1Link) resource1Link.textContent = t.explore

  const resource2Title = document.querySelector("#resource-2-title")
  const resource2Desc = document.querySelector("#resource-2-desc")
  const resource2Link = document.querySelector("#resource-2-link")
  if (resource2Title) resource2Title.textContent = t.resource2Title
  if (resource2Desc) resource2Desc.textContent = t.resource2Desc
  if (resource2Link) resource2Link.textContent = t.watch

  const resource3Title = document.querySelector("#resource-3-title")
  const resource3Desc = document.querySelector("#resource-3-desc")
  const resource3Link = document.querySelector("#resource-3-link")
  if (resource3Title) resource3Title.textContent = t.resource3Title
  if (resource3Desc) resource3Desc.textContent = t.resource3Desc
  if (resource3Link) resource3Link.textContent = t.practice

  const resource4Title = document.querySelector("#resource-4-title")
  const resource4Desc = document.querySelector("#resource-4-desc")
  const resource4Link = document.querySelector("#resource-4-link")
  if (resource4Title) resource4Title.textContent = t.resource4Title
  if (resource4Desc) resource4Desc.textContent = t.resource4Desc
  if (resource4Link) resource4Link.textContent = t.read

  const resource5Title = document.querySelector("#resource-5-title")
  const resource5Desc = document.querySelector("#resource-5-desc")
  const resource5Link = document.querySelector("#resource-5-link")
  if (resource5Title) resource5Title.textContent = t.resource5Title
  if (resource5Desc) resource5Desc.textContent = t.resource5Desc
  if (resource5Link) resource5Link.textContent = t.listen

  const resource6Title = document.querySelector("#resource-6-title")
  const resource6Desc = document.querySelector("#resource-6-desc")
  const resource6Link = document.querySelector("#resource-6-link")
  if (resource6Title) resource6Title.textContent = t.resource6Title
  if (resource6Desc) resource6Desc.textContent = t.resource6Desc
  if (resource6Link) resource6Link.textContent = t.join

  // Projects page elements
  const projectsHeroTitleEl = document.querySelector("#projects-hero-title")
  if (projectsHeroTitleEl) {
    projectsHeroTitleEl.textContent = t.projectsHeroTitle
  }
  const projectsHeroDescEl = document.querySelector("#projects-hero-desc")
  if (projectsHeroDescEl) {
    projectsHeroDescEl.textContent = t.projectsHeroDesc
  }
  const projectsTitleEl = document.querySelector("#projects-title")
  if (projectsTitleEl) {
    projectsTitleEl.textContent = t.allProjectsTitle
  }

  // Footer
  const footerTagline = document.querySelector(".footer-tagline")
  if (footerTagline) {
    footerTagline.textContent = t.footer
  }
}


langOptions.forEach(option => {
  option.addEventListener("click", () => {
    const lang = option.dataset.lang
    localStorage.setItem("language", lang)
    setLanguage(lang)

    langBtn.innerHTML = `${lang.toUpperCase()} <span class="arrow">▼</span>`
    langOptions.forEach(o => o.classList.remove("active"))
    option.classList.add("active")

    languageSelector.classList.remove("open")
  })
})


const savedLanguage = localStorage.getItem("language") || "en"
setLanguage(savedLanguage)

langBtn.innerHTML = `${savedLanguage.toUpperCase()} <span class="arrow">▼</span>`
langOptions.forEach(o =>
  o.classList.toggle("active", o.dataset.lang === savedLanguage)
)
