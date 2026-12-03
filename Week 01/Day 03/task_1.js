// TASK 1: Predict and run 15 snippets.

console.log("\nTYPE COERCION");

// 1. String + Number
console.log("5" + 2); // "52"

// 2. String - Number
console.log("5" - 2); // 3

// 3. Loose vs strict equality
console.log(0 == false, 0 === false); // true, false

// 4. Truthiness
console.log(Boolean([]), Boolean("")); // true, false

// 5. Null vs undefined
console.log(null == undefined, null === undefined); // true, false

console.log("\nHOISTING");

// 6. var is hoisted and initialized with undefined
console.log(hoistedVar); // undefined
var hoistedVar = 10;

// 7. let cannot be accessed before declaration (TDZ)
try {
  console.log(temporalLet);
  let temporalLet = 10;
} catch (error) {
  console.log(error.name); // ReferenceError
}

// 8. Function declarations are hoisted
sayHello();

function sayHello() {
  console.log("Hello!");
}

// 9. Function expressions are not ready before assignment
try {
  notReadyYet();
} catch (error) {
  console.log(error.name); // TypeError
}

var notReadyYet = function () {
  console.log("This runs after assignment.");
};

// 10. Local var is hoisted within its function
var outerX = 10;

function testHoisting() {
  console.log(innerX); // undefined
  var innerX = 20;
}

testHoisting();

console.log("\nTHIS");

// 11. Regular function gets this from the calling object
const car11 = {
  name: "Honda Civic",
  showName: function () {
    console.log(this.name); // Honda Civic
  },
};

car11.showName();

// 12. Arrow function does not have its own this
const car12 = {
  name: "Honda Civic",
  showName: () => console.log(this.name),
};

car12.showName(); // undefined in this context

// 13. Detached method loses its object context
const car13 = {
  name: "Honda Civic",
  showName: function () {
    console.log(this.name);
  },
};

const detachedShowName = car13.showName;
detachedShowName(); // undefined (strict mode)

// 14. Regular callback has its own this
const car14 = {
  name: "Honda Civic",
  showName: function () {
    setTimeout(function () {
      console.log(this); // undefined in strict mode
    }, 0);
  },
};

car14.showName();

// 15. Arrow callback inherits this from the surrounding function
const car15 = {
  name: "Honda Civic",
  showName: function () {
    setTimeout(() => console.log(this.name), 0);
  },
};

car15.showName(); // Honda Civic (after a short delay)

// -========>
let arr = [1, 2];

// create an array from: arr and [3,4]
console.log( arr.concat([3, 4]) ); // 1,2,3,4

console.log( arr)