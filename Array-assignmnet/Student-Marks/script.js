let marks = [];

const markInput = document.getElementById("markInput");
const addMarkBtn = document.getElementById("addMarkBtn");
const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");
const resultBox = document.getElementById("resultBox");

function addMark() {
  const value = parseFloat(markInput.value);
  if (isNaN(value)) {
    resultBox.innerHTML = "<p>Please enter a valid number.</p>";
    return;
  }

  marks.push(value);
  markInput.value = "";
  markInput.focus();
  resultBox.innerHTML = `<p>Marks added: ${marks.join(", ")}</p>`;
}

function calculateMarks() {
  if (marks.length === 0) {
    resultBox.innerHTML = "<p>No marks added yet.</p>";
    return;
  }

  const total = marks.reduce((sum, mark) => sum + mark, 0);
  const average = (total / marks.length).toFixed(2);
  const highest = Math.max(...marks);
  const lowest = Math.min(...marks);

  resultBox.innerHTML = `
    <p>Total Marks: ${total}</p>
    <p>Average Marks: ${average}</p>
    <p>Highest Mark: ${highest}</p>
    <p>Lowest Mark: ${lowest}</p>
  `;
}

function resetCalculator() {
  marks = [];
  markInput.value = "";
  resultBox.innerHTML = "<p>Enter marks and click Calculate to see the results.</p>";
  markInput.focus();
}

addMarkBtn.addEventListener("click", addMark);
calculateBtn.addEventListener("click", calculateMarks);
resetBtn.addEventListener("click", resetCalculator);

markInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addMark();
  }
});