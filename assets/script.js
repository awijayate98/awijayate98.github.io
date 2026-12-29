// Tahun di footer
document.getElementById("year").textContent = new Date().getFullYear();

// ============================================================
// Render kartu project dari PROJECTS (assets/projects.js)
// Klik kartu -> buka modal detail (tidak langsung ke GitHub)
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

  grid.innerHTML = PROJECTS.map((p, i) => {
    const tags = (p.tags || [])
      .map((t) => `<span class="tag">${esc(t)}</span>`)
      .join("");

    return `
      <article class="card" tabindex="0" role="button" data-project-index="${i}" aria-label="Lihat detail project ${esc(p.title)}">
        <span class="card-year">${esc(p.year || "")}</span>
        <h3 class="card-title">${esc(p.title)}</h3>
        <p class="card-desc">${esc(p.description)}</p>
        <div class="card-tags">${tags}</div>
        <span class="card-cta">Lihat detail <span class="card-arrow" aria-hidden="true">→</span></span>
      </article>
    `;
  }).join("");
}

renderProjects();

// ============================================================
// Modal detail project
// ============================================================
const modal = document.getElementById("project-modal");
const modalTag = document.getElementById("modal-tag");
const modalTitle = document.getElementById("modal-title");
const modalMeta = document.getElementById("modal-meta");
const modalDesc = document.getElementById("modal-desc");
const modalDetails = document.getElementById("modal-details");
const modalGallery = document.getElementById("modal-gallery");
const modalLinks = document.getElementById("modal-links");
const modalCloseBtn = modal ? modal.querySelector(".modal-close") : null;
let lastFocused = null;

function openProject(i) {
  const p = typeof PROJECTS !== "undefined" ? PROJECTS[i] : null;
  if (!p || !modal) return;

  lastFocused = document.activeElement;

  modalTag.textContent = p.year ? `Project Detail // ${p.year}` : "Project Detail";
  modalTitle.textContent = p.title || "";
  modalMeta.innerHTML = (p.tags || [])
    .map((t) => `<span class="tag">${esc(t)}</span>`)
    .join("");
  modalDesc.textContent = p.description || "";
  modalDetails.textContent = p.details || "";
  modalDetails.hidden = !p.details;

  const images = p.images || [];
  modalGallery.innerHTML = images
    .map(
      (src) => `
      <figure class="shot">
        <img src="${esc(src)}" alt="Dokumentasi ${esc(p.title)}" loading="lazy" onerror="this.closest('.shot').remove()" />
      </figure>`
    )
    .join("");
  modalGallery.hidden = images.length === 0;

  const links = p.links || {};
  const linkHtml = [
    links.code &&
      `<a class="btn btn-primary" href="${esc(links.code)}" target="_blank" rel="noopener">Lihat di GitHub ↗</a>`,
    links.paper &&
      `<a class="btn" href="${esc(links.paper)}" target="_blank" rel="noopener">Paper ↗</a>`,
    links.demo &&
      `<a class="btn" href="${esc(links.demo)}" target="_blank" rel="noopener">Demo ↗</a>`,
  ]
    .filter(Boolean)
    .join("");
  modalLinks.innerHTML = linkHtml || `<span class="modal-nolink">Link belum tersedia.</span>`;

  modal.hidden = false;
  document.body.classList.add("modal-open");
  if (modalCloseBtn) modalCloseBtn.focus();
}

function closeModal() {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}

if (modal) {
  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) openProject(Number(card.dataset.projectIndex));
  });

  grid.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest(".card");
    if (!card) return;
    e.preventDefault();
    openProject(Number(card.dataset.projectIndex));
  });

  modal.addEventListener("click", (e) => {
    if (e.target.closest("[data-close-modal]")) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

// ============================================================
// Tema: "rose" (Red Rose) & "butterfly" (Black Rose)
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
