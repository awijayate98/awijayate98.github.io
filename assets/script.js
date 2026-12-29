// Tahun di footer
document.getElementById("year").textContent = new Date().getFullYear();

// ============================================================
// Render kartu project dari PROJECTS (assets/projects.js)
// ============================================================
const grid = document.getElementById("project-grid");

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[c]);
}

function renderProjects() {
  if (typeof PROJECTS === "undefined" || !Array.isArray(PROJECTS)) return;

  grid.innerHTML = PROJECTS.map((p) => {
    const tags = (p.tags || [])
      .map((t) => `<span class="tag">${esc(t)}</span>`)
      .join("");

    const links = p.links || {};
    const linkHtml = [
      links.paper && `<a class="card-link" href="${esc(links.paper)}" target="_blank" rel="noopener">Paper ↗</a>`,
      links.code && `<a class="card-link" href="${esc(links.code)}" target="_blank" rel="noopener">Code ↗</a>`,
      links.demo && `<a class="card-link" href="${esc(links.demo)}" target="_blank" rel="noopener">Demo ↗</a>`,
    ]
      .filter(Boolean)
      .join("");

    return `
      <article class="card">
        <span class="card-year">${esc(p.year || "")}</span>
        <h3 class="card-title">${esc(p.title)}</h3>
        <p class="card-desc">${esc(p.description)}</p>
        <div class="card-tags">${tags}</div>
        ${linkHtml ? `<div class="card-links">${linkHtml}</div>` : ""}
      </article>
    `;
  }).join("");
}

renderProjects();

// ============================================================
// Tema: "rose" (Gundam Red Rose) & "butterfly" (Black Rose)
// ============================================================
const THEMES = {
  rose: { color: "#f1efea" },
  butterfly: { color: "#0a0b0d" },
};

const root = document.documentElement;
const metaThemeColor = document.getElementById("theme-color");
const themeButtons = document.querySelectorAll("[data-theme-btn]");

function applyTheme(name) {
  if (!THEMES[name]) name = "rose";
  root.setAttribute("data-theme", name);
  localStorage.setItem("theme", name);
  if (metaThemeColor) metaThemeColor.setAttribute("content", THEMES[name].color);
  themeButtons.forEach((btn) => {
    const active = btn.dataset.themeBtn === name;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

const savedTheme = localStorage.getItem("theme");
applyTheme(savedTheme && THEMES[savedTheme] ? savedTheme : "rose");

themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => applyTheme(btn.dataset.themeBtn));
});
