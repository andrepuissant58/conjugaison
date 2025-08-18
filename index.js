const verbes = [
  { infinitif: "finir", temps: "présent", sujet: "je", reponse: "je finis" },
  { infinitif: "finir", temps: "présent", sujet: "nous", reponse: "nous finissons" },
  { infinitif: "finir", temps: "imparfait", sujet: "tu", reponse: "tu finissais" },
  { infinitif: "finir", temps: "futur", sujet: "il", reponse: "il finira" },
  { infinitif: "finir", temps: "passé composé", sujet: "vous", reponse: "vous avez fini" },
  { infinitif: "finir", temps: "conditionnel", sujet: "ils", reponse: "ils finiraient" },
  { infinitif: "finir", temps: "présent", sujet: "elles", reponse: "elles finissent" },
  { infinitif: "finir", temps: "imparfait", sujet: "je", reponse: "je finissais" },
  { infinitif: "finir", temps: "futur", sujet: "nous", reponse: "nous finirons" },
  { infinitif: "finir", temps: "conditionnel", sujet: "tu", reponse: "tu finirais" }
];

let niveau = 0;
let pieces = 0;
let enPause = false;

function afficherQuestion() {
  if (niveau >= verbes.length) {
    document.getElementById("feedback").textContent = "🎉 Bravo ! Tu as terminé tous les niveaux !";
    return;
  }

  const v = verbes[niveau];
  document.getElementById("question").textContent = `${v.infinitif} au ${v.temps} avec "${v.sujet}"`;
  document.getElementById("niveau").textContent = `Niveau ${niveau + 1}`;
  document.body.style.backgroundColor = `hsl(${niveau * 36}, 80%, 90%)`;
}

function validerReponse() {
  if (enPause) return;

  const reponse = document.getElementById("reponse").value.trim().toLowerCase();
  const bonneReponse = verbes[niveau].reponse.toLowerCase();

  if (reponse === bonneReponse) {
    pieces += 10;
    niveau++;
    document.getElementById("pieces").textContent = `Pièces : ${pieces}`;
    document.getElementById("feedback").textContent = "✅ Bonne réponse !";
    document.getElementById("reponse").value = "";
    afficherQuestion();
  } else {
    document.getElementById("feedback").textContent = "❌ Essaie encore ! Tu peux le faire !";
  }
}

function pauseJeu() {
  enPause = true;
  document.getElementById("feedback").textContent = "⏸ Jeu en pause.";
}

function reprendreJeu() {
  enPause = false;
  document.getElementById("feedback").textContent = "";
}

function rejouer() {
  niveau = 0;
  pieces = 0;
  enPause = false;
  document.getElementById("pieces").textContent = "Pièces : 0";
  document.getElementById("reponse").value = "";
  document.getElementById("feedback").textContent = "";
  afficherQuestion();
}

window.onload = afficherQuestion;
