const listItems = document.getElementsByTagName("li");
const btn = document.getElementById("updateBtn");

btn.addEventListener("click", () => {
  for (let i = 0; i < listItems.length; i++) {
    listItems[i].textContent = "Language Updated";
  }
});