<!-- =========================== -->

DOM => Dc=ocument Obj model

Basic Data types

<!-- =========================== -->

Method What it does
getElementById() Selects element by ID
getElementsByClassName() Selects elements by class
getElementsByTagName() Selects elements by tag
querySelector() Selects the first matching element
querySelectorAll() Selects all matching elements

<!-- =========================== -->

Window Document
Represents browser window Represents webpage
Provides browser-related functionality Provides webpage-related functionality
window.alert() document.querySelector()
window.location document.body
window.setTimeout() document.createElement()
Memory trick:

Window = Browser

Document = Webpage inside browser

<!-- =========================== -->

```
// Select by ID
const heading = document.getElementById("heading");

// Select by class
const description = document.getElementsByClassName("description");

// Select by tag
const paragraphs = document.getElementsByTagName("p");

// Select first matching element
const firstParagraph = document.querySelector("p");

// Select all matching elements
const allParagraphs = document.querySelectorAll("p");s
```

<!-- =========================== -->

- querySelector() → First matching element.
- querySelectorAll() → All matching elements.

- querySelectorAll() returns a static NodeList.
- getElementsByClassName() returns a live HTMLCollection.
<!-- =========================== -->

1. Selecting HTML elements
   Method What it does Example
   getElementById() Selects element by ID "document.getElementById(""title"")"
   getElementsByClassName() Selects elements by class "document.getElementsByClassName(""card"")"
   getElementsByTagName() Selects elements by tag "document.getElementsByTagName(""p"")"
   querySelector() Selects first matching element "document.querySelector("".card"")"
   querySelectorAll() Selects all matching elements "document.querySelectorAll("".card"")"

Remember:

- # = ID
- . = Class
- No prefix = HTML tag

```
document.querySelector("#title");  // ID
document.querySelector(".card");   // Class
document.querySelector("h1");      // Tag
```

<!-- =========================== -->

![alt text](image.png)

<!-- =========================== -->

![alt text](image-1.png)

<!-- =========================== -->

```
const card = document.createElement("div");

card.textContent = "Honda Civic";

document.body.appendChild(card);
```

<!-- =========================== -->

JS

```

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Interactive Car Card</title>

  <style>
    body {
      font-family: Arial, sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background-color: #f4f4f4;
    }

    .car-card {
      width: 280px;
      padding: 30px;
      background-color: white;
      border-radius: 15px;
      text-align: center;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
      cursor: pointer;
    }

    .car-card:hover {
      transform: scale(1.05);
    }

    .car-card h2 {
      margin-bottom: 10px;
    }
  </style>
</head>

<body>

  <div class="car-card" id="carCard">
    <h2>🚗 Honda Civic</h2>
    <p id="carDescription">
      Hover over me to discover something!
    </p>
  </div>

  <script>
    const carCard = document.querySelector("#carCard");
    const description = document.querySelector("#carDescription");

    // Mouse enters the card
    carCard.addEventListener("mouseenter", () => {
      carCard.style.backgroundColor = "black";
      carCard.style.color = "white";

      description.textContent = "🔥 This beauty is ready to drive!";
    });

    // Mouse leaves the card
    carCard.addEventListener("mouseleave", () => {
      carCard.style.backgroundColor = "white";
      carCard.style.color = "black";Í

      description.textContent = "Hover over me to discover something!";
    });
  </script>

</body>
</html>

```

<!-- =========================== -->

1. Bubbling (Bottom → Up)
   Most commonly used
   When you click a child element, the event travels upwards from the child to its parents.

Example:

```
<form onclick="alert('FORM')">
  <div onclick="alert('DIV')">
    <p onclick="alert('P')">Click me</p>
  </div>
</form>
```

If you click P, the order is:

1. P (child)

2. DIV (parent)

3. FORM (grandparent)

Remember: Child → Parent → Grandparent.

<!-- =========================== -->

2. Capturing (Top → Down)
   Capturing is the opposite of bubbling.

The event travels from the outermost parent down to the element you clicked.

To enable capturing, use the third argument of addEventListener():
element.addEventListener("click", handler, true);

Example:

```
<form onclick="alert('FORM')">
  <div onclick="alert('DIV')">
    <p onclick="alert('P')">Click me</p>
  </div>
</form>
```

and

```
form.addEventListener("click", () => {
  console.log("FORM");
}, true);

div.addEventListener("click", () => {
  console.log("DIV");
}, true);

p.addEventListener("click", () => {
  console.log("P");
}, true);
```

If you click P, the order is:

1. FORM
2. DIV
3. P
Remember: Parent → Child → Target.
<!-- =========================== -->

Property Meaning
event.target The actual element clicked
event.currentTarget The element whose event handler is currently running
this Usually the same as event.currentTarget in a normal function handler

<!-- =========================== -->

stopPropagation() Stops the event from travelling to parent elements
stopImmediatePropagation() Stops propagation AND other handlers on the same element

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->
