import { articles, categories, projects, site } from "/content.js";

const root = document.querySelector("#page-content");
const esc = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const articleUrl = (article) => `/${article.category}/${article.slug}`;
const categoryFor = (slug) => categories.find((category) => category.slug === slug);
const dateLabel = (date) => date ? new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(new Date(date)) : "";

function articleCard(article, index = 0) {
  return `<a class="article-card" href="${articleUrl(article)}">
    ${article.cover?.src ? `<span class="article-thumb"><img src="${esc(article.cover.src)}" alt="${esc(article.cover.alt || "")}" loading="lazy" /></span>` : ""}
    <span class="card-index">${String(index + 1).padStart(2, "0")}</span>
    <span class="card-copy"><span class="eyebrow">${esc(categoryFor(article.category)?.short || article.category)}${article.date ? ` <i>·</i> ${esc(dateLabel(article.date))}` : ""}</span>
      <span class="card-title">${esc(article.title)}</span><span class="card-summary">${esc(article.summary || "")}</span></span>
    <span class="card-arrow" aria-hidden="true">↗</span>
  </a>`;
}

function emptyState(label) {
  return `<div class="empty-state"><span class="empty-mark">✳</span><p>Nothing published here yet.</p><span>${esc(label)} will appear here when it’s ready.</span></div>`;
}

function home() {
  const featured = articles.find((article) => article.featured) || articles[0];
  const latest = articles.filter((article) => article !== featured).slice(0, 4);
  return `<section class="hero wrap">
      <div class="hero-kicker"><span class="kicker-line"></span> A PERSONAL JOURNAL & PORTFOLIO</div>
      <h1>A place for<br /><em>ideas and work.</em></h1>
      <div class="hero-bottom"><p>${esc(site.introduction)}</p><a class="text-link" href="/about">A little about me <span>↗</span></a></div>
      <span class="hero-index">01 <i>/</i> 04</span>
    </section>
    <section class="featured-section wrap"><div class="section-heading"><span class="eyebrow">FEATURED WRITING</span><span class="section-rule"></span><span class="eyebrow">01</span></div>${featured ? `<a class="featured" href="${articleUrl(featured)}">${featured.cover?.src ? `<img class="featured-image" src="${esc(featured.cover.src)}" alt="${esc(featured.cover.alt || "")}" loading="lazy" />` : ""}<span class="featured-copy"><span class="featured-label">SELECTED ARTICLE</span><span class="featured-title">${esc(featured.title)}</span>${featured.subtitle ? `<span class="featured-subtitle">${esc(featured.subtitle)}</span>` : ""}<span class="featured-summary">${esc(featured.summary || "")}</span><span class="featured-meta">${esc(categoryFor(featured.category)?.short || featured.category)} ${featured.date ? `· ${esc(dateLabel(featured.date))}` : ""} <b>Read article ↗</b></span></span></a>` : emptyState("Featured writing")}</section>
    <section class="latest-section wrap"><div class="section-heading"><span class="eyebrow">RECENTLY PUBLISHED</span><span class="section-rule"></span><span class="eyebrow">${String(articles.length).padStart(2, "0")}</span></div>${latest.length ? `<div class="article-list">${latest.map(articleCard).join("")}</div>` : emptyState("New writing")}</section>
    <section class="categories-section"><div class="wrap"><div class="section-heading"><span class="eyebrow">EXPLORE</span><span class="section-rule"></span><span class="eyebrow">04</span></div><div class="category-grid">${categories.map((category, i) => `<a class="category-tile" href="/${category.slug}"><span class="tile-number">0${i + 1}</span><span class="tile-title">${esc(category.title)}</span><span class="tile-description">${esc(category.description)}</span><span class="tile-arrow">↗</span></a>`).join("")}</div></div></section>
    <section class="projects-section wrap"><div class="section-heading"><span class="eyebrow">SELECTED WORK</span><span class="section-rule"></span><a class="eyebrow text-link" href="/inventions">VIEW ALL ↗</a></div>${projects.length ? `<div class="project-grid">${projects.slice(0, 3).map((project) => `<a class="project-card" href="${esc(project.href || `/inventions/${project.slug}`)}"><span class="eyebrow">${esc(project.category || "PROJECT")}${project.year ? ` · ${esc(project.year)}` : ""}</span><span class="project-title">${esc(project.title)}</span><span class="project-summary">${esc(project.summary || "")}</span><span class="project-arrow">↗</span></a>`).join("")}</div>` : emptyState("Projects and inventions")}</section>`;
}

