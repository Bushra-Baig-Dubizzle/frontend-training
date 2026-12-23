// FYI => Ordarss' Golden rule: Synchronous code (normal wala) → Microtasks (promises) → Tasks Queue (setTimeout).

// Part 1: prints 11 1 4 3 2
console.log(1+"1");
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
console.log(4);


// Part 2: prints BRB Hello Dog Cat (starts later)
setTimeout(() => {
  const run = async () => {
    console.log("Hello");
    await null; // the rest waits until normal code is done
    console.log("Cat");
  };

  console.log("BRB");
  run();
  console.log("Dog");
}, 100);
