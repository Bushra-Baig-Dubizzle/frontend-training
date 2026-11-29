
// TASK 1: Predict and run 15 snippets.
// Run: node task-1-snippets.js

console.log("\nTYPE COERCION");

// 1. String + Number
console.log("5" + 2); // "52"

// 2. String - Number
console.log("5" - 2); // 3

// 3. Loose vs strict equality
console.log(0 == false, 0 === false); // true, false

// 4. Truthiness
console.log(Boolean(0));         // false
console.log(Boolean(1));         // true
console.log(Boolean(""));        // false
console.log(Boolean("Hello"));   // true
console.log(Boolean(null));      // false
console.log(Boolean(undefined)); // false
console.log(Boolean([]));        // true
console.log(Boolean({}));        // true

// 5. Null vs undefined
console.log(null == undefined, null === undefined); // true, false


console.log("\nHOISTING");




// HOISTING

// 6. var is hoisted
console.log(hoistedVar); // undefined
var hoistedVar = 10;

// 7. let cannot be used before declaration
try {
    console.log(myName);
    let myName = "Bushra";
} catch (error) {
    console.log(error.name); // ReferenceError
}

// 8. Function declaration is hoisted
sayHello();

function sayHello() {
    console.log("Hello!");
}

// 9. Function expression cannot be called before assignment
try {
    greet();
} catch (error) {
    console.log(error.name); // TypeError
}

var greet = function () {
    console.log("Good morning!");
};

// 10. Local var is hoisted inside a function
function checkVariable() {
    console.log(age); // undefined
    var age = 25;
}

checkVariable();


console.log("\nTHIS");

// 11. Regular function uses this from the calling object
const car1 = {
    name: "Honda",
    showName: function () {
        console.log(this.name);
    }
};

car1.showName(); // Honda

// 12. Arrow function does not have its own this
const car2 = {
    name: "Toyota",
    showName: () => {
        console.log(this.name);
    }
};

car2.showName(); // undefined in this context

// 13. Calling a method separately loses its object context
const car3 = {
    name: "BMW",
    showName: function () {
        console.log(this.name);
    }
};

const showCar = car3.showName;
showCar(); // undefined (in strict mode)

// 14. Regular callback has its own this
const car4 = {
    name: "Audi",
    showName: function () {
        setTimeout(function () {
            console.log(this);
        }, 0);
    }
};

car4.showName();

// 15. Arrow callback uses this from the surrounding function
const car5 = {
    name: "Suzuki",
    showName: function () {
        setTimeout(() => {
            console.log(this.name);
        }, 0);
    }
};

car5.showName(); // Suzuki
