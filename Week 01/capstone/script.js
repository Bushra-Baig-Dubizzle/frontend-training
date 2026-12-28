const carListings = document.querySelector("#carListings");
const filterForm = document.querySelector("#filterForm");
const makeInput = document.querySelector("#make");
const sortInput = document.querySelector("#sort");
const resultsMessage = document.querySelector("#resultsMessage");

let cars = []; 
let favourites = JSON.parse(localStorage.getItem("carFavourites") || "[]");

const debounce = (callback, ms) => {
  let timer;

  return () => {
    clearTimeout(timer);
    timer = setTimeout(callback, ms);
  };
};

const createCard = (car) => {
  const isFavourite = favourites.includes(car.id);

  return `
    <div class="card">
      <img src="${car.image}" alt="${car.name}" />
      <div class="card-content">
        <h2>${car.name}</h2>
        <p>Make: ${car.make}</p>
        <p>Type: ${car.type}</p>
        <p>Price: PKR ${car.price.toLocaleString()}</p>
        <button
          type="button"
          class="favourite-btn ${isFavourite ? "active" : ""}"
          aria-pressed="${isFavourite}"
          data-id="${car.id}"
        >
          Favourite
        </button>
      </div>
    </div>
  `;
};

const showCars = () => {
  const make = makeInput.value.trim().toLowerCase();

  const results = cars
    .filter((car) => car.make.toLowerCase().includes(make))
    .sort((a, b) => {
      if (sortInput.value === "low") return a.price - b.price;
      if (sortInput.value === "high") return b.price - a.price;
      return 0;
    });

  carListings.innerHTML = results.map(createCard).join("");
  resultsMessage.textContent = `${results.length} cars found`;
};

const fetchCars = async () => {
  resultsMessage.textContent = "Loading cars...";

  try {
    const response = await fetch("cars.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    cars = await response.json();
    showCars();
  } catch (error) {
    console.error(error);
    resultsMessage.textContent = "Could not load cars.";
  }
};

makeInput.addEventListener("input", debounce(showCars, 300));
sortInput.addEventListener("change", showCars);
filterForm.addEventListener("submit", (event) => event.preventDefault());

carListings.addEventListener("click", (event) => {
  const button = event.target.closest(".favourite-btn");
  if (!button) return;

  const id = Number(button.dataset.id);
  const isFavourite = !favourites.includes(id);

  favourites = isFavourite
    ? [...favourites, id]
    : favourites.filter((favourite) => favourite !== id);
  localStorage.setItem("carFavourites", JSON.stringify(favourites));

  button.classList.toggle("active", isFavourite);
  button.setAttribute("aria-pressed", isFavourite);
});

fetchCars();
