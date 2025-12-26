// Exercice 1 – Réagir à un clic sur un bouton
// Créez une page HTML contenant un bouton avec l’attribut id="monBouton" .
// Dans un script JavaScript, utilisez un écouteur d’événement pour détecter le
// clic sur ce bouton. Lorsque l’utilisateur clique sur le bouton, affichez une boîte
// de dialogue ( alert ) contenant le texte suivant :
// "Vous avez cliqué sur le bouton."


const button = document.getElementById("monBouton");

button.addEventListener("click",()=>{
    alert ("Vous avez clqiué sur le bouton")
})