1. The problem: Prop Drilling
   Imagine your car listing app:

- App has the logged-in user's information.
- Header needs the user information.
- Profile also needs it.
- UserDetails needs it too.
  Without Context, you have to pass props through every component, even if some components don't use them.

This is called Prop Drilling.

```
<App user={user}>
  <Header user={user}>
    <Profile user={user}>
      <UserDetails user={user} />
    </Profile>
  </Header>
</App>
```

2. Solution: React Context
   Context allows a parent to make data available to components anywhere below it.

Think of it as a shared storage accessible to nested components. 3. How to implement Context?
There are 3 steps.

Step 1: Create Context

UserContext.js

```
import { createContext } from "react";

export const UserContext = createContext(null);
```

Step 2: Provide Context

Wrap the components that need access to the data.

```
import { UserContext } from "./UserContext";

function App() {
  const user = "Bushra";

  return (
    <UserContext value={user}>
      <Header />
    </UserContext>
  );
}
```

Step 3: Consume Context

Any nested component can access the value using useContext().

```
import { useContext } from "react";
import { UserContext } from "./UserContext";

function UserDetails() {
  const user = useContext(UserContext);

  return <h1>Hello {user}</h1>;
}
```

Output: Hello Bushra

<!-- =========================== -->

```
function carsReducer(cars, action) {
  switch (action.type) {

    case "ADD":
      return [...cars, action.car];

    case "DELETE":
      return cars.filter(car => car.id !== action.id);

    default:
      throw Error("Unknown action");
  }
}
```

anddd

```
import { useReducer } from "react";

function CarApp() {
  const [cars, dispatch] = useReducer(carsReducer, []);

  function handleAdd() {
    dispatch({
      type: "ADD",
      car: { id: 1, name: "Honda" }
    });
  }

  function handleDelete() {
    dispatch({
      type: "DELETE",
      id: 1
    });
  }

  return (
    <>
      <button onClick={handleAdd}>Add Car</button>
      <button onClick={handleDelete}>Delete Car</button>

      {cars.map(car => (
        <p key={car.id}>{car.name}</p>
      ))}
    </>
  );
}
```

<!-- =========================== -->

Quick cheat sheet
Term Remember
useReducer() Creates reducer-based state
state Current state
dispatch() Sends an action
action.type Describes what happened
reducer() Decides how state changes
return Provides the next state

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->
