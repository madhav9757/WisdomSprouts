const countBtn = document.getElementById("countBtn");
const colorBtn = document.getElementById("colorBtn");
const result = document.getElementById("result");
const boxes = document.getElementsByClassName("box");

countBtn.addEventListener("click", () => {
  result.textContent = `Total boxes: ${boxes.length}`;
});

colorBtn.addEventListener("click", () => {
  for (let i = 0; i < boxes.length; i++) {
    boxes[i].style.backgroundColor = "#1e3a8a";
    boxes[i].style.borderColor = "#60a5fa";
  }
});