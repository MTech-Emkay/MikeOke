import { cars } from "../data/cars-data.js";

function displayCars(carsToDisplay) {
  let carsHtml = "";

  carsToDisplay.forEach((car) => {
    carsHtml += `
    <div data-aos="fade-up" class="car-div">
        <a href="car-details.html?id=${car.id}">
            <img
            src=${car.image.image1}
            alt=${car.name}
            loading="lazy"
            />
        </a>

        <div class="car-details">
            <h3>${car.name}</h3>

            <p><span>Price:</span> ${car.price}</p>

            <p><span>Condition :</span> ${car.condition}</p>

            <p><span>Year :</span> ${car.year}</p>
        </div>

        <div class="more-link">
            <a class="primary-link" href="car-details.html?id=${car.id}">See more</a>
        </div>
    </div>
    `;
  });

  document.querySelector(".car-cards").innerHTML = carsHtml;
}

displayCars(cars);

document.querySelector(".search-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const searchInput = document
    .querySelector(".search-input")
    .value.trim()
    .toLowerCase();

  if (searchInput === "") {
    document.querySelector(".search-error").classList.add("show-search-error");

    removeBackground();

    setTimeout(() => {
      document
        .querySelector(".search-error")
        .classList.remove("show-search-error");

      addBackground(allCars);
    }, 3000);
  }

  const filteredCars = cars.filter((car) =>
    car.keywords.some((keyword) => keyword.toLowerCase().includes(searchInput)),
  );

  displayCars(filteredCars);

  if (filteredCars.length === 0) {
    document.querySelector(".car-cards").innerHTML = "No result found";
  }
});

const allCars = document.querySelector(".all-cars-btn");

const nigeriaCar = document.querySelector(".nigerian-cars-btn");

const foreignCar = document.querySelector(".foreign-cars-btn");

allCars.addEventListener("click", () => {
  displayCars(cars);

  addBackground(allCars);
});

nigeriaCar.addEventListener("click", () => {
  const nigeriaCars = cars.filter((car) => car.condition === "Nigeria-used");

  displayCars(nigeriaCars);

  addBackground(nigeriaCar);
});

foreignCar.addEventListener("click", () => {
  const foreignCars = cars.filter((car) => car.condition === "Foreign-used");

  displayCars(foreignCars);

  addBackground(foreignCar);
});

function removeBackground() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("show-background");
  });
}

function addBackground(selected) {
  removeBackground();

  selected.classList.add("show-background");
}
