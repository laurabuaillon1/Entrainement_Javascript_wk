const input = document.getElementById("champNom");
const button = document.getElementById("afficherNom");
const div = document.getElementById("div");

button.addEventListener("click", () => {
  const paragraphe = document.createElement("p");
  paragraphe.textContent = "Bonjour, " + input.value;

  div.appendChild(paragraphe);
});
