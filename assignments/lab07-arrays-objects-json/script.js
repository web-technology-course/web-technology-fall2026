
// author: chand-khan824

// Part B

// 1. Return the last item of the array
function lastItem(list) {
    return list[list.length - 1];
}

// 2. Return the sum of all numbers
function totalOf(numbers) {
    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }

    return total;
}

// 3. Count numbers greater than the limit
function countAbove(numbers, limit) {
    let count = 0;

    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] > limit) {
            count++;
        }
    }

    return count;
}

// 4. Create a student object
function makeStudent(name, age) {
    return {
        name: name,
        age: age
    };
}

// 5. Return an array containing only student names
function namesOf(list) {
    let names = [];

    for (let i = 0; i < list.length; i++) {
        names.push(list[i].name);
    }

    return names;
}


// Part C

// 8. Calculate the average
function averageOf(numbers) {
    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }

    return total / numbers.length;
}

// 9. Calculate the total order bill
function orderTotal(items) {
    let total = 0;

    for (let i = 0; i < items.length; i++) {
        total += items[i].price * items[i].qty;
    }

    return total;
}

// 10. Get price from JSON text
function priceFromJson(text, index) {
    let menu = JSON.parse(text);

    return menu[index].price;
}
