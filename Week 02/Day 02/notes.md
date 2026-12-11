<!-- =========================== -->

Local variables don’t persist between renders. When React renders this component a second time, it renders it from scratch—it doesn’t consider any changes to the local variables.
Changes to local variables won’t trigger renders. React doesn’t realize it needs to render the component again with the new data.
To update a component with new data, two things need to happen:

Retain the data between renders.
Trigger React to render the component with new data (re-rendering).

<!-- =========================== -->

Hooks—functions starting with use—can only be called at the top level of your components or your own Hooks. You can’t call Hooks inside conditions, loops, or other nested functions. Hooks are functions, but it’s helpful to think of them as unconditional declarations about your component’s needs.

<!-- =========================== -->

How useState works :
![alt text](image.png)

<!-- =========================== -->

Slice vs Splice:

slice lets you copy an array or a part of it.
splice mutates the array (to insert or delete items).

<!-- =========================== -->

In React useState, always treat arrays as immutable (read-only). Mutable methods like push(), pop(), splice(), sort(), and reverse() modify the original array, which can prevent React from detecting state changes because the reference stays the same. Instead, use immutable methods like [...arr], filter(), map(), slice(), and [...arr].sort() to create a new array and pass it to the state setter using setState().

<!-- =========================== -->

Inserting item in a certain position in an array:

```
 function handleClick() {
    const insertAt = 1; // Could be any index
    const nextArtists = [
      // Items before the insertion point:
      ...artists.slice(0, insertAt),
      // New item:
      { id: nextId++, name: name },
      // Items after the insertion point:
      ...artists.slice(insertAt)
    ];
    setArtists(nextArtists);
    setName('');
  }
```

<!-- =========================== -->

For updating an object:

```
const newCars = cars.map(car => {
  if (car.id === 1) {
    return { ...car, price: 22000 };
  } else {
    return car;
  }
});
```

<!-- =========================== -->

Shallow Copying
One-liner: Shallow copying creates a new array, but the objects inside it are still shared with the original array.

```
//Incorrect
const cars = [{ name: "Honda", price: 20000 }];

const newCars = [...cars];

newCars[0].price = 25000;

console.log(cars[0].price); // 25000
```

Issue: Even though newCars is a new array, both arrays point to the same Honda object. Changing it through newCars also changes the original cars object. This is mutation.

```
const newCars = cars.map(car => ({
  ...car,
  price: 25000
}));
```

<!-- =========================== -->

Lifting state up:

It Means to take up the local states to parent root, to share it

<!-- =========================== -->

Controlled vs Uncontrolled Components

- Uncontrolled component: Manages its own state using useState. The parent cannot directly control its behavior.
- Controlled component: Receives important information through props. The parent controls its behavior.
- Uncontrolled: Easier to use because it requires less configuration.
- Controlled: More flexible because the parent can coordinate multiple components.
- Components can use a combination of both props and local state.
- When creating a component, decide which information should be managed by the parent (props) and which should be managed internally (state).
- You can refactor from uncontrolled to controlled later if needed.

```
// Uncontrolled
function Panel() {
  const [isActive, setIsActive] = useState(false);
}

// Controlled
function Panel({ isActive }) {
  return <div>{isActive ? "Open" : "Closed"}</div>;
}
```

- Uncontrolled = Component controls itself.
- Controlled = Parent controls the component through props.

<!-- =========================== -->

Instead of using rails which may take me longer time to setup, my main goal is connecting muy FE to the BE of some endpoint. So i ma using node.js


<!-- =========================== -->
To run this, please do 

```
node server.js in backend folder
```

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->
