const btn = document.getElementById("updateCardsBtn");

btn.addEventListener("click", () => {
  const cards = document.querySelectorAll(".card");
  cards.forEach((card) => {
    card.textContent = "JavaScript DOM Card";
  });
});