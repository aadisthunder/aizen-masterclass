const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const clearBtn = document.querySelector("#clear-btn");
const emptyState = document.querySelector("#empty-state");

let tasks = getStoredTasks();

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item ${task.completed ? "completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const text = document.createElement("p");
    text.textContent = task.title;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Delete";
    removeButton.addEventListener("click", () => removeTask(task.id));

    item.append(checkbox, text, removeButton);
    taskList.append(item);
  });

  taskCount.textContent = `${tasks.length} task${tasks.length === 1 ? "" : "s"}`;
  emptyState.hidden = tasks.length > 0;
  saveTasks(tasks); // Keep local storage in sync with the UI state.
}

function addTask(title) {
  tasks.unshift({
    id: crypto.randomUUID(),
    title,
    completed: false,
  });

  renderTasks();
}

function toggleTask(taskId) {
  tasks = tasks.map((task) =>
    task.id === taskId ? { ...task, completed: !task.completed } : task
  );
  renderTasks();
}

function removeTask(taskId) {
  tasks = tasks.filter((task) => task.id !== taskId);
  renderTasks();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const value = taskInput.value.trim();
  if (!value) return;

  addTask(value);
  taskInput.value = "";
});

clearBtn.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  renderTasks();
});

renderTasks();
