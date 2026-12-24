const taskInput = document.querySelector("#taskInput");
const addTaskBtn = document.querySelector("#addTaskBtn");
const listWrapper = document.querySelector("#listWrapper");
const taskCount = document.querySelector("#taskCount");

listWrapper.innerHTML = `<ul id="taskList"></ul>`;

const taskList = document.querySelector("#taskList");

addTaskBtn.addEventListener("click", () => {
  const value = taskInput.value.trim();
  if (!value) return;

  const li = document.createElement("li");
  li.textContent = value;
  taskList.appendChild(li);

  const allTasks = document.querySelectorAll("#taskList li");
  taskCount.textContent = `Total tasks: ${allTasks.length}`;

  taskInput.value = "";
  taskInput.focus();
});