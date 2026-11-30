// TP EMSI · Partie A : la page de connexion

const formulaire = document.getElementById("formulaire");
const inputUsername = document.getElementById("username");
const inputPassword = document.getElementById("password");
const erreurPassword = document.getElementById("erreur-password");
const bouton = document.getElementById("bouton");
const message = document.getElementById("message");

const MOT_DE_PASSE = "javascript2026";

const longueurValide = password => password.length >= 8;

inputPassword.addEventListener("input", () => {
  if (longueurValide(inputPassword.value)) {
    erreurPassword.textContent = "";
  } else {
    erreurPassword.textContent =
      "Le mot de passe doit contenir au moins 8 caractères.";
  }
});

function verifierSaisie(username, password) {
  if (username === "" || password === "") {
    throw new Error("Veuillez remplir tous les champs.");
  }
  if (!longueurValide(password)) {
    throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
  }
}

function verifierConnexion(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (password === MOT_DE_PASSE) {
        resolve("Connexion réussie");
      } else {
        reject(new Error("Nom d'utilisateur ou mot de passe incorrect."));
      }
    }, 1500);
  });
}

formulaire.addEventListener("submit", async e => {
  e.preventDefault(); 
  message.textContent = "";

  const username = inputUsername.value.trim();
  const password = inputPassword.value;

  try {
    verifierSaisie(username, password);

    bouton.disabled = true;
    bouton.textContent = "Connexion…";

    await verifierConnexion(username, password);

    window.location.href = `todo.html?username=${encodeURIComponent(username)}`;
  } catch (erreur) {
    message.textContent = erreur.message;
  } finally {
    bouton.disabled = false;
    bouton.textContent = "Se connecter";
  }
});