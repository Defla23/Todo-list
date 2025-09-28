const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

// NEW: elements to display counts (add matching spans in your HTML)
const doneCount = document.getElementById("done-count");
const totalCount = document.getElementById("total-count");

function addTask() {
  if (inputBox.value.trim() === '') {
    alert("You must write something!");
  } else {
    const li = document.createElement("li");
    li.textContent = inputBox.value;
    listContainer.appendChild(li);

    const span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);
  }
  inputBox.value = "";
  saveData();
  updateCounts();   // <-- update counts whenever a task is added
}

listContainer.addEventListener("click", function (e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
    saveData();
    updateCounts(); // <-- update counts when a task is checked/unchecked
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    saveData();
    updateCounts(); // <-- update counts when a task is removed
  }
}, false);

function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
  listContainer.innerHTML = localStorage.getItem("data") || "";
  updateCounts();  // <-- run after restoring saved tasks
}

// NEW: count total tasks and completed tasks
function updateCounts() {
  const total = listContainer.querySelectorAll("li").length;
  const done  = listContainer.querySelectorAll("li.checked").length;

  totalCount.textContent = total;
  doneCount.textContent  = done;
}

// Initial load
showTask();
const filterButtons = document.querySelectorAll(".filter-btn");
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    // highlight the selected button
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    const tasks = listContainer.querySelectorAll("li");
    tasks.forEach(task => {
      const done = task.classList.contains("checked");
      if (filter === "all") task.style.display = "flex";
      else if (filter === "active") task.style.display = done ? "none" : "flex";
      else if (filter === "completed") task.style.display = done ? "flex" : "none";
    });
  });
});
const themeBtn = document.getElementById('theme-btn');
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');

  // Update button text/icon
  if (document.body.classList.contains('dark')) {
    themeBtn.textContent = '☀️ Light';
    localStorage.setItem('theme', 'dark');
  } else {
    themeBtn.textContent = '🌙 Dark';
    localStorage.setItem('theme', 'light');
  }
});

// Load theme from localStorage
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  themeBtn.textContent = '☀️ Light';
}


