/* ==========================================================
   Colombo HCI Lab — shared layout + data-driven rendering
   Content lives in /data/*.json — edit those files to update the site; no HTML changes needed for routine updates.
   ========================================================== */

const NAV_LINKS = [
  { href: "/", label: "Home", key: "home" },
  { href: "/Research/", label: "Research", key: "research" },
  { href: "/publications/", label: "Publications", key: "publications" },
  { href: "/Team/", label: "Team", key: "team" },
  { href: "/Contact/", label: "Contact", key: "contact" },
];

function esc(s) {
  return String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}

/* ---------- Header & footer ---------- */
function renderLayout() {
  const page = document.body.dataset.page || "";
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="nav-wrap">
      <a href="/" class="brand">
        <img src="/images/logo.png" alt="Colombo HCI Lab logo" />
        <span>Colombo HCI Lab<small>University of Colombo School of Computing</small></span>
      </a>
      <button class="hamburger" aria-label="Toggle navigation" aria-expanded="false">&#9776;</button>
      <nav aria-label="Main navigation">
        <ul class="nav-menu" id="mainNav">
          ${NAV_LINKS.map(
            (l) =>
              `<li><a href="${l.href}" class="${l.key === page ? "active" : ""}">${l.label}</a></li>`,
          ).join("")}
        </ul>
      </nav>
    </div>`;
  document.body.prepend(header);

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="container footer-grid">
      <div>
        <strong style="color:#fff">Colombo HCI Lab</strong><br/>
        University of Colombo School of Computing<br/>
        35 Reid Avenue, Colombo 07, Sri Lanka
      </div>
      <nav class="foot-nav" aria-label="Footer navigation">
        ${NAV_LINKS.map((l) => `<a href="${l.href}">${l.label}</a>`).join("")}
      </nav>
      <div>&copy; ${new Date().getFullYear()} Colombo HCI Lab</div>
    </div>`;
  document.body.append(footer);

  const burger = header.querySelector(".hamburger");
  const menu = header.querySelector(".nav-menu");
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  document.addEventListener("click", (e) => {
    if (!header.contains(e.target)) menu.classList.remove("open");
  });
}

async function loadJSON(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Failed to load ${path}`);
  return res.json();
}

function personCard(p, role = "") {
  const links = [
    p.web
      ? `<a href="${esc(p.web)}" target="_blank" rel="noopener">Web</a>`
      : "",
    p.linkedin
      ? `<a href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`
      : "",
    p.github
      ? `<a href="${esc(p.github)}" target="_blank" rel="noopener">GitHub</a>`
      : "",
    p.email ? `<a href="${esc(p.email)}">Email</a>` : "",
  ]
    .filter(Boolean)
    .join("");
  return `
    <article class="person">
      <img src="${esc(p.photo || "/images/default.jpg")}" alt="Portrait of ${esc(p.name)}" loading="lazy" />
      <div class="p-body">
        <h3>${esc(p.name)}</h3>
        ${role || p.role ? `<div class="role">${esc(role || p.role)}</div>` : ""}
        <div class="links">${links}</div>
      </div>
    </article>`;
}

/* ---------- Page renderers ---------- */
async function renderHome() {
  const data = await loadJSON("/data/index.json");
  const banner = document.getElementById("bannerDescription");
  if (banner && data.bannerDescription)
    banner.textContent = data.bannerDescription;

    const projects = document.getElementById("projectsGrid");
    if (projects) {
      const pj = await loadJSON("/data/project.json");
      projects.innerHTML = [...pj.projects]
        .reverse()
        .map((p) => {
          const title = p.shortName || p.name;
          const link =
            "/Research/#" +
            (p.id || p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
          return `
      <article class="card">
        <img class="thumb" src="${esc(p.image)}" alt="${esc(title)}" loading="lazy" />
        <div class="card-body">
          <h3><a href="${esc(link)}">${esc(title)}</a></h3>
          <p class="meta">${p.researchers.map(esc).join(", ")}</p>
          <a class="card-link" href="${esc(link)}">Learn more &rarr;</a>
        </div>
      </article>`;
        })
        .join("");
      const step = () => projects.clientWidth * 0.8;
      document
        .querySelector(".car-btn.prev")
        ?.addEventListener("click", () =>
          projects.scrollBy({ left: -step(), behavior: "smooth" }),
        );
      document
        .querySelector(".car-btn.next")
        ?.addEventListener("click", () =>
          projects.scrollBy({ left: step(), behavior: "smooth" }),
        );
    }

  const news = document.getElementById("newsList");
  if (news) {
    news.innerHTML = data.news
      .map(
        (n) => `
      <li class="news-item">
        <span class="news-date">${esc(n.date)}</span>
<h3>${n.link ? `<a href="${esc(n.link)}" ${/^https?:/.test(n.link) ? 'target="_blank" rel="noopener"' : ""}>${n.heading.replace(/<em>(.*?)<\/em>/g, "<em>$1</em>")}</a>` : n.heading.replace(/<em>(.*?)<\/em>/g, "<em>$1</em>")}</h3>      </li>`,
      )
      .join("");
  }
}

async function renderResearch() {
  const data = await loadJSON("/data/project.json");
  const banner = document.getElementById("bannerDescription");
  if (banner && data.bannerDescription)
    banner.textContent = data.bannerDescription;

  const wrap = document.getElementById("projectsDetail");
  if (wrap) {
    wrap.innerHTML = [...data.projects]
      .reverse()
      .map(
        (p) => `
      <article class="project-row" id="${esc(p.id || p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"))}">
        <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" />
        <div>
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.description)}</p>
          ${p.progress ? `<ul class="progress">${p.progress.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
          ${
            p.website || p.Tool
              ? `<p class="project-links">${[
                  ["Website", p.website],
                  ["Tool", p.Tool],
                ]
                  .filter(([, url]) => url)
                  .map(
                    ([label, url]) =>
                      `<a href="${esc(url)}" target="_blank" rel="noopener">${label} &rarr;</a>`,
                  )
                  .join("")}</p>`
              : ""
          }
          <p class="researchers"><strong>Researchers:</strong> ${p.researchers.map(esc).join(", ")}</p>
        </div>
      </article>`,
      )
      .join("");

    // Rows are added after the page loads, so jump to the linked one now
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
}

