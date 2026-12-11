

// author: sababukhari
// ^ Replace the placeholder above with your own GitHub username. Keep that line.

// Lab 7 — Loops, Arrays, Objects and JSON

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

// Part B

function lastItem(list) {
  return list[list.length - 1];
}

function totalOf(numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total = total + numbers[i];
  }
  return total;
}

function countAbove(numbers, limit) {
  let count = 0;
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > limit) {
      count++;
    }
  }
  return count;
}

function makeStudent(name, age) {
  return {
    name: name,
    age: age
  };
}

function namesOf(list) {
  let names = [];
  for (let i = 0; i < list.length; i++) {
    names.push(list[i].name);
  }
  return names;
}

// Part C

function averageOf(numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total = total + numbers[i];
  }
  return total / numbers.length;
}

function orderTotal(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total = total + items[i].price * items[i].qty;
  }
  return total;
}

function priceFromJson(text, index) {
  const menu = JSON.parse(text);
  return menu[index].price;
}
