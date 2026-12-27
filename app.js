const $ = (id) => document.getElementById(id);
const entries = [
  {
    name: "CreatorFlow",
    id: "creatorflow",
    tools: "Laravel · JavaScript · Canvas",
    group: 1,
    shade: "#eddbca",
    en: [
      "Turn one product photo into a campaign in three sizes, in English, French or Arabic.",
      "A shop needs the same offer as a feed post, a square post and a story. Rebuilding each size repeats the same work.",
      "One set of fields feeds three layouts, and small previews show your own campaign in each of them. The studio takes on the brand color. Fonts ship with the page, so an export looks the same on every device.",
      "Choose Amber, compare Maison, Cover and Gallery, then press All 3 sizes. Switch to Arabic to see the whole studio turn right to left. The Laravel prototype is separate from this editor.",
    ],
    fr: [
      "Transformez une photo de produit en campagne aux trois formats, en français, anglais ou arabe.",
      "Une boutique présente la même offre en publication, en carré et en story. Recréer chaque format répète le même travail.",
      "Les mêmes champs alimentent trois compositions, et les vignettes montrent votre campagne dans chacune. Le studio prend la couleur de la marque. Les polices sont incluses, le rendu est donc identique partout.",
      "Choisissez Ambre, comparez Maison, Affiche et Galerie, puis cliquez sur Les 3 formats. Passez en arabe pour voir le studio s’inverser. Le prototype Laravel est distinct de cet éditeur.",
    ],
  },
  {
    name: "EPG Course Automation",
    id: "epg-course-automation",
    tools: "Python · Drive · JavaScript",
    group: 2,
    shade: "#c9daeb",
    en: [
      "Pair lesson videos with their PDFs and flag ambiguous matches before a course import.",
      "A single repeated lesson number can attach the wrong file to a course. Importing a large set makes these errors hard to spot.",
      "The matching rule uses the course identity and lesson code. The Windows tool checks local files and tracks recovery. The demo runs the filename review step.",
      "Open Cas ambigu, filter À vérifier, then select Exemple complet to see six matching pairs. The web demo never uploads a lesson.",
    ],
    fr: [
      "Associez chaque vidéo à son PDF et repérez les ambiguïtés avant l’import du cours.",
      "Un numéro de leçon réutilisé peut associer le mauvais fichier. Sur un lot important, ces erreurs sont difficiles à repérer.",
      "La règle combine le code du cours et celui de la leçon. L’outil Windows vérifie les fichiers et suit la reprise. La démo reproduit le contrôle des noms.",
      "Ouvrez Cas ambigu, filtrez À vérifier puis sélectionnez Exemple complet pour obtenir six paires. La démo ne transfère aucune ressource.",
    ],
  },
  {
    name: "VisionForge",
    id: "visionforge-ai",
    tools: "OpenCV · Python · Video",
    group: 1,
    shade: "#d6e0bc",
    en: [
      "Turn a recording into a storyboard you can label, print and share.",
      "A reviewer has to find where each section of a recording starts before building a handout.",
      "The browser compares frames and draws how much the picture changes over time. Every peak above the line becomes a frame in the storyboard. Moving the line keeps the labels you typed.",
      "Select Balance to jump to four seconds, rename it, then choose Print or PDF. The detector uses pixel differences and can miss very short shots.",
    ],
    fr: [
      "Transformez un enregistrement en storyboard à annoter, imprimer et partager.",
      "Pour créer un support, il faut d’abord retrouver le début de chaque partie de l’enregistrement.",
      "Le navigateur compare les images et trace les changements au fil du temps. Chaque pic au-dessus de la ligne devient une image du storyboard. Déplacer la ligne conserve vos titres.",
      "Sélectionnez Balance pour aller à la quatrième seconde, renommez l’image, puis choisissez Print or PDF. La comparaison de pixels peut manquer des plans très courts.",
    ],
  },
  {
    name: "EduCore LMS",
    id: "educore-lms",
    tools: "JavaScript · SVG · localStorage",
    group: 3,
    shade: "#cbded3",
    en: [
      "A short visual design course where the diagrams react to you, with a learner and an instructor side.",
      "A teacher adds a reading after students start. Progress should reflect the new course and keep credit for finished work.",
      "Two learners follow the same list of lessons, each with their own progress. Adding a reading recalculates both percentages, and quiz retries are counted.",
      "Press a dot in A focal point, take the knowledge check, then open Instructor and publish a short reading. All learners are fictional.",
    ],
    fr: [
      "Un court cours de design visuel aux schémas interactifs, côté apprenant et côté formateur.",
      "Un enseignant ajoute une lecture après le début du cours. La progression doit suivre le nouveau contenu et garder les acquis.",
      "Deux apprenants suivent la même liste de leçons, chacun avec sa progression. Ajouter une lecture recalcule les deux pourcentages, et les essais du quiz sont comptés.",
      "Touchez un point dans A focal point, passez le quiz, puis ouvrez Instructor et publiez une courte lecture. Les apprenants sont fictifs.",
    ],
  },
  {
    name: "OmniDesk",
    id: "omnidesk-ai",
    tools: "JavaScript · JSON · EN / FR",
    group: 2,
    shade: "#dbd4ed",
    en: [
      "A shared support inbox that drafts replies in English and French, and waits for a person to approve them.",
      "Support teams need to share context while keeping drafts and private notes apart from approved replies.",
      "Word rules suggest a topic, an urgency and a saved reply, and the operator can correct each one. Only approved replies go in the export, never notes or drafts.",
      "Open Guest 104, insert the saved French reply, edit it and press Approve reply. The channels are simulated and no message is sent.",
    ],
    fr: [
      "Une boîte de support commune qui prépare des réponses en français et en anglais, validées par une personne.",
      "Les équipes doivent partager le contexte sans mélanger brouillons, notes privées et réponses validées.",
      "Des règles de mots proposent un thème, une urgence et une réponse type, que l’opérateur peut corriger. Seules les réponses validées sont exportées, jamais les notes ni les brouillons.",
      "Ouvrez Guest 104, insérez la réponse en français, modifiez-la puis cliquez sur Approve reply. Les canaux sont simulés et aucun message n’est envoyé.",
    ],
  },
  {
    name: "CampusOS",
    id: "campus-os",
    tools: "JavaScript · CSV · localStorage",
    group: 3,
    shade: "#e7d6c6",
    en: [
      "A weekly class register for attendance, simulated fees and student records.",
      "Marking a whole class at once can overwrite an absence. Removing a student can erase useful history.",
      "Mark the rest present fills only the blanks, and one press undoes it. Archiving takes a student off the active list and keeps their marks and credits.",
      "Press P, L or A on the keyboard to call the roll, then open ST-101 to see the last seven marked days. All students and amounts are simulated.",
    ],
    fr: [
      "Un registre de classe par semaine pour les présences, les frais simulés et les dossiers.",
      "Une saisie groupée peut écraser une absence. Retirer un étudiant peut effacer un historique utile.",
      "Mark the rest present remplit seulement les cases vides, et s’annule en un clic. L’archivage retire l’étudiant de la liste active et garde ses présences et ses versements.",
      "Utilisez les touches P, L et A pour faire l’appel, puis ouvrez ST-101 pour voir ses sept derniers jours. Les étudiants et les montants sont simulés.",
    ],
  },
  {
    name: "Laravel Storefront",
    id: "siteweb-ecommerce",
    tools: "Laravel · Blade · SQLite / MySQL",
    group: 4,
    shade: "#f0d3cb",
    codeOnly: true,
    en: [
      "Browse a phone store, save favorites and test the checkout. First published in 2024 as a final-year project, redesigned in December 2026.",
      "Shoppers need to find a product, keep a cart and order from a phone. The store owner needs to update products and follow orders without touching the code.",
      "Search, category and sort order stay in the link, so a result can be shared. Each visitor has a separate cart. Admins manage products, categories, store information and orders. 35 automated tests cover these parts.",
      "Install it with the guide, then add the same phone twice and check the quantity. Finish the demo checkout and find the order in the admin area. Products are examples and no money moves.",
    ],
    fr: [
      "Parcourez une boutique de téléphones, gardez vos favoris et testez le paiement. Publiée en 2024 comme projet de fin d’études, redessinée en décembre 2026.",
      "Le client veut trouver un produit, garder un panier et commander depuis son téléphone. Le gérant veut modifier les produits et suivre les commandes sans toucher au code.",
      "La recherche, la catégorie et le tri restent dans le lien, qui peut donc être partagé. Chaque visiteur a son propre panier. L’administrateur gère produits, catégories, informations et commandes. 35 tests automatisés couvrent ces parties.",
      "Installez la boutique avec le guide, ajoutez deux fois le même téléphone et vérifiez la quantité. Terminez la commande de démonstration et retrouvez-la dans l’administration. Les produits sont des exemples et aucun paiement n’est réel.",
    ],
  },
];
const copy = {
  en: {
    work: "Work",
    about: "About",
    line: "Ghani / Software developer",
    title: "Tools for learning<br>and <em>creating.</em>",
    pitch:
      "I build software that helps people prepare lessons, design campaigns, run a school and sell online. Explore seven projects, and try six directly in your browser.",
    explore: "Explore projects ↓",
    selected: "Selected projects",
    approach: "I start with a task people repeat.",
    method:
      "Matching lesson files, reviewing a recording or taking attendance can take longer than it should. I use Python, JavaScript and Laravel to make these workflows easier to check and repeat.",
    note: "The demos run locally in your browser. Use sample content only. The school and messaging projects use fictional data. The store runs from its source code, with a guide in English. The other guides are in English and French.",
    github: "View GitHub profile ↗︎",
    top: "Back to top ↑",
    study: "Case study",
    categories: ["All", "Creative", "Automation", "Education", "E-commerce"],
    demo: "Live demo ↗︎",
    code: "Source ↗︎",
    labels: ["The problem", "How it works", "Try it"],
    guide: "Portfolio code ↗︎",
    read: "Read the guide ↗︎",
    buttons: ["Previous project", "Next project", "Close"],
  },
  fr: {
    work: "Projets",
    about: "À propos",
    line: "Ghani / Développeur logiciel",
    title: "Des outils pour<br><em>apprendre et créer.</em>",
    pitch:
      "Je crée des logiciels pour préparer des cours, concevoir des campagnes, gérer une école et vendre en ligne. Découvrez sept projets, dont six à tester dans votre navigateur.",
    explore: "Explorer les projets ↓",
    selected: "Mes projets",
    approach: "Je pars d’une tâche répétitive.",
    method:
      "Associer des fichiers de cours, parcourir un enregistrement ou faire l’appel prend du temps. Avec Python, JavaScript et Laravel, je rends ces opérations plus simples à répéter et à vérifier.",
    note: "Les démos fonctionnent dans votre navigateur. Utilisez uniquement des exemples fictifs. Les outils de gestion scolaire et de messagerie contiennent des données de démonstration. La boutique s’installe depuis son code, avec un guide en anglais. Les autres guides sont en français et en anglais.",
    github: "Voir le profil GitHub ↗︎",
    top: "Haut de page ↑",
    study: "Étude de cas",
    categories: ["Tous", "Création", "Automatisation", "Éducation", "E-commerce"],
    demo: "Démo ↗︎",
    code: "Code ↗︎",
    labels: ["Le problème", "La solution", "À essayer"],
    guide: "Code du portfolio ↗︎",
    read: "Lire le guide ↗︎",
    buttons: ["Projet précédent", "Projet suivant", "Fermer"],
  },
};
let lang =
    new URLSearchParams(location.search).get("lang") === "fr" ? "fr" : "en",
  filter = 0,
  project = 0;
