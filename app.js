// app.js: what the page DOES.
// It takes the list of places from data.js and turns each one into a card.

// ---------- 1. Find the parts of the page we need ----------
// Each one is looked up by its id="..." in index.html.
const cardList = document.getElementById("card-list");
const categoryFilter = document.getElementById("category-filter");
const neighborhoodFilter = document.getElementById("neighborhood-filter");
const placeSearch = document.getElementById("place-search");
const resultCount = document.getElementById("result-count");

// ---------- 2. Build one card ----------
// Takes ONE place and returns the HTML for its card.
function createCard(place) {
  return `
    <article class="card">
      <span class="tag">${place.category}</span>
      <h2>${place.name}</h2>
      <p class="neighborhood">📍 ${place.neighborhood}</p>
      <p>${place.description}</p>
      <p class="cost">${place.cost}</p>
    </article>
  `;
}

// ---------- 3. Show a list of places on the page ----------
function renderCards(placesToShow) {
  // Clear out whatever cards were there before
  cardList.innerHTML = "";

  if (placesToShow.length === 0) {
    cardList.innerHTML = `<p class="empty-message">No places found.</p>`;
  }

  for (const place of placesToShow) {
    cardList.innerHTML += createCard(place);
  }

  resultCount.textContent = `Showing ${placesToShow.length} places`;
}

// ---------- 4. Fill the dropdown with categories ----------
// Looks through every place and adds each category to the menu once.
function buildCategoryOptions(allPlaces) {
  const categories = [];

  for (const place of allPlaces) {
    if (!categories.includes(place.category)) {
      categories.push(place.category);
    }
  }

  for (const category of categories) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  }
}

// Add each neighborhood once, in alphabetical order.
function buildNeighborhoodOptions(allPlaces) {
  const neighborhoods = [];
  for (const place of allPlaces) {
    if (!neighborhoods.includes(place.neighborhood)) {
      neighborhoods.push(place.neighborhood);
    }
  }

  for (const neighborhood of neighborhoods.sort()) {
    const option = document.createElement("option");
    option.value = neighborhood;
    option.textContent = neighborhood;
    neighborhoodFilter.appendChild(option);
  }
}

// ---------- 5. Filter the cards by name, category, and neighborhood ----------
function filterPlaces() {
  const chosen = categoryFilter.value || "All";
  const neighborhood = neighborhoodFilter.value;
  const search = placeSearch.value.trim().toLowerCase();

  const matches = places.filter(function (place) {
    const matchesCategory = chosen === "All" || place.category === chosen;
    const matchesNeighborhood = neighborhood === "All" || place.neighborhood === neighborhood;
    return matchesCategory && matchesNeighborhood && place.name.toLowerCase().includes(search);
  });
  renderCards(matches);
}

placeSearch.addEventListener("input", filterPlaces);
categoryFilter.addEventListener("change", filterPlaces);
neighborhoodFilter.addEventListener("change", filterPlaces);

// Pick one place from the full list.
document.getElementById("surprise").addEventListener("click", function () {
  const index = Math.floor(Math.random() * places.length);
  placeSearch.value = "";
  neighborhoodFilter.value = "All";
  categoryFilter.selectedIndex = -1; // Let the user choose All again.
  renderCards([places[index]]);
  resultCount.textContent = "Showing 1 place";
});

// ---------- 6. Start the app! ----------
buildCategoryOptions(places);
buildNeighborhoodOptions(places);
renderCards(places);
