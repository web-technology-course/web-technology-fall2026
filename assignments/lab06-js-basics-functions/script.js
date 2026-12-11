// author: Sahresh
// ^ Replace the placeholder above with your own GitHub username. Keep that line.

// Lab 6 — follow README.md in this folder. Keep every function name exactly
// as it is. Each function must RETURN its answer (not console.log it).

// ===================== Part B =====================

// B1. TODO: declare the three variables here (see README.md, Part B, item 1).
const shopName = "Campus Chai Corner";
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
    return age >= 18 && hasId === true;
}

// ===================== Part C =====================
// Each function below has exactly ONE bug. Find it and fix it.
// Don't rename the functions.

// C8. withTax(price) should give back the price plus 10% tax.
//     withTax(200) should give back 220.
function withTax(price) {
  return price + price * 10 / 100;
}

// C9. addPoints(score, points) should give back score + points.
//     addPoints(40, 5) should give back 45.
function addPoints(score, points) {
  let total = score;
  total = total + points;
  return total;
}

// C10. isFree(price) should give back true when price is 0, and false
//      for any other price.
function isFree(price) {
  if (price === 0) {
    return true;
  } else {
    return false;
  }
}

// ===================== Try it =====================
// Put console.log(...) lines below to try your functions in the browser,
// for example:  console.log(welcome("Sara"));
console.log(welcome("Sara"));
console.log(welcome("Sahresh"));
console.log(welcome("Ali"));

console.log(totalPrice(50, 3));
console.log(totalPrice(100, 5));
console.log(totalPrice(25, 4));

console.log(slicesLeft(8, 3));
console.log(slicesLeft(10, 4));
console.log(slicesLeft(12, 5));

console.log(ticketPrice(5));
console.log(ticketPrice(11));
console.log(ticketPrice(12));
console.log(ticketPrice(20));

console.log(canVote(20, true));
console.log(canVote(16, true));
console.log(canVote(20, false));
console.log(canVote(18, true));

console.log(addPoints(40, 5));

console.log(isFree(0));
console.log(isFree(50));
console.log(isFree(100));