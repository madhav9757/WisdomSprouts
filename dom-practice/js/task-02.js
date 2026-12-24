const paragraphs = document.getElementsByClassName("info");
const btn = document.getElementById("highlightBtn");

btn.addEventListener("click", () => {
  for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].style.color = "blue";
    paragraphs[i].style.backgroundColor = "lightyellow";
    paragraphs[i].style.padding = "6px 10px";
    paragraphs[i].style.borderRadius = "4px";
    paragraphs[i].textContent = paragraphs[i].textContent;
  }
});