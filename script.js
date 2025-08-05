document.addEventListener("DOMContentLoaded", function () {
  const addBtn = document.getElementById("addBtn");
  const taskInput = document.getElementById("taskInput");
  const taskList = document.getElementById("taskList");

  addBtn.addEventListener("click", function () {
    const taskText = taskInput.value.trim();
    if (taskText !== "") {
      const li = document.createElement("li");

      li.innerHTML = `
        <span class="task-text">${taskText}</span>
        <button class="deleteBtn">Delete</button>
      `;

      li.addEventListener("click", function (e) {
        if (e.target.classList.contains("deleteBtn")) {
          li.remove();
        } else {
          li.classList.toggle("completed");
        }
      });

      taskList.appendChild(li);
      taskInput.value = "";
    }
  });

  // Allow pressing Enter to add task
  taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      addBtn.click();
    }
  });
});

