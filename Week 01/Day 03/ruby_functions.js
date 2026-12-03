// Tea data
let teas = [
  { name: "Green Tea", type: "Herbal", price: 200 },
  { name: "Black Tea", type: "Regular", price: 150 },
  { name: "Milk Tea", type: "Regular", price: 250 },
  { name: "Chamomile Tea", type: "Herbal", price: 300 },
  { name: "Chai pati Tea", type: "Special", price: 400 },
  { name: "White Tea", type: "Special", price: 350 },
];

// 1. Ruby Select and JS Filter
let filtervar = teas.filter((tea) => tea.price > 200);
console.log("Expensive teas:", filtervar);

// 2. Rubay Sum and JS Reduce
let sumval = teas.reduce((sum, tea) => sum + tea.price, 0);
console.log(sumval);

// 3. GROUP by is saeme, just snake case and camel case difference
let groupedTeas = Object.groupBy(teas, (tea) => tea.type);
console.log("Grouped teas:", groupedTeas);

// 4. Ruby sort_by and in JS Sort
let sortedTeas = [...teas].sort((a, b) => b.price - a.price);
console.log(sortedTeas);

// 5. Ruby first(5) and in JS got slice
let slicevar = sortedTeas.slice(0, 3);
console.log(slicevar);
