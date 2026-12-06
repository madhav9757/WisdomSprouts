let numbers = [];
let evenNumbers = [];
let oddNumbers = [];

const numberInput = document.getElementById("numberInput");
const addBtn = document.getElementById("addBtn");
const showEvenBtn = document.getElementById("showEvenBtn");
const showOddBtn = document.getElementById("showOddBtn");
const clearBtn = document.getElementById("clearBtn");
const errorMsg = document.getElementById("errorMsg");

const originalDisplay = document.getElementById("originalDisplay");
const evenDisplay = document.getElementById("evenDisplay");
const oddDisplay = document.getElementById("oddDisplay");

function renderBadges(container, arr) {
  container.innerHTML = "";
  arr.forEach((num) => {
    const span = document.createElement("span");
    span.className = "badge";
    span.textContent = num;
    container.appendChild(span);
  });
}

function addNumber() {
  const rawValue = numberInput.value.trim();
  const parsed = Number(rawValue);

  if (rawValue === "" || !Number.isInteger(parsed)) {
    errorMsg.textContent = "Please enter a valid whole number.";
    return;
  }

  errorMsg.textContent = "";
  numbers.push(parsed);
  numberInput.value = "";
  numberInput.focus();
  renderBadges(originalDisplay, numbers);
}

function showEven() {
  evenNumbers = numbers.filter((num) => num % 2 === 0);
  renderBadges(evenDisplay, evenNumbers);
}

function showOdd() {
  oddNumbers = numbers.filter((num) => num % 2 !== 0);
  renderBadges(oddDisplay, oddNumbers);
}

function clearAll() {
  numbers = [];
  evenNumbers = [];
  oddNumbers = [];
  numberInput.value = "";
  errorMsg.textContent = "";
  originalDisplay.innerHTML = "";
  evenDisplay.innerHTML = "";
  oddDisplay.innerHTML = "";
  numberInput.focus();
}

addBtn.addEventListener("click", addNumber);
showEvenBtn.addEventListener("click", showEven);
showOddBtn.addEventListener("click", showOdd);
clearBtn.addEventListener("click", clearAll);

numberInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addNumber();
  }
});