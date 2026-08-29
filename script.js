/* ==========================================================
   FLUX MEDIA — Project Showcase behavior
   Relies on PROJECTS / CATEGORIES from projects.js
   Every project links directly to its live website in a new tab.
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Helpers ---------- */
  function getHost(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch (e) {
      return "";
    }
  }

  /* ---------- Mobile nav ---------- */
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileMenuClose = document.getElementById("mobileMenuClose");

  function openMenu() {
    mobileMenu.classList.add("is-open");
    mobileMenu.setAttribute("aria-hidden", "false");
    navToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeMenu() {
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  navToggle.addEventListener("click", openMenu);
  mobileMenuClose.addEventListener("click", closeMenu);
  mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  /* ---------- Render featured project ---------- */
  const featured = PROJECTS.find(p => p.featured) || PROJECTS[0];
  const featuredEl = document.getElementById("featuredProject");

  if (featured) {
    featuredEl.href = featured.url;
    featuredEl.target = "_blank";
    featuredEl.rel = "noopener noreferrer";
    featuredEl.setAttribute(
      "aria-label",
      `View the ${featured.title} live website (opens in a new tab)`
    );
    featuredEl.innerHTML = `
      <div class="fp-image">
        <img src="${featured.image}" alt="Preview of the ${featured.title} website homepage" loading="eager" decoding="async">
      </div>
      <div class="fp-body">
        <p class="fp-label">Featured Project</p>
        <h3>${featured.title}</h3>
        <p class="fp-category">${featured.category}</p>
        <p class="fp-desc">${featured.description}</p>
        <span class="fp-link">View Project <span class="arrow">&rarr;</span></span>
      </div>
    `;
  }

  /* ---------- Render filter buttons ---------- */
  const filterBar = document.getElementById("filterBar");
  let activeCategory = "All";

  CATEGORIES.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (cat === "All" ? " is-active" : "");
    btn.textContent = cat;
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", cat === "All" ? "true" : "false");
    btn.addEventListener("click", () => {
      activeCategory = cat;
      filterBar.querySelectorAll(".filter-btn").forEach(b => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
      });
      applyFilter();
    });
    filterBar.appendChild(btn);
  });

  /* ---------- Render project cards ---------- */
  const grid = document.getElementById("projectGrid");
  const emptyState = document.getElementById("emptyState");

  const regularProjects = PROJECTS.filter(p => p !== featured);

  regularProjects.forEach(project => {
    const card = document.createElement("a");
    card.className = "project-card reveal";
    card.dataset.category = project.category;
    card.href = project.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    card.setAttribute(
      "aria-label",
      `View the ${project.title} live website (opens in a new tab)`
    );

    card.innerHTML = `
      <div class="project-image">
        <img src="${project.image}" alt="Preview of the ${project.title} website" loading="lazy" decoding="async">
      </div>
      <div class="project-info">
        <p class="project-category">${project.category}</p>
        <h3>${project.title}</h3>
        <p class="project-desc">${project.description}</p>
        <div class="project-meta">
          <span class="project-url">${getHost(project.url)}</span>
          <span class="view-link">View Project <span class="arrow">&rarr;</span></span>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  function applyFilter() {
    const cards = grid.querySelectorAll(".project-card");
    let visibleCount = 0;
    cards.forEach(card => {
      const match = activeCategory === "All" || card.dataset.category === activeCategory;
      card.classList.toggle("is-hidden", !match);
      if (match) visibleCount++;
    });
    emptyState.hidden = visibleCount !== 0;
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (mobileMenu.classList.contains("is-open")) closeMenu();
    }
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("is-visible"));
  }

  /* ---------- Initial filter state ---------- */
  applyFilter();
});
