let a = parseFloat(prompt("Entrez le premier nombre :"));
let b = parseFloat(prompt("Entrez le deuxième nombre :"));

let somme = a + b;
let difference = a - b;
let produit = a * b;
let quotient = b !== 0 ? (a / b) : "Division impossible (division par zéro)";

console.log("=== Résultats des opérations ===");
console.log("Premier nombre : " + a);
console.log("Deuxième nombre : " + b);
console.log("Somme : " + somme);
console.log("Différence : " + difference);
console.log("Produit : " + produit);
console.log("Quotient : " + quotient);
