// ==============================
// 1. Select HTML Elements
// ==============================

const taskForm = document.querySelector("#taskForm");
const taskList = document.querySelector("#taskList");
const taskInput = document.getElementById("taskInput");

// Handle Form Submission
taskForm.addEventListener("submit", function (event) {

    event.preventDefault();
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        return;
    }

    const newTask = document.createElement("li");
    newTask.classList.add("task-item");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const taskLabel = document.createElement("label");
    taskLabel.textContent = taskText;

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-task-button");
    deleteButton.textContent = "Delete";

    newTask.appendChild(checkbox);
    newTask.appendChild(taskLabel);

    taskList.appendChild(newTask);

    taskInput.value = "";
    taskInput.focus();

    console.log(newTask);
    console.log(checkbox);

});