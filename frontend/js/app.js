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

    console.log(newTask);
    

});