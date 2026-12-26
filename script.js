const creneaux = [
  { nom: "Petit-déjeuner", heure: "8h00" },
  { nom: "Déjeuner", heure: "12h00" },
  { nom: "Goûter", heure: "16h00" },
  { nom: "Dîner", heure: "19h00" }
];

// Pour chaque jour : [emoji, plat] dans l'ordre des 4 repas
const week = [
  ["Lundi", [
    ["🌅", "Petites pancakes maison à la banane et aux flocons d’avoine, avec quelques morceaux de poire bien mûre."],
    ["🍽️", "Poulet bien cuit, riz et courgettes fondantes."],
    ["🍌", "Yaourt nature et banane mûre."],
    ["🌙", "Purée de patate douce et lentilles bien cuites."]]],
  ["Mardi", [
    ["🌅", "Yaourt nature, flocons d’avoine ramollis et morceaux de banane mûre."],
    ["🍽️", "Saumon bien cuit sans arêtes, pommes de terre et brocoli très tendre."],
    ["🍎", "Compote de pomme et petit morceau de pain."],
    ["🌙", "Omelette bien cuite, petits pois fondants et pâtes."]]],
  ["Mercredi", [
    ["🌅", "Œuf bien cuit, petit morceau de pain complet moelleux et quartiers de pêche mûre."],
    ["🍽️", "Dinde bien cuite, semoule et carottes bien fondantes."],
    ["🍐", "Poire mûre et fromage blanc pasteurisé."],
    ["🌙", "Soupe de légumes épaisse et tartine de fromage pasteurisé."]]],
  ["Jeudi", [
    ["🌅", "Fromage blanc nature, compote de pomme sans sucres ajoutés et tartine de pain complet."],
    ["🍽️", "Pâtes, sauce tomate et haricots blancs bien cuits."],
    ["🍓", "Fraises coupées en petits morceaux et yaourt nature."],
    ["🌙", "Hachis de pommes de terre et légumes avec bœuf bien cuit."]]],
  ["Vendredi", [
    ["🌅", "Petite omelette bien cuite, pain moelleux et morceaux de fruit mûr."],
    ["🍽️", "Poisson blanc bien cuit sans arêtes, quinoa et courgettes."],
    ["🍌", "Banane mûre et fromage blanc pasteurisé."],
    ["🌙", "Omelette bien cuite, purée de carottes et pain."]]],
  ["Samedi", [
    ["🌅", "Porridge d’avoine bien cuit avec du lait habituel et des morceaux de pomme cuite."],
    ["🍽️", "Poulet bien cuit, pommes de terre et haricots verts très tendres."],
    ["🍏", "Compote sans sucres ajoutés et petit morceau de pain."],
    ["🌙", "Risotto de légumes fondant et pois chiches écrasés."]]],
  ["Dimanche", [
    ["🌅", "Pain complet moelleux avec avocat bien écrasé, yaourt nature et fruit mûr."],
    ["🍽️", "Petites pâtes, boulettes de lentilles et légumes fondants."],
    ["🍑", "Fruit mûr adapté à sa mastication et yaourt nature."],
    ["🌙", "Velouté de courge et tartine de fromage pasteurisé."]]]
];

// Plats algériens en version douce (index du repas : 1 = déjeuner, 3 = dîner)
const algerianMeals = {
  1: [
    ["🍽️", "كسكس بالخضرة والدجاج — légumes fondants, poulet bien cuit et semoule moelleuse."],
    ["🍽️", "طاجين الزيتون — poulet bien cuit, olives dénoyautées et coupées très finement, pommes de terre fondantes."],
    ["🍽️", "رشتة — légumes très tendres, poulet effiloché et sauce légère peu salée."],
    ["🍽️", "بركوكس — légumes très fondants et pois chiches bien cuits, sans piment."]
  ],
  3: [
    ["🌙", "شوربة فريك — légumes tendres et lentilles bien cuites, peu salée et sans cube de bouillon."],
    ["🌙", "شكشوكة — tomates bien cuites et œuf entièrement cuit, avec pain moelleux."],
    ["🌙", "لوبيا — haricots blancs bien fondants à la tomate, sans piment et peu salés."],
    ["🌙", "عدس بالخضرة — petite portion de lentilles façon algérienne avec pommes de terre et carottes fondantes."]
  ]
};

const groceries = {
  "Fruits et légumes": ["Bananes", "Poires", "Pommes ou compotes sans sucres ajoutés", "Pêches / fruits de saison", "Fraises (selon saison)", "Courgettes", "Carottes", "Patates douces", "Pommes de terre", "Brocoli", "Petits pois", "Haricots verts", "Tomates / sauce tomate", "Courge ou légumes pour soupe"],
  "Frais et protéines": ["Yaourts nature", "Fromage blanc / fromage frais pasteurisé", "Lait habituel de l’enfant", "Poulet", "Dinde", "Bœuf haché", "Saumon", "Poisson blanc sans arêtes", "Œufs"],
  "Épicerie": ["Flocons d’avoine", "Pain", "Riz", "Pâtes", "Semoule", "Quinoa", "Lentilles", "Pois chiches", "Haricots blancs"]
};

const $ = id => document.getElementById(id);
const days = $("days"), meals = $("meals"), dialog = $("recipeDialog");
let jour = (new Date().getDay() + 6) % 7; // ouvre sur le jour actuel

