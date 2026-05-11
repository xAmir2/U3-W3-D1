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
let firstName: string = "Giangiorgio";
let age: number = 88;
let typeScript: boolean = true;

/* 3) Tipizza il parametro della seguente funzione:
   const greet = (name) => {  return "Ciao " + name } */
const greet = (name: string) => {
  return "Ciao" + name;
};

/* 4) Specifica il tipo di ritorno della seguente funzione:
const sum = (a: number, b: number) => {
  return a + b;
};*/
const sum = (a: number, b: number): number => {
  return a + b;
};
sum(1, 2);

// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.

const priceVat = (a: number) => {
  return a * 1.22;
};
console.log(priceVat(100));

// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.
const strLength = (a: string, b: string): number => {
  const sum = a + b;
  return sum.length;
};

console.log(strLength("Hello", "World"));

// 7) Cos'è un Type Union e come si scrive?
// A Type Union is when there are two different types like string | number i.e.:
let mix: string | number;
mix = "Tony";
mix = 2093;

// 8) Crea una variabile che possa contenere un numero, null o undefined.
let unknown: number | undefined | null;
unknown = 10;
unknown;
unknown = null;

// 9) Crea un tipo per rappresentare i giorni della settimana usando union di stringhe letterali.
type Months =
  | "Genuary"
  | "February"
  | "March"
  | "April"
  | "May"
  | "June"
  | "July"
  | "August"
  | "September"
  | "October"
  | "November"
  | "December";

/* 10) Tipizza il seguente array di numeri nei due modi possibili:*/
const numbers = [1, 2, 3];
const numbers1: number[] = [1, 2, 3];
const numbers2: Array<number> = [1, 2, 3];

// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.
const tuple: readonly [string, string, string, number, number] = [
  "Hello",
  "world",
  "!",
  5,
  2026,
];
console.log(tuple);

// 12) Qual è la differenza tra type e interface?
// The difference between types and interface are:
// Types are generally used for advance features like unions
// Interface is generally used for object-oriented design and APIs/classes

// 13) Definisci un'interfaccia in TypeScript per un oggetto dotato di proprietà "firstname", "lastname", e "age".
interface Human {
  firstname: string;
  lastname: string;
  age: number;
}

// 14) Crea un'interfaccia per un utente con email obbligatoria e telefono opzionale.
interface User {
  email: string;
  phone?: number;
}

// 15) Crea un array tipizzato di oggetti "Studente" con nome e voto.
interface Student {
  name: string;
  score: number;
}

const classroom: Student[] = [
  { name: "John", score: 30 },
  { name: "Tony", score: 40 },
];

// 16) Crea un'interfaccia base "Veicolo" e estendila per creare "Auto".
interface Vehicle {
  brand: string;
}

interface Car extends Vehicle {
  year: number;
}

// 17) Crea un oggetto che implementi l'interfaccia Auto.
const car: car = {
  brand: "BMW",
  year: 2025,
};
// 18) Cosa sono i Generics in TypeScript?
// Generics are placeholders that will be substituted with type values.

// 19) È possibile avere più tipi generici in un'interfaccia?
// Yes

// 20) Crea un'interfaccia generica per una risposta API.
interface ApiResponse<A, B, C, D, E> {
  id: A;
  title: B;
  year: C;
  category: D;
  price: E;
}
