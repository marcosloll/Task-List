const taskInput = document.querySelector("#task");
const addTask = document.querySelector("#add-task");
const taskList = document.querySelector(".task-list");
const taskCounter = document.querySelector("#task-counter");
const clearCompletedBtn = document.querySelector("#clear-completed");
const taskFooter = document.querySelector("#task-footer");

addTask.addEventListener("click", () => {
  addNewTask(taskInput.value);
});

taskList.addEventListener("click", (event) => {
  if (event.target.classList.contains("delete-btn")) {
    const taskItem = event.target.parentElement;
    taskItem.remove();
    saveTask();
    return;
  }

  const taskItem = event.target.closest("li");
  if (taskItem && event.target.type !== "checkbox") {
    const checkbox = taskItem.querySelector('input[type="checkbox"]');
    const span = taskItem.querySelector("span");

    checkbox.checked = !checkbox.checked;
    span.classList.toggle("done", checkbox.checked);
    saveTask();
  }
});

function addNewTask(text, done = false) {
  if (text.trim() === "") return;

  const newTask = document.createElement("li");
  const taskCheckbox = document.createElement("input");
  const taskText = document.createElement("span");
  const deleteButton = document.createElement("button");

  taskText.textContent = text;
  taskCheckbox.type = "checkbox";
  taskCheckbox.checked = done;

  if (done) {
    taskText.classList.add("done");
  }

  deleteButton.textContent = "delete";
  deleteButton.classList.add("delete-btn");

  newTask.appendChild(taskCheckbox);
  newTask.appendChild(taskText);
  newTask.appendChild(deleteButton);

  taskList.appendChild(newTask);
  taskInput.value = "";

  saveTask();
}

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addNewTask(taskInput.value);
  } else if (event.key === "Escape") {
    taskInput.blur();
  }
});

taskList.addEventListener("change", (event) => {
  const span = event.target.nextElementSibling;

  if (event.target.checked) {
    span.classList.add("done");
  } else {
    span.classList.remove("done");
  }

  saveTask();
});

clearCompletedBtn.addEventListener("click", () => {
  const completedTasks = taskList.querySelectorAll("li");

  completedTasks.forEach((item) => {
    const checkbox = item.querySelector('input[type="checkbox"]');
    if (checkbox && checkbox.checked) {
      item.remove();
    }
  });

  saveTask();
});

function updateFooter() {
  const allItems = taskList.querySelectorAll("li");
  const completedItems = taskList.querySelectorAll('input[type="checkbox"]:checked');
  const remaining = allItems.length - completedItems.length;

  taskFooter.classList.toggle("hidden", allItems.length === 0);
  clearCompletedBtn.classList.toggle("hidden", completedItems.length === 0);

  taskCounter.textContent =
    remaining === 1 ? "1 task remaining" : `${remaining} tasks remaining`;
}

function saveTask() {
  const tasks = [];
  const listItems = taskList.querySelectorAll("li");

  listItems.forEach((item) => {
    const checkbox = item.querySelector('input[type="checkbox"]');
    const span = item.querySelector("span");

    if (checkbox && span) {
      tasks.push({
        text: span.textContent,
        done: checkbox.checked,
      });
    }
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
  updateFooter();
}

function loadTasks() {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

  savedTasks.forEach((task) => {
    addNewTask(task.text, task.done);
  });

  updateFooter();
}

loadTasks();
