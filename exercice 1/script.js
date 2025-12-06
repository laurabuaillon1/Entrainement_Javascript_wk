// Objectifs : boucle for , condition combinée || , opérateur !
// 1. Crée un tableau vide multiples .
// 2. À l’aide d’une boucle for qui parcourt les entiers de 1 à 100 inclus :
// Si le nombre est multiple de 3 ou de 5 ( nombre % 3 === 0 || nombre % 5 === 0 ),
// fais multiples.push(nombre) .
// Sinon, ajoute à multiples la chaîne "!" + nombre (ex. "!7" ).
// 3. Affiche le tableau final dans la console.




const multiples = [];

for (let nombre = 1; nombre <= 100;nombre++ ) {
  if (nombre % 3 === 0 || nombre % 5 === 0) {
    multiples.push(nombre);
  } else {
    multiples.push ("!"+ nombre)
  }
}

console.table(multiples)
