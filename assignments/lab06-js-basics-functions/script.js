
// author: chand-khan824

// Part B — Variables

const shopName = "Campus Chai Corner";
let cupsSold = 0;
const isOpen = true;


// 2. Welcome function
function welcome(name) {
    return "Welcome, " + name + "!";
}


// 3. Total price function
function totalPrice(price, quantity) {
    return price * quantity;
}


// 4. Slices left function
function slicesLeft(slices, people) {
    return slices % people;
}


// 5. Ticket price function
function ticketPrice(age) {
    if (age < 12) {
        return 50;
    } else {
        return 100;
    }
}


// 6. Can vote function
function canVote(age, hasId) {
    return age >= 18 && hasId === true;
}


// Part C — Fix three bugs

// 8. withTax
function withTax(price) {
    return price * 1.1;
}


// 9. addPoints
function addPoints(score, points) {
    let total = score + points;
    return total;
}


// 10. isFree
function isFree(price) {
    if (price === 0) {
        return true;
    } else {
        return false;
    }
}


// Testing functions
console.log(welcome("Sara"));
console.log(totalPrice(50, 3));
console.log(slicesLeft(8, 3));
console.log(ticketPrice(11));
console.log(canVote(18, true));
console.log(withTax(100));
console.log(addPoints(40, 5));
console.log(isFree(0));
