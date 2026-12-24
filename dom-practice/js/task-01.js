const heading = document.getElementById("mainHeading");
const btn = document.getElementById("changeBtn");

btn.addEventListener("click", () => {
  heading.textContent = "Welcome to JavaScript DOM";
});