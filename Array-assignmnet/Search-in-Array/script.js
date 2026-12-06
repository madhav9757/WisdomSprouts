const items = ["Audi", "BMW", "Mercedes", "Honda", "Toyota", "Ford"];

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const arrayDisplay = document.getElementById("arrayDisplay");
const searchResult = document.getElementById("searchResult");

function renderArray(matchedIndex = -1) {
  arrayDisplay.innerHTML = "";

  items.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "array-item";
    div.textContent = item;

    if (index === matchedIndex) {
      div.classList.add("highlight");
    }

    arrayDisplay.appendChild(div);
  });
}

function searchArray() {
  const query = searchInput.value.trim().toLowerCase();

  if (query === "") {
    renderArray();
    searchResult.textContent = "Please enter a value to search.";
    searchResult.classList.add("not-found");
    return;
  }

  const foundIndex = items.findIndex((item) => item.toLowerCase() === query);

  if (foundIndex !== -1) {
    renderArray(foundIndex);
    searchResult.textContent = items[foundIndex];
    searchResult.classList.remove("not-found");
  } else {
    renderArray();
    searchResult.textContent = "No matches found";
    searchResult.classList.add("not-found");
  }
}

searchBtn.addEventListener("click", searchArray);

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchArray();
  }
});

// Display the predefined array on page load
renderArray();