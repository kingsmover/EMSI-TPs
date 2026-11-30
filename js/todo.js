// TP EMSI · Partie B : la liste de tâches

// ----- Sélection des éléments -----
const bienvenue = document.getElementById("bienvenue");
const formTache = document.getElementById("form-tache");
const inputTache = document.getElementById("nouvelle-tache");
const message = document.getElementById("message");
const chargement = document.getElementById("chargement");
const liste = document.getElementById("liste");
const compteur = document.getElementById("compteur");
const boutonsFiltre = document.querySelectorAll(".filtre");
const lienDeconnexion = document.getElementById("deconnexion");

const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");

if (!username) {
  window.location.href = "login.html";
} else {
  bienvenue.textContent = `Bienvenue, ${username} !`;
}

let taches = [];
let filtreActuel = "toutes"; // toutes | afaire | terminees

async function chargerTaches() {
  try {
    const reponse = await fetch("data/taches.json");
    if (!reponse.ok) {
      throw new Error("Erreur HTTP " + reponse.status);
    }
    taches = await reponse.json();
    afficherTaches();
  } catch (erreur) {
    message.textContent = "Impossible de charger les tâches.";
    message.classList.add("erreur");
  } finally {
    chargement.hidden = true;
  }
}

function afficherTaches() {
  liste.innerHTML = "";

  const tachesAffichees = taches.filter(tache => {
    if (filtreActuel === "afaire") return !tache.terminee;
    if (filtreActuel === "terminees") return tache.terminee;
    return true;
  });

  tachesAffichees.forEach(tache => {
    const li = document.createElement("li");

    const caseACocher = document.createElement("input");
    caseACocher.type = "checkbox";
    caseACocher.checked = tache.terminee;
    
    caseACocher.dataset.index = taches.indexOf(tache);

    const span = document.createElement("span");
    span.textContent = tache.texte;

    if (tache.terminee) {
      li.classList.add("terminee");
    }

    li.append(caseACocher, span);
    liste.appendChild(li);
  });

  const nbTerminees = taches.reduce(
    (total, t) => (t.terminee ? total + 1 : total),
    0
  );
  compteur.textContent = `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
}

formTache.addEventListener("submit", e => {
  e.preventDefault();

  const texte = inputTache.value.trim();
  if (texte === "") return;

  const existe = taches.find(
    t => t.texte.toUpperCase() === texte.toUpperCase()
  );

  if (existe) {
    afficherMessage("Cette tâche existe déjà.", true);
    return;
  }

  taches.push({ texte: texte, terminee: false });
  inputTache.value = "";
  afficherTaches();
  afficherMessage("Tâche ajoutée ✔", false);
});

let minuteurMessage;
function afficherMessage(texte, estErreur) {
  clearTimeout(minuteurMessage);
  message.textContent = texte;
  message.classList.toggle("erreur", estErreur);
  minuteurMessage = setTimeout(() => {
    message.textContent = "";
    message.classList.remove("erreur");
  }, 2000);
}

liste.addEventListener("change", e => {
  if (e.target.type === "checkbox") {
    const index = Number(e.target.dataset.index);
    taches[index].terminee = e.target.checked;
    afficherTaches();
  }
});

boutonsFiltre.forEach(bouton => {
  bouton.addEventListener("click", () => {
    filtreActuel = bouton.dataset.filtre;

    boutonsFiltre.forEach(b => b.classList.remove("actif"));
    bouton.classList.add("actif");

    afficherTaches();
  });
});


lienDeconnexion.addEventListener("click", e => {
  e.preventDefault();
  bienvenue.textContent = `À bientôt, ${username} !`;
  setTimeout(() => {
    window.location.href = "login.html";
  }, 1000);
});

if (username) {
  chargerTaches();
}