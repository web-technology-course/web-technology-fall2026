// author: AreeshaAmeer001
// ^ Replace the placeholder above with your own GitHub username. Keep that line.

// Lab 7 — follow README.md in this folder. Keep every function name exactly
// as it is. Each function must RETURN its answer (not console.log it).
// Every loop in this lab is a for loop like the ones in R14:
//   for (let i = 0; i < list.length; i++) { ... }

// Example data you can use to try your functions in the Console.
const marks = [12, 7, 20, 15];

const students = [
  { name: "Ayesha", age: 19 },
  { name: "Bilal", age: 21 },
  { name: "Sara", age: 20 },
];

const order = [
  { item: "Tea", price: 3, qty: 2 },
  { item: "Samosa", price: 2, qty: 3 },
];

const menuText = '[{"item":"Tea","price":3},{"item":"Coffee","price":4},{"item":"Cake","price":6}]';


// ===================== Part B =====================

// B1. lastItem(list)
function lastItem(list) {
  let index = list.length - 1;
  return list[index];
}


// B2. totalOf(numbers)
function totalOf(numbers) {
  let sum = 0;

  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }

  return sum;
}


// B3. countAbove(numbers, limit)
function countAbove(numbers, limit) {
  let counter = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > limit) {
      counter++;
    }
  }

  return counter;
}


// B4. makeStudent(name, age)
function makeStudent(name, age) {
  let student = {
    name: name,
    age: age
  };

  return student;
}


// B5. namesOf(list)
function namesOf(list) {
  let result = [];

  for (let i = 0; i < list.length; i++) {
    result.push(list[i].name);
  }

  return result;
}


// ===================== Part C =====================

// C8. averageOf(numbers)
function averageOf(numbers) {
  let sum = 0;

  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }

  return sum / numbers.length;
}


// C9. orderTotal(items)
function orderTotal(items) {
  let bill = 0;

  for (let i = 0; i < items.length; i++) {
    bill += items[i].price * items[i].qty;
  }

  return bill;
}


// C10. priceFromJson(text, index)
function priceFromJson(text, index) {
  let products = JSON.parse(text);

  return products[index].price;
}


// ===================== Try it =====================

console.log("Last Item:", lastItem(marks));
console.log("Total:", totalOf(marks));
console.log("Count Above 10:", countAbove(marks, 10));
console.log("Student:", makeStudent("Areesha", 20));
console.log("Names:", namesOf(students));
console.log("Average:", averageOf(marks));
console.log("Order Total:", orderTotal(order));
console.log("JSON Price:", priceFromJson(menuText, 1));