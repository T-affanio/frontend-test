let plants = [];

const sunSelect = document.getElementById("sun-select");
const waterSelect = document.getElementById("water-select");
const petsSelect = document.getElementById("pets-select");

const container = document.querySelector(".plants-container");
const noResults = document.querySelector(".no-results");
const resultsHeader = document.querySelector(".results-header");

fetch("./plants.json")
  .then((res) => res.json())
  .then((data) => {
    plants = data;
  });

const FilterPlants = () => {
  let result = [...plants];

  if (sunSelect.value) {
    result = result.filter((p) => p.sun === sunSelect.value);
  }

  if (waterSelect.value) {
    result = result.filter((p) => p.water === waterSelect.value);
  }

  if (petsSelect.value === "true") {
    result = result.filter((p) => p.toxicity === false);
  }

  RenderPlants(result);
};

sunSelect.addEventListener("change", FilterPlants);
waterSelect.addEventListener("change", FilterPlants);
petsSelect.addEventListener("change", FilterPlants);

const RenderPlants = (list) => {
  container.innerHTML = "";

  if (list.length === 0) {
    noResults.classList.remove("hidden");
    resultsHeader.classList.add("hidden");
    return;
  }

  noResults.classList.add("hidden");
  resultsHeader.classList.remove("hidden");

  list.forEach((plant) => {
    const card = document.createElement("div");
    card.classList.add("plant-card");

    card.innerHTML = `
      <img src="./${plant.url}" alt="${plant.name}">
      <h3>${plant.name}</h3>
      <p>$${plant.price}</p>
    `;

    container.appendChild(card);
  });
};
