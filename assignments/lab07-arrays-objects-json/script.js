// author: Shameen-Zahra

// Lab 7 — Loops, Arrays, Objects and JSON
// Keep every function name exactly as it is. Each function must RETURN its answer.

// ===================== Example data =====================
const marks = [12, 7, 20, 15];

const students = [
  { name: "Ayesha", age: 19 },
  { name: "Bilal", age: 21 },
  { name: "Sara", age: 20 }
];

const order = [
  { item: "Tea", price: 3, qty: 2 },
  { item: "Samosa", price: 2, qty: 3 }
];

const menuText = '[{"item":"Tea","price":3},{"item":"Coffee","price":4}]';

// ===================== Part B =====================

// B1. lastItem(list)
function lastItem(list) {
  return list[list.length - 1];
}

// B2. totalOf(numbers)
function totalOf(numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total = total + numbers[i];
  }
  return total;
}

// B3. countAbove(numbers, limit)
function countAbove(numbers, limit) {
  let count = 0;
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > limit) {
      count = count + 1;
    }
  }
  return count;
}

// B4. makeStudent(name, age)
function makeStudent(name, age) {
  return { name: name, age: age };
}

// B5. namesOf(list)
function namesOf(list) {
  const names = [];
  for (let i = 0; i < list.length; i++) {
    names.push(list[i].name);
  }
  return names;
}

// ===================== Part C =====================

// C8. averageOf(numbers) — fixed: the loop must use < not <=
function averageOf(numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total = total + numbers[i];
  }
  return total / numbers.length;
}

// C9. orderTotal(items)
function orderTotal(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total = total + items[i].price * items[i].qty;
  }
  return total;
}
// C10. priceFromJson(text, index)
function priceFromJson(text, index) {
  const menu = JSON.parse(text);
  return menu[index].price;
}

// ===================== Try it =====================
console.log(lastItem(marks));            // 15
console.log(totalOf(marks));             // 54
console.log(countAbove(marks, 10));      // 3
console.log(makeStudent("Sara", 20));    // { name: 'Sara', age: 20 }
console.log(namesOf(students));          // Ayesha, Bilal, Sara
console.log(averageOf(marks));           // 13.5
console.log(orderTotal(order));          // 12
console.log(priceFromJson(menuText, 1)); // 4