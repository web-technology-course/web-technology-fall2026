// author: manan8989-png
// ^ Replace the placeholder above with your own GitHub username. Keep that line.

// ===================== Part B =====================

// B1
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

// C8. withTax(price)
function withTax(price) {
  return price + price * 10 / 100;
}

// C9. addPoints(score, points)
function addPoints(score, points) {
  let total = score;
  total = total + points;
  return total;
}

// C10. isFree(price)
function isFree(price) {
  if (price === 0) {
    return true;
  } else {
    return false;
  }
}

// ===================== Try it =====================
console.log(welcome("Sara"));      // Welcome, Sara!
console.log(totalPrice(50, 3));    // 150
console.log(slicesLeft(8, 3));     // 2
console.log(ticketPrice(11));      // 50
console.log(ticketPrice(12));      // 100
console.log(canVote(18, true));    // true
console.log(withTax(200));         // 220
console.log(addPoints(40, 5));     // 45
console.log(isFree(0));            // true
