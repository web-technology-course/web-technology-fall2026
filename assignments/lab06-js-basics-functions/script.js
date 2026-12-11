// author: DarkMustang007

// B1
const shopName = "Campus Chai Shop";
let cupsSold = 0;
const isOpen = true;

function welcome(name) {
  return "Welcome, " + name + "!";
}

function totalPrice(price, quantity) {
  return price * quantity;
}

function slicesLeft(slices, people) {
  return slices % people;
}

function ticketPrice(age) {
  if (age < 12) {
    return 50;
  } else {
    return 100;
  }
}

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
console.log(totalPrice(50, 3));
console.log(slicesLeft(8, 3));
console.log(ticketPrice(11));
console.log(ticketPrice(12));
console.log(canVote(12, true));
console.log(canVote(18, true));
console.log(withTax(200));
console.log(addPoints(40, 5));
console.log(isFree(0));
console.log(isFree(50));