async function renderPublications() {
  const data = await loadJSON("/data/publications.json");
  const banner = document.getElementById("bannerDescription");
  if (banner && data.bannerDescription)
    banner.textContent = data.bannerDescription;
  const scholar = document.getElementById("scholarLink");
  if (scholar && data.scholarLink) scholar.href = data.scholarLink;

  const wrap = document.getElementById("pubList");
  if (!wrap) return;
  const years = [...new Set(data.publications.map((p) => p.year))];
  wrap.innerHTML = years
    .map(
      (y) => `
    <h2 class="pub-year">${esc(y)}</h2>
    ${data.publications
      .filter((p) => p.year === y)
      .map(
        (p) => `
      <article class="pub-item">
        <h3>${esc(p.title)}</h3>
        <div class="authors">${esc(p.authors)}</div>
        <span class="venue">${esc(p.venue)}</span>
        ${p.note ? `<span class="note">${esc(p.note)}</span>` : ""}
        ${p.description ? `<p class="authors" style="margin-top:10px">${esc(p.description)}</p>` : ""}
        <div class="links">
          ${p.pdf ? `<a href="${esc(p.pdf)}" target="_blank" rel="noopener">PDF</a>` : ""}
          ${p.doi ? `<a href="${esc(p.doi)}" target="_blank" rel="noopener">DOI / Web</a>` : ""}
        </div>
      </article>`,
      )
      .join("")}`,
    )
    .join("");
}

async function renderTeam() {
  const data = await loadJSON("/data/team.json");
  const banner = document.getElementById("bannerDescription");
  if (banner && data.bannerDescription)
    banner.textContent = data.bannerDescription;

  const lead = document.getElementById("leadCard");
  if (lead && data.lead) {
    const p = data.lead;
    lead.innerHTML = `
      <article class="person featured">
        <img src="${esc(p.photo)}" alt="Portrait of ${esc(p.name)}" />
        <div class="p-body">
          <h3>${esc(p.name)}</h3>
          <div class="role">${esc(p.role)}</div>
          <p class="bio">${esc(p.bio)}</p>
          <div class="links">
            ${p.web ? `<a href="${esc(p.web)}" target="_blank" rel="noopener">Website</a>` : ""}
            ${p.linkedin ? `<a href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>` : ""}
            ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener">GitHub</a>` : ""}
            ${p.email ? `<a href="${esc(p.email)}">Email</a>` : ""}
          </div>
        </div>
      </article>`;
  }

  const sections = [
    ["directorGrid", data.director ? [data.director] : []],
    ["raGrid", data.currentmembers || []],
    ["fourthYearGrid", data.fourthYears || []],
    ["volunteerGrid", data.volunteers || []],
    ["collabGrid", data.collaborators || []],
    ["pastmem", data.pastmembers || []],
  ];
  for (const [id, people] of sections) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = people.map((p) => personCard(p)).join("");
  }
}

async function renderContact() {
  const data = await loadJSON("/data/contact.json");
  const banner = document.getElementById("bannerDescription");
  if (banner && data.bannerDescription)
    banner.textContent = data.bannerDescription;
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderLayout();
  const page = document.body.dataset.page;
  const renderers = {
    home: renderHome,
    research: renderResearch,
    publications: renderPublications,
    team: renderTeam,
    contact: renderContact,
  };
  if (renderers[page]) renderers[page]().catch(console.error);
});
