<!-- =========================== -->

What is Socket.IO?
Socket.IO allows your frontend and backend to communicate in real time.

For example:

- React asks: "Give me all cars."
- Express responds with cars.
  With Socket.IO:
- Express can send information to React whenever something happens.
- React doesn't need to keep asking for updates.

There are three important concepts:

- emit() – send an event.
- on() – listen for an event.
- connect – connection established.

<!-- =========================== -->

```
import { io } from "socket.io-client";

const socket = io("http://localhost:3000");

socket.on("connect", () => {
  console.log("Connected!");
});
```

<!-- =========================== -->

![alt text](image.png)

<!-- =========================== -->

```
// firebase.js

import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
apiKey: "YOUR_API_KEY",
authDomain: "car-app.firebaseapp.com",
databaseURL: "YOUR_DATABASE_URL",
projectId: "car-app"
};

// Connect to this Firebase project
const app = initializeApp(firebaseConfig);

// Get its Realtime Database
const db = getDatabase(app);

export { db };
```

<!-- =========================== -->

```
import { getDatabase, ref, set, get, onValue,
         update, remove, push, runTransaction, off }
from "firebase/database";

// Connect to Firebase database
const db = getDatabase();

// Select the cars section of our database
const carsRef = ref(db, "cars");


// 1. SET - Add or replace a car
async function addCar() {
  await set(ref(db, "cars/car1"), {
    name: "Honda Civic",
    price: 5000000,
    likes: 0
  });
}


// 2. GET - Read data only once
async function getCars() {
  const snapshot = await get(carsRef);

  if (snapshot.exists()) {
    console.log(snapshot.val());
  } else {
    console.log("No cars found");
  }
}


// 3. ONVALUE - Listen for real-time changes
function listenToCars() {
  onValue(carsRef, (snapshot) => {
    const cars = snapshot.val();
    console.log("Cars updated:", cars);
  });
}


// 4. UPDATE - Change only selected fields
async function updateCar() {
  await update(ref(db, "cars/car1"), {
    price: 5500000
  });
}


// 5. PUSH - Add a car with an automatically generated ID
async function addAnotherCar() {
  const newCarRef = push(carsRef);

  await set(newCarRef, {
    name: "Toyota Corolla",
    price: 4000000,
    likes: 0
  });
}


// 6. REMOVE - Delete a car
async function deleteCar() {
  await remove(ref(db, "cars/car1"));
}


// 7. TRANSACTION - Safely increase likes
async function likeCar() {
  await runTransaction(
    ref(db, "cars/car1/likes"),
    (currentLikes) => {
      return (currentLikes || 0) + 1;
    }
  );
}


// 8. OFF - Stop listening for changes
function stopListening() {
  off(carsRef);
}
```

<!-- =========================== -->
