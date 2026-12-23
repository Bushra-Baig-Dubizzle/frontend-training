
// Old assignment of Day 4:
// let moreCars = [
//   { name: "Honda City", type: "Petrol", image: "Civic-rs-red-front.webp" },
//   { name: "Toyota Corolla", type: "Petrol", image: "images.jpeg" },
//   { name: "Nora Mini", type: "Electric", image: "NORA-Micro-Electric-Car.webp" },
//   { name: "Toyota Prius", type: "Hybrid", image: "images.jpeg" },
//   { name: "Honda BRV", type: "Petrol", image: "images.jpeg" },
//   { name: "Honda Civic", type: "Petrol", image: "Civic-rs-red-front.webp" },
//   { name: "Nora Micro", type: "Electric", image: "NORA-Micro-Electric-Car.webp" },
//   { name: "Toyota Aqua", type: "Hybrid", image: "images.jpeg" },
//   { name: "Suzuki Alto", type: "Petrol", image: "images.jpeg" },
//   { name: "Suzuki Cultus", type: "Petrol", image: "images.jpeg" },
//   { name: "Toyota Yaris", type: "Petrol", image: "images.jpeg" },
//   { name: "Honda Vezel", type: "Hybrid", image: "images.jpeg" },
//   { name: "Kia Sportage", type: "Petrol", image: "images.jpeg" },
//   { name: "Hyundai Tucson", type: "Petrol", image: "images.jpeg" },
//   { name: "MG ZS EV", type: "Electric", image: "NORA-Micro-Electric-Car.webp" },
//   { name: "Toyota Camry", type: "Hybrid", image: "images.jpeg" },
//   { name: "Suzuki Swift", type: "Petrol", image: "images.jpeg" },
//   { name: "BYD Atto 3", type: "Electric", image: "NORA-Micro-Electric-Car.webp" },
//   { name: "Honda Accord", type: "Hybrid", image: "images.jpeg" },
//   { name: "Toyota Fortuner", type: "Petrol", image: "images.jpeg" }
// ];

// Day 5: filled from cars.json
let moreCars = [];

const carListings = document.querySelector(".car-listings");
const filterForm = document.querySelector("#filterForm");
const nameInput = document.querySelector("#name");
const typeInput = document.querySelector("#type");
const loadMore = document.querySelector("#load-more");
const resultsMessage = document.querySelector("#resultsMessage");

const filterCars = () => {
  // Old assignment of Day 4:
  // let name = nameInput.value;
  let name = nameInput.value.toLowerCase();
  let type = typeInput.value;

  let cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    // Old assignment of Day 4:
    // let carName = card.querySelector("h3").textContent;
    // let carType = card.querySelector("p").textContent;
    let carName = card.querySelector("h3").textContent.toLowerCase();
    let carType = card.querySelector("p").textContent.toLowerCase();

    // Old assignment of Day 4:
    // if (carName == name && carType == type) {
    if (carName.includes(name) && carType.includes(type)) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
};

nameInput.addEventListener("input", filterCars);
typeInput.addEventListener("change", filterCars);

filterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterCars();
});

const saveFavourites = () => {
  let favourites = [];
  let buttons = document.querySelectorAll(".favourite-btn");

  buttons.forEach((button) => {
    if (button.classList.contains("active")) {
      favourites.push(button.dataset.id);
    }
  });

  localStorage.setItem("favourites", JSON.stringify(favourites));
};

const loadFavourites = () => {
  let favourites = JSON.parse(localStorage.getItem("favourites") || "[]");
  let buttons = document.querySelectorAll(".favourite-btn");

  buttons.forEach((button) => {
    if (favourites.includes(button.dataset.id)) {
      button.classList.add("active");
      button.textContent = "Favourite";
    }
  });
};

carListings.addEventListener("click", (event) => {
  let button = event.target.closest(".favourite-btn");

  if (button) {
    button.classList.toggle("active");

    if (button.classList.contains("active")) {
      button.textContent = "Favourite";
    } else {
      button.textContent = "Favourite";
    }

    saveFavourites();
  }
});

let carsLoaded = 5;
let nextCar = 0;

const loadMoreCars = () => {
  let cars = moreCars.slice(nextCar, nextCar + 20);

  cars.forEach((car, index) => {
    let card = document.createElement("div");
    card.className = "card";

    let id = carsLoaded + index;

    card.innerHTML = `
      <img src="${car.image}" alt="${car.name}">
      <div class="card-content">
        <h3>${car.name}</h3>
        <p>Type: ${car.type}</p>
        <button type="button" class="favourite-btn" data-id="${id}">
          Favourite
        </button>
      </div>
    `;

    carListings.appendChild(card);
  });

  // Old assignment of Day 4:
  // nextCar = nextCar + 5;
  nextCar = nextCar + cars.length;
  carsLoaded = carsLoaded + cars.length;

  filterCars();
  loadFavourites();
};

const observer = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    if (nextCar < moreCars.length) {
      loadMoreCars();
    } else {
      observer.disconnect();
    }
  }
}, {
  rootMargin: "200px"
});

// Old assignment of Day 4:
// observer.observe(loadMore);

// Day 5: fetch cars witha loading and error states
const fetchCars = async () => {
  resultsMessage.textContent = "Loading cars...";

  try {
    const response = await fetch("cars.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    moreCars = await response.json();
    resultsMessage.textContent = "";
    observer.observe(loadMore); 
  } catch (error) {
    console.error(error);
    resultsMessage.textContent = "Could not load more cars.";
  }
};

fetchCars();

loadFavourites();
