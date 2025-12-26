const input = document.getElementById("taskName");
const btn = document.getElementById("addBtn");

function afficherNom (nom){
    const msg = document.getElementById("message_name");
    msg.textContent = "Bienvenue " + input.value + ":";
    input.value = nom;

}


btn.addEventListener("click", () => {
    if (input.value) {
        localStorage.setItem("nom",input.value);
        afficherNom(input.value);
  }
});


window.addEventListener("load",()=>{
    const nomSauvegarder = localStorage.getItem("nom");
    if(nomSauvegarder){
        afficherNom(nomSauvegarder);
    }
})