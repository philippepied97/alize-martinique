const STORAGE_KEY = "alize-public-articles-v1";
const SUBSCRIBERS_KEY = "alize-public-subscribers-v1";

const sectors = [
  "Entreprises",
  "Tourisme",
  "BTP / logement",
  "Commerce",
  "Emploi",
  "Agriculture",
  "Transport / logistique",
  "Énergie",
  "Eau",
  "Collectivités",
  "Numérique",
  "Fiscalité / réglementation"
];

const seedArticles = [
  {
    id: "a1",
    title: "La commande publique locale soutient plusieurs chantiers structurants",
    summary:
      "Plusieurs marchés liés aux équipements publics et à l’entretien des infrastructures devraient alimenter l’activité du BTP dans les prochaines semaines.",
    longSummary:
      "Plusieurs marchés liés aux équipements publics et à l’entretien des infrastructures devraient alimenter l’activité du BTP dans les prochaines semaines. Le sujet reste important pour les entreprises locales, les collectivités et l’emploi, car la commande publique demeure un levier majeur de l’activité économique en Martinique. Les calendriers de consultation, les lots accessibles aux PME et les délais de paiement seront à suivre avec attention.",
    source: "Collectivité territoriale de Martinique",
    sourceArticleUrl: "",
    date: "2026-04-20",
    sector: "BTP / logement",
    territory: "Martinique",
    score: 91,
    tags: ["commande publique", "BTP", "collectivités"],
    status: "published",
    importance: "essential",
    watch: false
  },
  {
    id: "a2",
    title: "Les professionnels du tourisme préparent la basse saison avec prudence",
    summary:
      "Les acteurs touristiques surveillent les réservations, les coûts d’exploitation et les connexions aériennes.",
    longSummary:
      "Les acteurs touristiques surveillent les réservations, les coûts d’exploitation et les connexions aériennes. L’enjeu porte sur la capacité à maintenir l’activité tout en maîtrisant les charges, dans un secteur particulièrement sensible aux flux aériens et au pouvoir d’achat. Les professionnels suivront aussi les effets sur l’emploi saisonnier, les prestataires locaux et les recettes des communes touristiques.",
    source: "Martinique Tourisme",
    sourceArticleUrl: "",
    date: "2026-04-20",
    sector: "Tourisme",
    territory: "Martinique",
    score: 86,
    tags: ["tourisme", "transport aérien", "charges"],
    status: "published",
    importance: "essential",
    watch: true
  },
  {
    id: "a3",
    title: "Vie chère : les contrôles et accords de prix restent au centre du débat",
    summary:
      "La question des prix de consommation continue de peser sur les ménages et les entreprises.",
    longSummary:
      "La question des prix de consommation continue de peser sur les ménages et les entreprises. Les dispositifs de suivi sont à observer pour mesurer leur effet réel sur les circuits commerciaux, les marges, l’approvisionnement et le budget des foyers. Le sujet est prioritaire pour la Martinique car il touche à la fois le commerce, les importateurs, les collectivités et la consommation quotidienne.",
    source: "Préfecture de Martinique",
    sourceArticleUrl: "",
    date: "2026-04-19",
    sector: "Commerce",
    territory: "Martinique",
    score: 84,
    tags: ["vie chère", "prix", "consommation"],
    status: "published",
    importance: "high",
    watch: true
  },
  {
    id: "a4",
    title: "Une nouvelle séquence de coopération économique s’ouvre dans la Caraïbe",
    summary:
      "Les échanges régionaux autour du commerce, de la logistique et de la sécurité alimentaire peuvent créer des opportunités.",
    longSummary:
      "Les échanges régionaux autour du commerce, de la logistique et de la sécurité alimentaire peuvent créer des opportunités pour les entreprises martiniquaises tournées vers leur environnement caribéen. Ce type de coopération mérite une veille régulière, notamment sur les liaisons maritimes, les normes, les appels à projets et les partenariats institutionnels. L’enjeu est d’identifier les ouvertures concrètes pour les acteurs économiques locaux.",
    source: "Organisation des États de la Caraïbe orientale",
    sourceArticleUrl: "",
    date: "2026-04-18",
    sector: "Transport / logistique",
    territory: "Caraïbe",
    score: 77,
    tags: ["Caraïbe", "coopération", "logistique"],
    status: "published",
    importance: "high",
    watch: false
  },
  {
    id: "a5",
    title: "Les tensions sur l’eau imposent une vigilance économique durable",
    summary:
      "Les restrictions et travaux sur les réseaux peuvent affecter l’activité des entreprises, de l’hôtellerie, de l’agriculture et du commerce.",
    longSummary:
      "Les restrictions et travaux sur les réseaux peuvent affecter l’activité des entreprises, de l’hôtellerie, de l’agriculture et du commerce. Le suivi du calendrier opérationnel reste prioritaire pour anticiper les perturbations, les coûts supplémentaires et les ajustements nécessaires dans les organisations. L’eau est un sujet économique central, au-delà de sa dimension de service public.",
    source: "Office de l’eau Martinique",
    sourceArticleUrl: "",
    date: "2026-04-18",
    sector: "Eau",
    territory: "Martinique",
    score: 82,
    tags: ["eau", "réseaux", "entreprises"],
    status: "published",
    importance: "high",
    watch: true
  },
  {
    id: "a6",
    title: "Des entreprises locales renforcent leurs besoins en compétences numériques",
    summary:
      "La demande porte sur la gestion des données, les outils métiers et la cybersécurité.",
    longSummary:
      "La demande porte sur la gestion des données, les outils métiers et la cybersécurité. Le sujet intéresse directement les recruteurs, organismes de formation et PME en transformation, car les besoins numériques progressent dans presque tous les secteurs. Les initiatives de formation, les aides à la digitalisation et les retours d’expérience d’entreprises seront à suivre.",
    source: "Chambre de commerce et d’industrie de Martinique",
    sourceArticleUrl: "",
    date: "2026-04-17",
    sector: "Numérique",
    territory: "Martinique",
    score: 73,
    tags: ["numérique", "formation", "PME"],
    status: "published",
    importance: "normal",
    watch: false
  }
];

