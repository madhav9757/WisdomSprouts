let names = [];

const nameInput = document.getElementById("nameInput");
const addNameBtn = document.getElementById("addNameBtn");
const sortBtn = document.getElementById("sortBtn");
const resetBtn = document.getElementById("resetBtn");
const nameList = document.getElementById("nameList");

function renderNames() {
  nameList.innerHTML = "";

  if (names.length === 0) {
    nameList.innerHTML = '<li class="empty-msg">No names added yet.</li>';
    return;
  }

  names.forEach((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    nameList.appendChild(li);
  });
}

function addName() {
  const name = nameInput.value.trim();
  if (name === "") return;

  names.push(name);
  nameInput.value = "";
  nameInput.focus();
  renderNames();
}

function sortNames() {
  names.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
  renderNames();
}

function resetNames() {
  names = [];
  nameInput.value = "";
  nameInput.focus();
  renderNames();
}

addNameBtn.addEventListener("click", addName);
sortBtn.addEventListener("click", sortNames);
resetBtn.addEventListener("click", resetNames);

nameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addName();
  }
});

renderNames();