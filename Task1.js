const tasks = [];

const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");
const clearAllButton = document.getElementById("clearAllButton");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const formMessage = document.getElementById("formMessage");

function renderTasks() {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        const emptyItem = document.createElement("li");
        emptyItem.className = "empty-state";
        emptyItem.textContent = "No tasks yet. Add your first task above.";
        taskList.appendChild(emptyItem);
    } else {
        tasks.forEach(function (task, index) {
            const listItem = document.createElement("li");
            listItem.className = "task-item";

            const taskText = document.createElement("span");
            taskText.className = "task-text";
            taskText.textContent = task;

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "delete-button";
            deleteButton.textContent = "Delete";
            deleteButton.setAttribute("aria-label", "Delete task: " + task);
            deleteButton.addEventListener("click", function () {
                deleteTask(index);
            });

            listItem.appendChild(taskText);
            listItem.appendChild(deleteButton);
            taskList.appendChild(listItem);
        });
    }

    taskCount.textContent = tasks.length + (tasks.length === 1 ? " task" : " tasks");
    clearAllButton.disabled = tasks.length === 0;
}

function addTask() {
    const newTask = taskInput.value.trim();

    if (newTask === "") {
        formMessage.textContent = "Please enter a task before adding it.";
        taskInput.focus();
        return;
    }

    tasks.push(newTask);
    taskInput.value = "";
    formMessage.textContent = "";
    renderTasks();
    taskInput.focus();
}

function deleteTask(index) {
    if (index < 0 || index >= tasks.length) {
        return;
    }

    tasks.splice(index, 1);
    renderTasks();
}

function clearAllTasks() {
    tasks.length = 0;
    formMessage.textContent = "";
    renderTasks();
}

addTaskButton.addEventListener("click", addTask);
clearAllButton.addEventListener("click", clearAllTasks);

taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

taskInput.addEventListener("input", function () {
    if (taskInput.value.trim() !== "") {
        formMessage.textContent = "";
    }
});

renderTasks();