const routes = {
  "/": renderHome,
  "/martinique": () => renderListing("Martinique", "Articles directement liés au territoire.", { territory: "Martinique" }),
  "/caraibe": () => renderListing("Caraïbe", "Coopération, flux régionaux et opportunités économiques caribéennes.", { territory: "Caraïbe" }),
  "/secteurs": renderSectors,
  "/institutions": () => renderListing("Institutions", "Collectivités, État, chambres consulaires et acteurs publics.", { tag: "collectivités" }),
  "/entreprises": () => renderListing("Entreprises", "Informations utiles aux dirigeants, indépendants, PME et investisseurs.", { sector: "Entreprises" }),
  "/surveillance": renderWatch,
  "/newsletter": renderNewsletter
};

function getArticles() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedArticles));
    return seedArticles;
  }
  return JSON.parse(stored);
}

function getPublished() {
  return getArticles()
    .filter((article) => article.status === "published")
    .sort((a, b) => b.score - a.score || b.date.localeCompare(a.date));
}

function app() {
  return document.querySelector("#app");
}

function navigate() {
  const rawPath = location.hash.replace("#", "") || "/";
  const pathName = rawPath.split("?")[0];
  const fullPath = pathName.startsWith("/article/") ? "/article" : pathName;
  setActiveNav(pathName === "" ? "/" : pathName);

  if (fullPath === "/article") {
    renderArticle(pathName.replace("/article/", ""));
    return;
  }

  const route = routes[pathName] || routes["/"];
  route();
  app().focus();
}

function setActiveNav(path) {
  document.querySelectorAll(".main-nav a").forEach((link) => {
    const href = link.getAttribute("href").replace("#", "");
    link.classList.toggle("active", href === path);
  });
}

function formatDate(value) {
  return new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "long", year: "numeric" }).format(new Date(value));
}

function articleUrl(article) {
  return `#/article/${article.id}`;
}

function scoreLabel(score) {
  if (score >= 85) return "Prioritaire";
  if (score >= 70) return "Important";
  if (score >= 50) return "À suivre";
  return "Faible";
}

function getSourceArticleUrl(article) {
  return article.sourceArticleUrl || "";
}

function renderHome() {
  const articles = getPublished();
  const essential = articles.filter((article) => article.importance === "essential").slice(0, 3);
  const watch = articles.filter((article) => article.watch).slice(0, 4);

  app().innerHTML = `
    <section class="hero-essentiel">
      <div class="section-kicker">
        <span>L’essentiel du jour</span>
        <i></i>
        <small>${formatDate(new Date().toISOString())} · ${articles.length} dépêches · validation éditoriale</small>
      </div>
      <div class="hero-grid">
        ${essential.map((article, index) => renderHeroCard(article, index === 0)).join("")}
      </div>
    </section>

    <main class="layout-3col">
      <aside class="aside-left">
        <section class="watch-panel">
          <div class="side-heading"><span></span><strong>À surveiller</strong></div>
          <div class="watch-list">${watch.map(renderWatchItem).join("")}</div>
          <a class="text-link" href="#/surveillance">Voir l’agenda complet</a>
        </section>
        ${renderPartnerCard()}
      </aside>

      <section id="feed" class="feed">
        <div class="section-head">
          <h2>Fil du jour</h2>
          <span class="muted">${articles.length} contenus publiés</span>
        </div>
        ${renderSearchBox()}
        <div id="article-list" class="article-list">${articles.map(renderArticleCard).join("")}</div>
      </section>

      <aside class="aside-right">
        ${renderNewsletterBox()}
        <section class="sector-panel">
          <p class="eyebrow">Secteurs populaires</p>
          <div class="sector-grid">${sectors.slice(0, 10).map(renderSectorLink).join("")}</div>
        </section>
      </aside>
    </main>
  `;

  bindSearch();
  bindNewsletterForm();
}

