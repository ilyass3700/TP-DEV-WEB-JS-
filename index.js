var x = 5;
let y = 10;
const z = 15;

//EX2
function testScope() {
  if (true) {
    var a = "var visible partout";
    let b = "let visible ici seulement";
  }

  console.log(a); // Fonctionne bien
  // console.log(b); // Erreur si décommentée : b n'est pas accessible hors du bloc if
}

testScope();

//EX3
function sayHello(personName) { // Changement ici : renommé `name` en `personName`
  return `Bonjour ${personName}`;
}

const sayHelloArrow = (personName) => `Bonjour ${personName}`; // Changement ici aussi : renommé `name` en `personName`

console.log(sayHello("Anas"));
console.log(sayHelloArrow("Ilyas"));

//EX4
const person = {
  name: "Sara",
  sayHello: function () {
    console.log("Bonjour " + this.name);
  },
  sayHelloArrow: () => {
    console.log("Bonjour " + this.name); // this ne fait pas référence à l'objet ici
  },
};

person.sayHello(); // "Bonjour Sara"
person.sayHelloArrow(); // "Bonjour undefined"

//EX5
const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi");
fruits.pop();
console.log(fruits);

//EX6
const nums = [1, 2, 3, 4, 5];

// Multiplie chaque nombre par 2
console.log(nums.map(n => n * 2));

// Garde seulement les nombres pairs
console.log(nums.filter(n => n % 2 === 0));

// Calcule la somme totale
console.log(nums.reduce((accumulator, n) => accumulator + n, 0));

//EX7
console.log(nums.find(n => n > 3)); // Trouve le premier nombre > 3, ici 4
console.log(nums.some(n => n < 0)); // Est-ce qu'il y a des nombres < 0 ? false
console.log(nums.every(n => n > 0)); // Est-ce que tous les nombres sont > 0 ? true

//EX8
const user = { id: 1, name: "Ali", city: "Rabat" };

// Déstructuration
const { name: userName, city } = user; // Renommé `name` en `userName` pour éviter la redéclaration
console.log(`${userName} habite à ${city}`);

// Renommage
const { name: fullName, ...rest } = user;
console.log(fullName); // "Ali"
console.log(rest); // { id: 1, city: "Rabat" }

//EX9
const p = new Promise((resolve) => {
  setTimeout(() => resolve("Opération terminée !"), 2000);
});

p.then(result => console.log(result));

//EX10
async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(data);
  } catch (e) {
    console.error("Erreur :", e.message);
  }
}

getUsers();

//EX11
const personName = "Nadia"; // Renommé `name` en `personName` ici aussi
const hour = new Date().getHours();
console.log(`Bonjour ${personName}, il est ${hour}h`);

//EX12
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log(arr2); // [1, 2, 3, 4]
function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4)); // 10

//EX13
const settings = { theme: null };
console.log(settings.theme ?? "light"); // light
const user2 = { profile: { email: "x@y.com" } };
console.log(user2.profile?.email); // x@y.com
console.log(user2.address?.city); // undefined