function recipeSteps(title, description) {
  const t = (title + " " + description).toLowerCase();
  const has = (...mots) => mots.some(m => t.includes(m));
  if (has("pancake")) return ["Écraser la banane puis mélanger avec l’avoine et l’œuf si utilisé dans votre recette habituelle.", "Cuire de petites portions dans une poêle légèrement huilée, à feu doux, jusqu’à cuisson complète.", "Laisser tiédir et couper en morceaux adaptés à l’enfant."];
  if (has("omelette", "œuf")) return ["Battre l’œuf dans un bol.", "Cuire doucement à la poêle jusqu’à ce que l’œuf soit entièrement pris.", "Laisser tiédir et servir avec l’accompagnement bien tendre."];
  if (has("saumon", "poisson")) return ["Cuire le poisson à cœur à la vapeur ou au four, sans ajout excessif de sel.", "Préparer l’accompagnement jusqu’à ce qu’il soit très tendre.", "Vérifier soigneusement l’absence d’arêtes, émietter et laisser tiédir."];
  if (has("poulet", "dinde", "bœuf", "boulettes")) return ["Faire cuire complètement la viande (ou les boulettes) avec un peu d’eau ou de matière grasse.", "Cuire séparément l’accompagnement jusqu’à obtenir une texture bien fondante.", "Couper ou émietter finement, mélanger et laisser tiédir avant de servir."];
  if (has("soupe", "velouté", "purée", "hachis")) return ["Laver, éplucher si nécessaire et couper les légumes en petits morceaux.", "Cuire à la vapeur ou dans l’eau jusqu’à ce qu’ils soient très tendres.", "Écraser ou mixer selon les capacités de l’enfant, puis laisser tiédir."];
  if (has("yaourt", "fromage blanc", "compote", "fruit")) return ["Laver et préparer les fruits ; retirer noyaux et pépins.", "Écraser ou couper en petits morceaux adaptés à la mastication.", "Mélanger avec le laitage ou servir à côté, puis proposer immédiatement."];
  return ["Préparer les ingrédients et laver les fruits et légumes.", "Cuire les céréales, légumineuses ou pâtes selon le paquet, jusqu’à une texture tendre.", "Assembler avec les légumes, adapter la texture et laisser tiédir."];
}

function openRecipe(index) {
  const description = week[jour][1][index][1];
  const url = "https://www.youtube.com/results?search_query=" + encodeURIComponent("recette bébé " + description);
  $("recipeTitle").textContent = creneaux[index].nom;
  $("recipeContent").innerHTML = `
    <p dir="auto"><strong>${description}</strong></p>
    <h3>Préparation</h3>
    <ol>${recipeSteps(creneaux[index].nom, description).map(s => `<li>${s}</li>`).join("")}</ol>
    <p><a class="btn" href="${url}" target="_blank" rel="noopener">Chercher une vidéo sur YouTube</a></p>
    <p class="small">Pour un jeune enfant : adapter la texture et la taille des morceaux, vérifier la température et surveiller le repas.</p>`;
  dialog.showModal();
}

function show(i) {
  jour = i;
  [...days.children].forEach((b, j) => {
    b.classList.toggle("active", i === j);
    b.setAttribute("aria-pressed", i === j);
  });
  meals.innerHTML = week[i][1].map(([emoji, plat], j) => `
    <article class="meal">
      <header><span class="emoji">${emoji}</span><div><h3>${creneaux[j].nom}</h3><time>${creneaux[j].heure}</time></div></header>
      <p dir="auto">${plat}</p>
      <button class="btn doux" type="button" data-meal="${j}">Voir la recette</button>
    </article>`).join("");
}

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Liste d'origine conservée pour que les actualisations ne perdent aucun plat
const base = creneaux.map((_, slot) => week.map(d => d[1][slot]));

function refreshWeek() {
  const pools = base.map((plats, slot) => shuffle([...plats, ...(algerianMeals[slot] || [])]));
  week.forEach((day, i) => day[1] = pools.map(pool => pool[i]));
  show(jour);
}

week.forEach(([nom], i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = nom;
  b.addEventListener("click", () => show(i));
  days.appendChild(b);
});

meals.addEventListener("click", e => {
  const b = e.target.closest("[data-meal]");
  if (b) openRecipe(Number(b.dataset.meal));
});
$("refreshMenu").addEventListener("click", refreshWeek);
$("closeRecipe").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });

// Liste de courses, avec mémorisation des cases cochées
let coches = [];
try { coches = JSON.parse(localStorage.getItem("courses-malek")) || []; } catch {}

function compter() {
  const cases = [...document.querySelectorAll("#shopping input")];
  const faites = cases.filter(c => c.checked);
  $("counter").textContent = `${faites.length} / ${cases.length} cochés`;
  try { localStorage.setItem("courses-malek", JSON.stringify(faites.map(c => c.value))); } catch {}
}

$("shopping").innerHTML = Object.entries(groceries).map(([groupe, items]) => `
  <div class="groupe"><h3>${groupe}</h3>${items.map(item => `
    <label><input type="checkbox" value="${item}" ${coches.includes(item) ? "checked" : ""}><span>${item}</span></label>`).join("")}
  </div>`).join("");
$("shopping").addEventListener("change", compter);

show(jour);
compter();