function categoryPage(category) {
  const entries = articles.filter((article) => article.category === category.slug);
  const work = category.slug === "inventions" ? projects : [];
  return `<section class="page-intro wrap"><a class="back-link" href="/">← HOME</a><span class="eyebrow">${esc(category.short.toUpperCase())}</span><h1>${esc(category.title)}<span>.</span></h1><p>${esc(category.description)}</p></section><section class="latest-section wrap category-results"><div class="section-heading"><span class="eyebrow">${entries.length ? "ARTICLES" : "THE ARCHIVE"}</span><span class="section-rule"></span><span class="eyebrow">${String(entries.length + work.length).padStart(2, "0")}</span></div>${entries.length ? `<div class="article-list">${entries.map(articleCard).join("")}</div>` : emptyState(category.title)}${work.length ? `<div class="project-grid">${work.map((project) => `<a class="project-card" href="${esc(project.href || `/inventions/${project.slug}`)}"><span class="eyebrow">${esc(project.category || "PROJECT")}</span><span class="project-title">${esc(project.title)}</span><span class="project-summary">${esc(project.summary || "")}</span><span class="project-arrow">↗</span></a>`).join("")}</div>` : ""}</section>`;
}

function articlePage(article) {
  const category = categoryFor(article.category);
  const body = (article.body || []).map((block) => {
    if (block.type === "heading") return `<h2>${esc(block.text)}</h2>`;
    if (block.type === "quote") return `<blockquote>${esc(block.text)}</blockquote>`;
    if (block.type === "image") return `<figure><img src="${esc(block.src)}" alt="${esc(block.alt || "")}" loading="lazy" />${block.caption ? `<figcaption>${esc(block.caption)}</figcaption>` : ""}</figure>`;
    if (block.type === "list" || block.type === "orderedList") { const tag = block.type === "orderedList" ? "ol" : "ul"; return `<${tag}>${(block.items || []).map((item) => `<li>${esc(item)}</li>`).join("")}</${tag}>`; }
    if (block.type === "separator") return "<hr />";
    return `<p>${esc(block.text)}</p>`;
  }).join("");
  return `<article class="article-page wrap"><a class="back-link" href="/${esc(article.category)}">← ${esc(category?.short.toUpperCase() || "BACK")}</a><header class="article-header"><span class="eyebrow">${esc(category?.short || article.category)}${article.date ? ` · ${esc(dateLabel(article.date))}` : ""}</span><h1>${esc(article.title)}</h1>${article.subtitle ? `<p class="article-deck">${esc(article.subtitle)}</p>` : article.summary ? `<p class="article-deck">${esc(article.summary)}</p>` : ""}<div class="article-byline">By ${esc(article.author || site.name)}${article.date ? ` <i>·</i> ${esc(dateLabel(article.date))}` : ""}${article.readingTime ? ` <i>·</i> ${esc(article.readingTime)} min read` : ""}${article.updated ? ` <i>·</i> Updated ${esc(dateLabel(article.updated))}` : ""}</div></header>${article.cover?.src ? `<figure class="article-cover"><img src="${esc(article.cover.src)}" alt="${esc(article.cover.alt || "")}" />${article.cover.caption ? `<figcaption>${esc(article.cover.caption)}</figcaption>` : ""}</figure>` : ""}<div class="article-body">${body}</div></article>`;
}

function render() {
  const path = decodeURI(location.pathname).replace(/\/$/, "") || "/";
  const parts = path.split("/").filter(Boolean);
  let html;
  let title = "Xhariharan — Notes & work";
  if (path === "/about") {
    title = "About — Xhariharan";
    html = `<section class="page-intro wrap"><a class="back-link" href="/">← HOME</a><span class="eyebrow">A SHORT INTRODUCTION</span><h1>About<span>.</span></h1><p>${esc(site.about)}</p></section>`;
  } else if (parts.length === 1 && categoryFor(parts[0])) {
    const category = categoryFor(parts[0]); title = `${category.title} — Xhariharan`; html = categoryPage(category);
  } else if (parts.length === 2) {
    const article = articles.find((item) => item.category === parts[0] && item.slug === parts[1]);
    if (article) { title = `${article.title} — Xhariharan`; html = articlePage(article); }
  }
  if (!html && path !== "/") {
    const cat = categoryFor(parts[0]);
    if (cat) html = categoryPage(cat);
  }
  if (!html) html = home();
  root.innerHTML = html;
  document.title = title;
  document.querySelectorAll(".primary-nav a").forEach((link) => link.classList.toggle("active", link.pathname === path || (path.startsWith(link.pathname + "/") && link.pathname !== "/")));
  document.querySelector("#primary-nav").classList.remove("open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  window.scrollTo(0, 0);
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (link && link.origin === location.origin && !link.hash && link.pathname.startsWith("/")) {
    event.preventDefault();
    if (link.pathname !== location.pathname) history.pushState({}, "", link.pathname);
    render();
  }
});
window.addEventListener("popstate", render);
document.querySelector(".menu-toggle").addEventListener("click", (event) => {
  const nav = document.querySelector("#primary-nav");
  const open = nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});
document.querySelector("#year").textContent = new Date().getFullYear();
render();
