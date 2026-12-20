const tbody = document.querySelector("#liste tbody");
const formRecherche = document.querySelector("#recherche form");
const formAjout = document.querySelector("#ajout form");
let ligneEnModif = null; // Mémorise la ligne qu'on est en train de modifier

// 1. RECHERCHER (cache les lignes qui ne correspondent pas)
formRecherche.addEventListener("submit", function (e) {
  e.preventDefault();
  const nom = document.getElementById("r-nom").value.toLowerCase();
  const type = document.getElementById("r-type").value;
  const service = document.getElementById("r-service").value;
  const etat = document.getElementById("r-etat").value;

  for (const tr of tbody.rows) {
    const c = tr.cells;
    const ok =
      c[0].textContent.toLowerCase().includes(nom) &&
      (type === "" || c[1].textContent === type) &&
      (service === "" || c[5].textContent === service) &&
      (etat === "" || c[6].textContent.trim() === etat);

    tr.style.display = ok ? "" : "none";
  }
});

// Réafficher toutes les lignes quand on clique sur "Effacer"
formRecherche.addEventListener("reset", function () {
  for (const tr of tbody.rows) tr.style.display = "";
});

// 2. AJOUTER OU MODIFIER UN ÉQUIPEMENT
formAjout.addEventListener("submit", function (e) {
  e.preventDefault();
  const nom = document.getElementById("nom").value;
  const type = document.getElementById("type").value;
  const marque = document.getElementById("marque").value;
  const modele = document.getElementById("modele").value;
  const serie = document.getElementById("serie").value;
  const service = document.getElementById("service").value;
  const etat = document.getElementById("etat").value;

  // Couleur de la pastille
  let classe = "en-maintenance";
  if (etat === "En service") classe = "en-service";
  if (etat === "En panne") classe = "en-panne";

  // Si on est en train de modifier une ligne, on la remplace, sinon on en crée une nouvelle
  const tr = ligneEnModif || tbody.insertRow();
  tr.innerHTML = `
    <td>${nom}</td>
    <td>${type}</td>
    <td>${marque}</td>
    <td>${modele}</td>
    <td>${serie}</td>
    <td>${service}</td>
    <td><span class="etat ${classe}">${etat}</span></td>
    <td>
      <a href="#" class="lien">Détails</a>
      <a href="#ajout" class="lien">Modifier</a>
      <a href="#" class="lien danger">Supprimer</a>
    </td>
  `;

  ligneEnModif = null;
  formAjout.reset();
});

formAjout.addEventListener("reset", () => (ligneEnModif = null));

// 3. ACTIONS SUR LE TABLEAU (Détails, Modifier, Supprimer)
tbody.addEventListener("click", function (e) {
  if (e.target.tagName !== "A") return;
  const action = e.target.textContent;
  const tr = e.target.closest("tr");
  const c = tr.cells;

  if (action === "Supprimer") {
    e.preventDefault();
    if (confirm("Supprimer cet équipement ?")) tr.remove();
  }

  if (action === "Modifier") {
    ligneEnModif = tr;
    document.getElementById("nom").value = c[0].textContent;
    document.getElementById("type").value = c[1].textContent;
    document.getElementById("marque").value = c[2].textContent;
    document.getElementById("modele").value = c[3].textContent;
    document.getElementById("serie").value = c[4].textContent;
    document.getElementById("service").value = c[5].textContent;
    document.getElementById("etat").value = c[6].textContent.trim();
  }

  if (action === "Détails") {
    e.preventDefault();
    alert(
      `Nom : ${c[0].textContent}\nType : ${c[1].textContent}\nMarque : ${c[2].textContent}\n` +
      `Modèle : ${c[3].textContent}\nN° série : ${c[4].textContent}\nService : ${c[5].textContent}\nÉtat : ${c[6].textContent.trim()}`
    );
  }
});
