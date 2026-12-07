let [name1, name2, ...rest] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];

// rest is an array of items, starting from the 3rd one
console.log(rest[0]); // Consul
console.log(rest[1]); // of the Roman Republic
console.log(rest.length); // 2

<!-- =========================== -->

How to put in a default vlaue ?
showMenu({}); // ok, all values are default

showMenu(); // this would give an error

becaus epassing in a n empty braces is faarigh.
So, try
function showMenu({ title = "Menu", width = 100, height = 200 } = {}) {
alert( `${title} ${width} ${height}` );
}

showMenu(); // Menu 100 200

p1)


<!-- =========================== -->

https://javascript.info/destructuring-assignment#the-maximal-salary

let salaries = {
"John": 100,
"Pete": 300,
"BRB": 500,
"ferfer": 500,
"Mary": 250
};

function topSalary(salaries) {
let max = 0;
let maxNames = [];
for (const [name, salary] of Object.entries(salaries)) {
if (salary > max) {
max = salary;
maxNames = [name];
} else if (salary === max) {
maxNames.push(name);
}
}
console.log(maxNames);
}

topSalary(salaries);

<!-- =========================== -->

let arr = ["I", "go", "home"];

delete arr[1]; // remove "go"

But it will occupy space, only rmeove th value

<!-- =========================== -->

The arr.splice method is a Swiss army knife for arrays. It can do everything: insert, remove and replace elements.

The syntax is:

arr.splice(start[, deleteCount, elem1, ..., elemN])

It modifies arr starting from the index start: removes deleteCount elements and then inserts elem1, ..., elemN at their place. Returns the array of removed elements.
FYI =>> Negative indexes allowed

<!-- =========================== -->

Positive and negative indexes
![alt text](image.png)

<!-- =========================== -->

Concat the arrays:

Code | What are we passing?

---

concat([3, 4]) | One array
concat([3, 4], [5, 6]) | Two arrays
concat([3, 4], 5, 6) | One array + two individual numbers

<!-- =========================== -->

Symbol.isConcatSpreadable
yeh bhi kuch ha.
let arr = [1, 2];

let arrayLike = {
0: "something",
1: "else",
[Symbol.isConcatSpreadable]: true,
length: 2
};

alert( arr.concat(arrayLike) ); // 1,2,something,else

<!-- =========================== -->

arr.filter(function(item, index, array)) => {item => item.id < 3}

<!-- =========================== -->

Reduce:

let value = arr.reduce(function(accumulator, item, index, array) {
// ...
}, [initial]);

Example:

let arr = [1, 2, 3, 4, 5];
let result = arr.reduce((sum, current) => sum + current, 0);
OR
let result = arr.reduce((sum, current) => sum + current); //NO initial vlaue

<!-- =========================== -->

Array.isArray
Arrays do not form a separate language type. They are based on objects.

So typeof does not help to distinguish a plain object from an array:

<!-- =========================== -->

Skipping this topic => Most methods support “thisArg”

<!-- =========================== -->

function camelize(str) {
let arr = str.split("-").filter(word => word !== "");

return (arr.map((word, index) => {
if (index === 0) return word;
let lowercase = word.toLowerCase();
let capitalised = lowercase[0].toUpperCase();
let newWord = capitalised + lowercase.slice(1);
return newWord //.join("");
})).join("");
}

let a = camelize("-webkit-transition")

console.log(a);

<!-- =========================== -->

let arr = [5, 3, 8, 1];

function filterRange(arr, a, b) {
return arr.filter(item => item >= a && item <=b)
}

let filtered = filterRange(arr, 1, 4);
console.log(filtered);

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->


