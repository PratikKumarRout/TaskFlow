// ==============================
// 1. Select HTML Elements
// ==============================

const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");

// Handle Form Submission
taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    console.log("Form submitted!");

});