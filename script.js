// 1. Mobile menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  console.log("Menu toggled:", isOpen);});

  // Close menu after clicking a link on mobile
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 2. Projects data array
const projects = [
  {
    number: "01",
    visualClass: "canteen-visual",
    symbol: "☕",
    bannerTitle: "SMART CANTEEN",
    caption: "A smarter way to order.",
    category: "WEB DEVELOPMENT",
    title: "Smart Canteen Management System",
    description:
      "A responsive digital canteen platform that makes food discovery and ordering easier for college students through an interactive menu and ordering experience.",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://amruthapeddu36-maker.github.io/Smart-Canteen-Management-System/"
  },
  {
    number: "02",
    visualClass: "planner-visual",
    symbol: "✎",
    bannerTitle: "STUDY PLANNER",
    caption: "Plan. Track. Achieve.",
    category: "C++ DEVELOPMENT",
    title: "Student Study Planner & Progress Tracker",
    description:
      "A terminal-based C++ application that helps students organize subjects, set study goals, record completed hours and monitor progress using visual console progress bars.",
    tags: ["C++", "Arrays", "Functions"],
    link: "https://amruthapeddu36-maker.github.io/Student-Study--Planner-Tracker/"
  },
  {
    number: "03",
    visualClass: "plant-visual",
    symbol: "❀",
    bannerTitle: "DIGITAL PLANT TRACKER",
    caption: "Growing greener habits.",
    category: "WEB DEVELOPMENT",
    title: "Digital Plant Tracker",
    description:
      "A simple and responsive plant-care application that helps users manage their plants, track watering schedules and organize daily plant-maintenance routines.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    link: "https://amruthapeddu36-maker.github.io/Plant-Care-Tracker/"
  }
];

// 3. Render project cards into #projects-container
const projectsContainer = document.querySelector("#projects-container");

function renderProjects(projectList) {
  if (!projectsContainer) return;

  projectsContainer.innerHTML = projectList
    .map(
      (project) => `
        <article class="project-card">
          <div class="project-visual ${project.visualClass}">
            <span class="project-number">${project.number}</span>
            <div class="visual-symbol">${project.symbol}</div>
            <p>${project.bannerTitle}</p>
            <span class="visual-caption">${project.caption}</span>
          </div>

          <div class="project-info">
            <span class="project-category">${project.category}</span>
            <h3>${project.title}</h3>
            <p>${project.description}</p>

            <div class="project-tags">
              ${project.tags.map((tag) => `<span>${tag}</span>`).join("")}
            </div>

            <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="project-link">
              Explore Project <span>↗️</span>
            </a>
          </div>
        </article>
      `
    )
    .join("");
}

renderProjects(projects);

