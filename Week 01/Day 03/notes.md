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

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->
