// Objectifs : boucle while , condition && , opérateur ! , méthode push
// 1. Déclare const notes = [15, -3, 12, 0, 19, 22, 8] et un tableau vide valides .
// 2. Parcours notes avec une boucle while (index i ) ; ajoute dans valides chaque
// note strictement comprise entre 0 et 20 ( note > 0 && note < 20 ).
// 3. En sortie, log valides et le nombre d’éléments écartés ( notes.length - valides.length ).

const notes = [15, -3, 12, 0, 19, 22, 8];
const valides = [];

let i = 0;

while (i < notes.length) {
  let note = notes[i];

  if (!(note > 0 && note < 20)) {
    valides.push(notes);
  }
  i++;
}

console.log(valides);
console.log(notes.length - valides.length);