const repo = (p) => "https://github.com/Ghaaani/" + p.id;
const url = (p) =>
  p.codeOnly ? repo(p) : "https://ghaaani.github.io/" + p.id + "/";
const action = (p) => copy[lang][p.codeOnly ? "code" : "demo"];
function guide(p) {
  if (p.codeOnly) return repo(p) + "/blob/main/README.md";
  const suffix =
    p.id === "epg-course-automation"
      ? lang === "en"
        ? ".en"
        : ""
      : lang === "fr"
        ? ".fr"
        : "";
  return repo(p) + "/blob/main/README" + suffix + ".md";
}
const links = (p) =>
  (p.codeOnly
    ? ""
    : '<a href="' + url(p) + '">' + copy[lang].demo + "</a>") +
  '<a href="' +
  repo(p) +
  '">' +
  copy[lang].code +
  "</a>";
function feature() {
  const item = entries[project];
  $("stage").style.setProperty("--shade", item.shade);
  $("stage").href = $("featured").href = url(item);
  $("stage").firstElementChild.src = "images/" + item.id + ".webp";
  $("stage").firstElementChild.alt = item.name + " · " + action(item);
  $("featured").textContent = item.name + " ↗︎";
  $("index").textContent =
    String(project + 1).padStart(2, "0") +
    " / " +
    String(entries.length).padStart(2, "0");
}
function catalog() {
  const t = copy[lang];
  $("filters").innerHTML = t.categories
    .map(
      (c, i) =>
        '<button data-group="' +
        i +
        '" aria-pressed="' +
        (filter === i) +
        '">' +
        c +
        "</button>",
    )
    .join("");
  $("cards").innerHTML = entries
    .map((p, i) =>
      filter && p.group !== filter
        ? ""
        : '<article><a href="' +
          url(p) +
          '" class="cover" style="--shade:' +
          p.shade +
          '"><img src="images/' +
          p.id +
          '.webp" alt="' +
          p.name +
          " · " +
          action(p) +
          '"></a><div class="tech">' +
          p.tools +
          "</div><h3>" +
          p.name +
          "</h3><p>" +
          p[lang][0] +
          '</p><div class="links">' +
          links(p) +
          '<button aria-label="' +
          t.study +
          " · " +
          p.name +
          '" data-case="' +
          i +
          '">' +
          t.study +
          " +</button></div></article>",
    )
    .join("");
}
function setLanguage() {
  let t = copy[lang];
  document.documentElement.lang = lang;
  document.title =
    lang === "en"
      ? "Ghani — Software & automation"
      : "Ghani — Logiciels et automatisation";
  document
    .querySelectorAll("[data-i]")
    .forEach((el) => (el.textContent = t[el.dataset.i]));
  $("lang").lang = lang === "en" ? "fr" : "en";
  $("lang").textContent = $("lang").lang.toUpperCase();
  $("title").innerHTML = t.title;
  $("guide").textContent = t.guide;
  ["prev", "next", "close"].forEach((id, i) =>
    $(id).setAttribute("aria-label", t.buttons[i]),
  );
  feature();
  catalog();
}
$("lang").onclick = () => {
  lang = lang === "en" ? "fr" : "en";
  let u = new URL(location.href);
  u.searchParams.set("lang", lang);
  history.replaceState(null, "", u);
  setLanguage();
};
$("filters").onclick = (e) => {
  if (e.target.dataset.group === undefined) return;
  filter = Number(e.target.dataset.group);
  catalog();
  $("filters").children[filter].focus({ preventScroll: true });
};
$("cards").onclick = (e) => {
  const p = entries[e.target.dataset.case];
  if (!p) return;
  const t = copy[lang];
  $("inside").innerHTML =
    '<h2 id="caseTitle">' +
    p.name +
    '</h2><div class="tech">' +
    p.tools +
    "</div>" +
    t.labels
      .map((title, i) => "<h4>" + title + "</h4><p>" + p[lang][i + 1] + "</p>")
      .join("") +
    '<div class="links">' +
    links(p) +
    '<a href="' +
    guide(p) +
    '">' +
    t.read +
    "</a></div>";
  $("detail").showModal();
};
$("next").onclick = () => {
  project = (project + 1) % entries.length;
  feature();
};
$("prev").onclick = () => {
  project = (project + entries.length - 1) % entries.length;
  feature();
};
setLanguage();