function renderHeroCard(article, lead = false) {
  return `
    <a class="card hero-card ${lead ? "hero-card--lead" : ""}" href="${articleUrl(article)}">
      <div class="pills">
        <span class="pill pill--filled">${article.sector}</span>
        <span class="pill pill--outline">${article.territory}</span>
      </div>
      <h2 class="card__title">${article.title}</h2>
      <p class="card__lede">${article.summary}</p>
      <div class="card__foot">
        <span>${article.source}</span>
        <span class="score score--inline">${article.score}<small>/100</small></span>
      </div>
    </a>
  `;
}

function renderPartnerCard() {
  return `
    <aside class="partner-card" aria-label="Annonce partenaire">
      <header><span>Partenaire</span><small>Annonce</small></header>
      <strong>Votre message économique ici</strong>
      <p>Format discret pour service B2B, salon, appel à projets ou partenaire média.</p>
    </aside>
  `;
}

function renderArticleCard(article) {
  return `
    <a class="card row-card" href="${articleUrl(article)}" data-title="${escapeAttr(article.title)}" data-sector="${escapeAttr(article.sector)}" data-tags="${escapeAttr(article.tags.join(" "))}">
      <div class="row-card__main">
        <div class="pills">
          <span class="pill pill--filled">${article.sector}</span>
          <span class="pill pill--outline">${article.territory}</span>
          <time class="meta">${formatDate(article.date)}</time>
        </div>
        <h3 class="card__title">${article.title}</h3>
        <p class="card__lede">${article.summary}</p>
        <div class="meta-row">
          <span>${article.source}</span>
          ${article.tags.slice(0, 3).map((tag) => `<span>#${tag}</span>`).join("")}
        </div>
      </div>
      <div class="row-card__score">
        <span class="eyebrow">Pertinence</span>
        <b>${article.score}</b><small>/100</small>
      </div>
    </a>
  `;
}

function renderWatchItem(article) {
  return `
    <a class="watch-item" href="${articleUrl(article)}">
      <time>${formatDate(article.date)}</time>
      <strong>${article.title}</strong>
      <span>${article.sector} · score ${article.score}/100</span>
    </a>
  `;
}

function renderSectorLink(sector) {
  const count = getPublished().filter((article) => article.sector === sector).length;
  return `<a class="sector-link" href="#/secteurs?sector=${encodeURIComponent(sector)}"><strong>${sector}</strong><span>${count}</span></a>`;
}

function renderSearchBox() {
  return `
    <div class="search-box">
      <label for="search">Rechercher dans la revue</label>
      <input id="search" class="input" type="search" placeholder="Ex. tourisme, eau, vie chère, collectivité..." />
    </div>
  `;
}

function bindSearch() {
  const input = document.querySelector("#search");
  const list = document.querySelector("#article-list");
  if (!input || !list) return;

  input.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();
    const articles = getPublished().filter((article) => {
      const haystack = [article.title, article.summary, article.sector, article.territory, article.tags.join(" ")]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });

    list.innerHTML = articles.length
      ? articles.map(renderArticleCard).join("")
      : `<div class="empty-state">Aucun contenu ne correspond à cette recherche.</div>`;
  });
}

function renderNewsletterBox() {
  return `
    <section class="newsletter-card">
      <h2>L’économie antillaise en 5 minutes, chaque matin.</h2>
      <p>Recevoir la revue économique quand elle est prête.</p>
      <form class="newsletter-form">
        <input class="input" type="email" name="email" placeholder="adresse@email.com" required />
        <button class="primary-button" type="submit">S’inscrire</button>
      </form>
      <p id="newsletter-message" aria-live="polite">Désinscription en 1 clic · lecteurs professionnels</p>
    </section>
  `;
}

function bindNewsletterForm() {
  document.querySelectorAll(".newsletter-form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = new FormData(form).get("email").trim();
      const subscribers = JSON.parse(localStorage.getItem(SUBSCRIBERS_KEY) || "[]");
      if (!subscribers.includes(email)) subscribers.push(email);
      localStorage.setItem(SUBSCRIBERS_KEY, JSON.stringify(subscribers));
      form.reset();
      const message = document.querySelector("#newsletter-message");
      if (message) message.textContent = "Inscription enregistrée.";
    });
  });
}

function renderListing(title, description, filter) {
  const articles = getPublished().filter((article) => {
    if (filter.territory) return article.territory === filter.territory;
    if (filter.sector) return article.sector === filter.sector || article.tags.includes(filter.sector.toLowerCase());
    if (filter.tag) return article.tags.includes(filter.tag);
    return true;
  });

  app().innerHTML = `
    <section class="page-title">
      <p class="eyebrow">Rubrique</p>
      <h1>${title}</h1>
      <p class="lead">${description}</p>
    </section>
    <section class="article-list">
      ${articles.length ? articles.map(renderArticleCard).join("") : `<div class="empty-state">Aucun contenu publié pour le moment.</div>`}
    </section>
  `;
}

function renderSectors() {
  const params = new URLSearchParams(location.hash.split("?")[1] || "");
  const selected = params.get("sector");
  const articles = selected ? getPublished().filter((article) => article.sector === selected) : [];

  app().innerHTML = `
    <section class="page-title">
      <p class="eyebrow">Navigation</p>
      <h1>Secteurs</h1>
      <p class="lead">Accéder rapidement aux sujets économiques suivis pour la Martinique.</p>
    </section>
    <div class="sector-grid section">${sectors.map(renderSectorLink).join("")}</div>
    ${
      selected
        ? `<section class="section">
            <div class="section-head"><h2>${selected}</h2><span class="muted">${articles.length} contenu${articles.length > 1 ? "s" : ""}</span></div>
            <div class="article-list">${articles.map(renderArticleCard).join("") || `<div class="empty-state">Aucun contenu publié pour ce secteur.</div>`}</div>
          </section>`
        : ""
    }
  `;
}

function renderWatch() {
  const articles = getPublished().filter((article) => article.watch);
  app().innerHTML = `
    <section class="page-title">
      <p class="eyebrow">Veille</p>
      <h1>À surveiller</h1>
      <p class="lead">Dossiers, signaux faibles et sujets économiques à suivre dans les prochains jours.</p>
    </section>
    <section class="article-list">${articles.map(renderArticleCard).join("")}</section>
  `;
}

function renderNewsletter() {
  app().innerHTML = `
    <section class="page-title">
      <p class="eyebrow">Newsletter</p>
      <h1>Recevoir la revue économique</h1>
      <p class="lead">Une inscription simple pour préparer l’envoi quotidien quand le contenu est validé.</p>
    </section>
    <div class="article-detail">${renderNewsletterBox()}</div>
  `;
  bindNewsletterForm();
}

function renderArticle(id) {
  const article = getArticles().find((item) => item.id === id);
  if (!article) {
    app().innerHTML = `<div class="empty-state">Contenu introuvable.</div>`;
    return;
  }
  const sourceArticleUrl = getSourceArticleUrl(article);

  app().innerHTML = `
    <article class="article-detail">
      <div class="detail-grid">
        <div>
          <p class="eyebrow">${article.territory} · ${article.sector}</p>
          <h1>${article.title}</h1>
          <p class="lead">${article.longSummary || article.summary}</p>
          <div class="tag-row">${article.tags.map((tag) => `<span class="pill">${tag}</span>`).join("")}</div>
        </div>
        <aside>
          <ul class="fact-list">
            <li><span>Source</span><strong>${sourceArticleUrl ? `<a class="text-link" href="${escapeAttr(sourceArticleUrl)}" target="_blank" rel="noreferrer">${article.source}</a>` : article.source}</strong></li>
            <li><span>Date</span><strong>${formatDate(article.date)}</strong></li>
            <li><span>Score</span><strong class="score">${article.score}/100 · ${scoreLabel(article.score)}</strong></li>
            <li><span>Territoire</span><strong>${article.territory}</strong></li>
            <li><span>Secteur</span><strong>${article.sector}</strong></li>
          </ul>
          <p style="margin-top: 18px;">
            ${sourceArticleUrl
              ? `<a class="primary-button" href="${escapeAttr(sourceArticleUrl)}" target="_blank" rel="noreferrer">Voir l’article source</a>`
              : `<span class="ghost-button disabled-button" aria-disabled="true">Lien source à renseigner</span>`}
          </p>
        </aside>
      </div>
    </article>
  `;
}

function escapeAttr(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

window.addEventListener("hashchange", navigate);
window.addEventListener("DOMContentLoaded", navigate);
