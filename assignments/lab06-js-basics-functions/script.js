// author:  AreeshaAmeer001
// ^ Replace the placeholder above with your own GitHub username. Keep that line.

// Lab 6 — follow README.md in this folder. Keep every function name exactly
// as it is. Each function must RETURN its answer (not console.log it).

// ===================== Part B =====================

// B1. TODO: declare the three variables here (see README.md, Part B, item 1).
const shopName = "University Tea Point";
let cupsSold = 0;
const isOpen = true;

// B2. welcome(name)
function welcome(name) {
  return "Welcome, " + name + "!";
}

// B3. totalPrice(price, quantity)
function totalPrice(price, quantity) {
  return price * quantity;
}

// B4. slicesLeft(slices, people)
function slicesLeft(slices, people) {
  return slices % people;
}

// B5. ticketPrice(age)
function ticketPrice(age) {
  if (age < 12) {
    return 50;
  } else {
    return 100;
  }
}

// B6. canVote(age, hasId)
function canVote(age, hasId) {
  return age >= 18 && hasId;
}

// ===================== Part C =====================
// Har function ka 1 bug fix kiya hai.

// C8. withTax(price) - withTax(200) = 220
function withTax(price) {
  return price + price * 10 / 100;
}

// C9. addPoints(score, points) - addPoints(40, 5) = 45
function addPoints(score, points) {
  let total = score;
  total = total + points;
  return total;
}

// C10. isFree(price) - 0 ho to true, warna false
function isFree(price) {
  if (price === 0) {
    return true;
  } else {
    return false;
  }
}

// ===================== Try it =====================
console.log(welcome("Ayesha"));
console.log(totalPrice(60, 4));
console.log(slicesLeft(10, 4));
console.log(ticketPrice(10));
console.log(canVote(19, true));
console.log(withTax(300));
console.log(addPoints(50, 10));
console.log(isFree(0));