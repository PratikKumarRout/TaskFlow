
/* ========================================
   1. TASK DATA
======================================== */

// Temporary sample data.
// Later, FastAPI will fetch this from Firestore.

let tasks = [
    {
        id: 1,
        title: "Review Python fundamentals",
        completed: true
    },
    {
        id: 2,
        title: "Set up FastAPI project",
        completed: true
    },
    {
        id: 3,
        title: "Connect Firebase Firestore",
        completed: false
    },
    {
        id: 4,
        title: "Build task management APIs",
        completed: false
    }
];


/* ========================================
   2. DOM ELEMENTS
======================================== */

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const taskCount = document.getElementById("taskCount");
const emptyState = document.getElementById("emptyState");

const progressRing = document.getElementById("progressRing");
const progressPercentage = document.getElementById("progressPercentage");
const progressSummary = document.getElementById("progressSummary");


/* ========================================
   3. PROGRESS CALCULATION
======================================== */

function updateProgress() {

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        task => task.completed
    ).length;

    const percentage = totalTasks === 0
        ? 0
        : Math.round((completedTasks / totalTasks) * 100);

    // Convert percentage into degrees for CSS conic-gradient.
    const progressDegrees = percentage * 3.6;

    progressRing.style.setProperty(
        "--progress",
        `${progressDegrees}deg`
    );

    progressRing.setAttribute(
        "aria-valuenow",
        percentage
    );

    progressPercentage.textContent = `${percentage}%`;

    progressSummary.textContent =
        `${completedTasks} of ${totalTasks} tasks completed`;

    taskCount.textContent =
        `${totalTasks} ${totalTasks === 1 ? "task" : "tasks"}`;
}


/* ========================================
   4. RENDER TASK LIST
======================================== */

function renderTasks() {

    // Clear the previous task elements.
    taskList.replaceChildren();

    // Display empty state when there are no tasks.
    emptyState.hidden = tasks.length !== 0;

    tasks.forEach(task => {

        const listItem = document.createElement("li");
        listItem.className = "task-item";

        if (task.completed) {
            listItem.classList.add("completed");
        }


        // Task checkbox
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute(
            "aria-label",
            `Mark ${task.title} as ${task.completed ? "pending" : "completed"}`
        );

        checkbox.addEventListener("change", () => {
            toggleTask(task.id);
        });


        // Task title
        const title = document.createElement("span");

        title.className = "task-title";
        title.textContent = task.title;


        // Delete button
        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.className = "delete-task-button";
        deleteButton.textContent = "×";
        deleteButton.setAttribute(
            "aria-label",
            `Delete ${task.title}`
        );

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });


        // Add elements to the task item.
        listItem.append(
            checkbox,
            title,
            deleteButton
        );

        taskList.appendChild(listItem);

    });

    updateProgress();
}


/* ========================================
   5. ADD TASK
======================================== */

function addTask(title) {

    const newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(newTask);

    renderTasks();
}


/* ========================================
   6. TOGGLE TASK STATUS
======================================== */

function toggleTask(taskId) {

    tasks = tasks.map(task => {

        if (task.id === taskId) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;

    });

    renderTasks();
}


/* ========================================
   7. DELETE TASK
======================================== */

function deleteTask(taskId) {

    tasks = tasks.filter(
        task => task.id !== taskId
    );

    renderTasks();
}


/* ========================================
   8. FORM SUBMISSION
======================================== */

taskForm.addEventListener("submit", event => {

    event.preventDefault();

    const title = taskInput.value.trim();

    if (!title) {
        return;
    }

    addTask(title);

    taskForm.reset();

    taskInput.focus();

});


/* ========================================
   9. INITIAL RENDER
======================================== */

renderTasks();
