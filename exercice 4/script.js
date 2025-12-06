// Exercice 1 : Sélectionner et Modifier un élément HTML
// Instructions (fichier script.js) :
// 1. Sélectionne le titre <h1> par son ID et change son contenu pour afficher "Bonjour, étudiant !".
// 2. Sélectionne le paragraphe <p> et modifie son style en mettant la couleur du texte en rouge et la taille en 20px.

const h1 = document.getElementById("titre")
h1.textContent= "Bonjour,étudiant!"
const p = document.getElementById("texte")
p.style.color = "red";
p.style.fontSize = 20;
