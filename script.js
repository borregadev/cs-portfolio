// ===== Sample Projects Data (Replace with your own) =====
const PROJECTS = [
  {
    title: "Pathfinding Visualizer",
    category: "Algorithms",
    summary: "Interactive grid visualizer comparing A*, Dijkstra, and BFS with weighted obstacles and step-by-step playback.",
    tech: ["TypeScript", "Canvas API", "Algorithms"],
    github: "https://github.com/yourusername/pathfinding-visualizer",
    demo: "https://borrega.dev/pathfinding"
  },
  {
    title: "Mini HTTP/1.1 Server",
    category: "Systems",
    summary: "Multithreaded TCP web server built from scratch with static file serving, MIME detection, and basic keep-alive support.",
    tech: ["C++", "Sockets", "POSIX Threads"],
    github: "https://github.com/yourusername/mini-http-server",
    demo: null
  },
  {
    title: "Course Scheduler API",
    category: "Web",
    summary: "REST API that resolves university timetable conflicts using constraint backtracking and caches results in Redis.",
    tech: ["Node.js", "PostgreSQL", "Docker"],
    github: "https://github.com/yourusername/course-scheduler",
    demo: "https://borrega.dev/scheduler"
  },
  {
    title: "Log Anomaly Detector",
    category: "ML / Data",
    summary: "Lightweight pipeline that parses server logs and flags unusual request spikes using Isolation Forests.",
    tech: ["Python", "scikit-learn", "FastAPI"],
    github: "https://github.com/yourusername/log-anomaly-detector",
    demo: null
  }
];

// ===== DOM Elements =====
const htmlEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const filterGroup = document.getElementById("filterGroup");
const projectsGrid = document.getElementById("projectsGrid");
const projectCount = document.getElementById("projectCount");
const emailBtn = document.getElementById("emailBtn");

// ===== Theme Toggle Logic =====
const SUN_ICON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
const MOON_ICON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

const systemThemeQuery = window.matchMedia("(prefers-color-scheme: dark)");

function getSystemTheme() {
  return systemThemeQuery.matches ? "dark" : "light";
}

function setTheme(theme) {
  htmlEl.setAttribute("data-theme", theme);
  themeToggle.innerHTML = theme === "dark" ? SUN_ICON : MOON_ICON;
  themeToggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
}

// Initialize to the system theme on load/refresh
setTheme(getSystemTheme());

// Follow live changes to the system theme
systemThemeQuery.addEventListener("change", (e) => {
  setTheme(e.matches ? "dark" : "light");
});

// Manual toggle for the current session only (no localStorage)
themeToggle.addEventListener("click", () => {
  const current = htmlEl.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
});

// ===== Email Button (Copy on Desktop, Mailto on Mobile) =====
if (emailBtn) {
  emailBtn.addEventListener("click", (e) => {
    const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
    if (isMobile) return;

    e.preventDefault();
    navigator.clipboard.writeText("crborrega@gmail.com").then(() => {
      const original = emailBtn.textContent;
      emailBtn.textContent = "Copied!";
      setTimeout(() => {
        emailBtn.textContent = original;
      }, 1800);
    });
  });
}

// ===== Category Filter & Rendering =====
let activeCategory = "All";

function getCategories() {
  const unique = new Set(PROJECTS.map((p) => p.category));
  return ["All", ...unique];
}

function renderFilters() {
  const categories = getCategories();
  filterGroup.innerHTML = categories
    .map(
      (cat) => `
      <button
        type="button"
        class="filter-btn ${cat === activeCategory ? "active" : ""}"
        data-category="${cat}"
      >
        ${cat}
      </button>
    `
    )
    .join("");

  filterGroup.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-category");
      renderFilters();
      renderProjects();
    });
  });
}

function renderProjects() {
  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  projectCount.textContent = `${filtered.length} ${filtered.length === 1 ? "project" : "projects"}`;

  projectsGrid.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card">
        <div class="card-header">
          <h2 class="card-title">${project.title}</h2>
          <span class="card-category">${project.category}</span>
        </div>
        <p class="card-summary">${project.summary}</p>
        <ul class="tech-list">
          ${project.tech.map((t) => `<li class="tech-tag">${t}</li>`).join("")}
        </ul>
        <div class="card-actions">
          <a href="${project.github}" target="_blank" rel="noopener" class="btn">Code</a>
          ${
            project.demo
              ? `<a href="${project.demo}" target="_blank" rel="noopener" class="btn btn-primary">Live Demo</a>`
              : ""
          }
        </div>
      </article>
    `
    )
    .join("");
}

// ===== Init =====
renderFilters();
renderProjects();