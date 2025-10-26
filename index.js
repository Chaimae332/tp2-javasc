// exercice1:
var x= 15;
let y =20;
const z = 14 ;
// exercice 2:
function testScope() { 
if (true) { 
var a = "var visible partout"; 
let b = "let visible ici seulement"; 
} 
console.log(a); 
console.log(b); // Pourquoi erreur ? 
} 
testScope(); 
//  b est déclarée avec let, donc elle n’existe qu’à l’intérieur de bloc 


// exercice 3: 

function sayHello(name) { 
return `Bonjour ${name}`; 
} 
const sayHelloArrow = (name) => `Bonjour ${name}`; 

// sayHello : fonction classique
// sayHelloArrow : fonction fléchée (syntaxe plus courte)


// exercice 4:
const person = { 
  name: "Sara", 
  sayHello: function () { 
    console.log("Bonjour " + this.name); 
  }, 
  sayHelloArrow: () => { 
    console.log("Bonjour " + this.name); 
  }, 
}; 
 
person.sayHello(); 
person.sayHelloArrow();

// Bonjour Sara
// Bonjour undefined    this dans une fléchée = contexte externe

// exercice 5: import and export 
// index.js 
import message, { PI, carre } from "./mathUtils.js"; 
 
message(); //  Module mathUtils chargé ! 
console.log("PI =", PI); 
console.log("Carré de 5 =", carre(5)); 


// tableaux et methode modernes 

const fruits = ["pomme", "banane", "orange"]; 
fruits.push("kiwi"); 
fruits.pop(); 
console.log(fruits); 

//  il va voir meme tableau 



const nums = [1, 2, 3, 4, 5]; 
console.log(nums.map(n => n * 2));  
console.log(nums.filter(n => n % 2 === 0));  
console.log(nums.reduce((sum, n) => sum + n, 0)); 
console.log(nums.find(n => n > 3)); 
console.log(nums.some(n => n < 0)); 
console.log(nums.every(n => n > 0)); 

// 1 -[2, 4, 6, 8, 10]     --multiplie chaque élément par 2
// 2-  [2, 4]               -- garde les nombres pairs
// 3- 15               -- somme de tous les éléments
// 4-  4                     -- premier nombre > 3
// 5- false                -- au moins un <0 ? non
// 6- true                  -- tous >0 ? oui
 
// Objets et déstructuration   --Exercice 8 


const user = { id: 1, name: "Ali", city: "Rabat" }; 
 
// Déstructuration 
const { name, city } = user; 
console.log(`${name} habite à ${city}`); 
//   "Ali habite à Rabat" 
// Renommage 
const { name: fullName, ...rest } = user; 
console.log(fullName); 
console.log(rest); 
 

// Asynchronisme et Promesses 
// Exercice 9 – Promise simple 

const p = new Promise((resolve) => { 
  setTimeout(() => resolve("Opération terminée !"), 2000); 
}); 
 
p.then(result => console.log(result)); 
// Après 2 secondes : "Opération terminée !"


//  Exercice 10 – async/await 


async function getUsers() { 
  try { 
    const res = await 
fetch("https://jsonplaceholder.typicode.com/users"); 
    const data = await res.json(); 
    console.log(data); 
  } catch (e) { 
    console.error("Erreur :", e.message); 
  } 
} 
 
getUsers(); 

  
// Fonctions avancées et opérateurs modernes 
// Exercice 11 – Template literals
const namz = "Nadia"; 
const hour = new Date().getHours(); 
console.log(`Bonjour ${namz}, il est ${hour}h`);

// Exercice 12 – Spread / Rest 
const arr1 = [1, 2]; 
const arr2 = [...arr1, 3, 4]; 
console.log(arr2); 
function sum(...numbers) { 
return numbers.reduce((a, b) => a + b, 0); 
} 
console.log(sum(1, 2, 3, 4));

// Exercice 13 – Optional chaining et Nullish coalescing 

const settings = { theme: null }; 
console.log(settings.theme ?? "light"); // light 
const user2 = { profile: { email: "x@y.com" } }; 
console.log(user2.profile?.email); // x@y.com 
console.log(user2.address?.city);  // undefined 




