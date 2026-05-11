"use strict";
// 1) Quali sono i tipi primitivi principali in TypeScript?
/* The primitive types of TypeScript are:
   - string
   - number
   - boolean
   - undefined
   - null
   - any
*/
// 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.
let firstName = "Giangiorgio";
let age = 88;
let typeScript = true;
/* 3) Tipizza il parametro della seguente funzione:
   const greet = (name) => {  return "Ciao " + name } */
const greet = (name) => {
    return "Ciao" + name;
};
/* 4) Specifica il tipo di ritorno della seguente funzione:
const sum = (a: number, b: number) => {
  return a + b;
};*/
const sum = (a, b) => {
    return a + b;
};
sum(1, 2);
// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.
const priceVat = (a) => {
    return a * 1.22;
};
console.log(priceVat(100));
// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.
const strLength = (a, b) => {
    const sum = a + b;
    return sum.length;
};
console.log(strLength("Hello", "World"));
// 7) Cos'è un Type Union e come si scrive?
// A Type Union is when there are two different types like string | number i.e.:
let mix;
mix = "Tony";
mix = 2093;
// 8) Crea una variabile che possa contenere un numero, null o undefined.
let unknown;
unknown = 10;
unknown;
unknown = null;
/* 10) Tipizza il seguente array di numeri nei due modi possibili:*/
const numbers = [1, 2, 3];
const numbers1 = [1, 2, 3];
const numbers2 = [1, 2, 3];
// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.
const tuple = [
    "Hello",
    "world",
    "!",
    5,
    2026,
];
console.log(tuple);
const classroom = [
    { name: "John", score: 30 },
    { name: "Tony", score: 40 },
];
// 17) Crea un oggetto che implementi l'interfaccia Auto.
const car = {
    brand: "BMW",
    year: 2025,
};
