// ==============================
// 1. Select HTML Elements
// ==============================

const taskForm = document.querySelector("#taskForm");
const taskList = document.querySelector("#taskList");
const taskInput = document.getElementById("taskInput");
const progressPercentage = document.querySelector(".progress-percentage");
const progressInfo = document.querySelector(".progress-info p");

function updateProgress() {
    const totalTasks = taskList.querySelectorAll(".task-item").length;

    const completeTask = taskList.querySelectorAll('.task-item input[type="checkbox"]:checked').length;

    const percentage = totalTasks === 0 ? 0 : Math.round((completeTask / totalTasks) * 100);

    progressPercentage.textContent = `${percentage}%`;

    const progressRing = document.querySelector(".progress-ring");

    progressRing.style.setProperty(
        "--progress", `${percentage * 3.6}deg`
    );
    
    progressInfo.textContent = `${completeTask} of ${totalTasks} tasks completed`;
}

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
    checkbox.id = `task-${Date.now()}`;

    const taskLabel = document.createElement("label");
    taskLabel.textContent = taskText;
    taskLabel.htmlFor = checkbox.id;

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.classList.add("edit-task-button");
    editButton.textContent = "Edit";

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-task-button");
    deleteButton.textContent = "Delete";

    newTask.appendChild(checkbox);
    newTask.appendChild(taskLabel);
    newTask.appendChild(editButton);
    newTask.appendChild(deleteButton);

    taskList.appendChild(newTask);

    taskInput.value = "";
    taskInput.focus();

    console.log(newTask);
    console.log(checkbox);

});

// Handle task deletion
taskList.addEventListener("click", function (event) {

    if (event.target.classList.contains("delete-task-button")) {

        const taskItem = event.target.closest(".task-item");

        taskItem.remove();
        updateProgress();

    }

    //handle task editing
    if (event.target.classList.contains("edit-task-button")) {

        const taskItem = event.target.closest(".task-item");
        const taskLabel = taskItem.querySelector("label");

        const updatedText = prompt("Edit your task:", taskLabel.textContent);

        if (updatedText !== null && updatedText.trim() !== "") {
            taskLabel.textContent = updatedText.trim();
        }

    }

});

taskList.addEventListener("change", function (event) {
    if (event.target.matches('input[type="checkbox"]')) {
        updateProgress();
    }
});