const $ = (id) => document.getElementById(id);
const entries = [
  {
    name: "CreatorFlow",
    id: "creatorflow",
    tools: "Laravel · JavaScript · Canvas",
    group: 1,
    shade: "#eddbca",
    en: [
      "Design a product campaign in English, French or Arabic. Export the artwork in three formats.",
      "A shop needs consistent artwork for a feed, a square post and a story. Rebuilding each size repeats the same work.",
      "A single set of fields powers three layouts. A brand lock keeps colors and calls to action when the product changes. The browser stores drafts in IndexedDB.",
      "Choose Amber, switch to Story, move the photo focus and export a PNG. Captions use editable templates. The Laravel prototype is separate from this editor.",
    ],
    fr: [
      "Créez une campagne en français, anglais ou arabe. Exportez le visuel en trois formats.",
      "Une boutique souhaite décliner un visuel en portrait, carré et story. Recréer chaque format impose de ressaisir les mêmes informations.",
      "Les trois mises en page partagent les mêmes champs. Le verrouillage de la marque conserve couleurs et appels à l’action. IndexedDB garde les brouillons dans le navigateur.",
      "Choisissez le parfum, passez au format story, ajustez le cadrage et exportez le PNG. Les légendes utilisent des modèles modifiables. Le prototype Laravel est distinct de cet éditeur.",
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
      "Find scene changes in a recording, label the best frames and print a visual outline.",
      "A reviewer needs to find where each section of a recording starts before building a handout.",
      "A local scan compares sampled frames. A timeline connects suggested cuts to editable thumbnails. A separate Python utility extracts stable frames into a PDF.",
      "Select Balance to jump to four seconds. Rename the frame and export the JSON list. The detector uses pixel differences and can miss brief cuts.",
    ],
    fr: [
      "Repérez les transitions, annotez les images clés et imprimez un plan visuel de la vidéo.",
      "Pour créer un support pédagogique, il faut d’abord retrouver le début de chaque partie de l’enregistrement.",
      "Une analyse locale compare des images échantillonnées. La frise relie les transitions proposées aux vignettes modifiables. Un outil Python extrait les images stables en PDF.",
      "Sélectionnez Balance pour accéder à la quatrième seconde. Renommez l’image et exportez le JSON. La comparaison de pixels peut manquer des transitions brèves.",
    ],
  },
  {
    name: "EduCore LMS",
    id: "educore-lms",
    tools: "JavaScript · SVG · localStorage",
    group: 3,
    shade: "#cbded3",
    en: [
      "Take an illustrated lesson, finish a quiz and see how adding a resource changes progress.",
      "A teacher adds a reading after students start. Their progress should reflect the new course while keeping credit for completed work.",
      "Separate assignments track two learners against one shared resource list. Adding a lesson recalculates both percentages. Quiz retries are counted.",
      "Finish a lesson, open Instructor view and publish a short reading. Switch learners to compare results. Both roles use fictional accounts on this device.",
    ],
    fr: [
      "Suivez une leçon illustrée, passez un quiz et observez la progression après un ajout.",
      "Un enseignant ajoute une lecture après le début des cours. La progression doit refléter les contenus à jour tout en préservant les acquis.",
      "Les deux apprenants ont des affectations distinctes pour une même liste de ressources. Un ajout recalcule les pourcentages. Les tentatives du quiz sont comptées.",
      "Terminez une leçon, passez à la vue formateur et publiez une lecture. Changez d’apprenant pour comparer les résultats. Les deux profils sont fictifs et locaux.",
    ],
  },
  {
    name: "OmniDesk",
    id: "omnidesk-ai",
    tools: "JavaScript · JSON · EN / FR",
    group: 2,
    shade: "#dbd4ed",
    en: [
      "Route a support request, draft a bilingual response and keep private notes out of the export.",
      "Support teams need to share context while keeping unfinished drafts and internal notes separate from approved replies.",
      "Local keyword rules suggest a topic and a saved response. The operator edits the text. Export selects only the approved reply and its ticket, channel and language.",
      "Open Guest 104, add a note and approve a French reply. Inspect the JSON file. The inbox simulates channels and sends no messages.",
    ],
    fr: [
      "Affectez une demande, rédigez une réponse en deux langues et excluez les notes de l’export.",
      "Les équipes ont besoin de partager le contexte sans mélanger brouillons, notes et réponses validées.",
      "Des règles locales proposent un thème et une réponse type. L’opérateur modifie le texte. L’export retient la réponse validée, le numéro, le canal et la langue.",
      "Ouvrez Guest 104, ajoutez une note et validez une réponse en français. Vérifiez le JSON. Les canaux sont simulés et aucun message n’est envoyé.",
    ],
  },
  {
    name: "CampusOS",
    id: "campus-os",
    tools: "JavaScript · CSV · localStorage",
    group: 3,
    shade: "#e7d6c6",
    en: [
      "Take attendance, review simulated balances and reactivate an archived student record.",
      "Taking attendance for an entire class can overwrite individual absences. Removing a student from the roster can erase useful history.",
      "Bulk entry fills blank marks. Archiving removes a record from the active list while retaining daily marks and simulated credits.",
      "Choose Fill unmarked and check the absence, then undo it. Archive and restore ST-101. All records and credits are simulated.",
    ],
    fr: [
      "Faites l’appel, consultez les soldes simulés et réactivez un dossier étudiant archivé.",
      "Une saisie groupée peut écraser une absence déjà enregistrée. Le retrait d’un étudiant de la liste risque aussi de faire perdre son historique.",
      "L’appel groupé complète les lignes vides. L’archivage retire le dossier de la liste active en conservant les présences et les versements simulés.",
      "Utilisez Fill unmarked, vérifiez l’absence puis annulez la saisie. Archivez et réactivez ST-101. Tous les dossiers et versements sont simulés.",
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
