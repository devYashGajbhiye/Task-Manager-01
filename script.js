const taskInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addTask");
const taskList = document.getElementById("todoList");
const totalTasks = document.getElementById("taskCount");
const completedTasks = document.getElementById("completedCount");
const filterButtons = document.querySelectorAll(".filter");

let tasks = [];
let currentFilter = "All Tasks"; // Default filter

// Load tasks when page opens
document.addEventListener("DOMContentLoaded", loadTasks);
addBtn.addEventListener("click", addTask);

// Allow pressing Enter to add a task
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

// Handle filter button clicks
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.textContent;
    renderTasks();
  });
});

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") {
    alert("Please enter a task!");
    return;
  }

  const task = {
    id: Date.now(),
    text,
    completed: false
  };

  tasks.push(task);
  taskInput.value = "";
  saveTasks();
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks;
  if (currentFilter === "Active") {
    filteredTasks = tasks.filter(t => !t.completed);
  } else if (currentFilter === "Completed") {
    filteredTasks = tasks.filter(t => t.completed);
  }

  filteredTasks.forEach(task => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const span = document.createElement("span");
    span.textContent = task.text;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete-btn";
    delBtn.addEventListener("click", () => deleteTask(task.id));

    li.append(checkbox, span, delBtn);
    taskList.appendChild(li);
  });

  updateSummary();
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  task.completed = !task.completed;
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

function updateSummary() {
  totalTasks.textContent = `${tasks.length} tasks`;
  const completedCount = tasks.filter(t => t.completed).length;
  completedTasks.textContent = `${completedCount} completed`;
}

// ---------------- Local Storage ----------------
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const storedTasks = localStorage.getItem("tasks");
  if (storedTasks) {
    tasks = JSON.parse(storedTasks);
  }
  renderTasks();
}
