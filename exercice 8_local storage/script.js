let btn = document.getElementById('btn');
let btnInit= document.getElementById('btn_init');
let compteur = 0 ;

btn.addEventListener("click",()=>{
        let nbClics = document.getElementById('nb_clicks');
        nbClics.textContent = "Nombre de clics";
        compteur++;
})