const btn = document.querySelector("#showMsgBtn");

btn.addEventListener("click", () => {
  const firstMessage = document.querySelector(".message");
  firstMessage.textContent = "This is the first message";
});