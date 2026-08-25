const API_URL = "http://127.0.0.1:8000";


async function loadTasks() {
    try {
        const response = await fetch(`${API_URL}/tasks`);

        const tasks = await response.json();

        const taskList = document.getElementById("taskList");
        const taskCounter = document.getElementById("taskCounter");

        taskList.innerHTML = "";

        const completedTasks = tasks.filter(task => task.completed).length;

        if (taskCounter) {
            taskCounter.textContent =
                `${tasks.length} task${tasks.length !== 1 ? "s" : ""} | ${completedTasks} completed`;
        }

        tasks.forEach(task => {
            const taskElement = document.createElement("div");

            taskElement.className = "task";

            taskElement.innerHTML = `
                <div class="task-left">
                    <input
                        type="checkbox"
                        ${task.completed ? "checked" : ""}
                        onchange="toggleTask(${task.id})"
                    >

                    <span class="${task.completed ? "completed" : ""}">
                        ${task.title}
                    </span>
                </div>

                <button
                    class="delete-btn"
                    onclick="deleteTask(${task.id})"
                >
                    Delete
                </button>
            `;

            taskList.appendChild(taskElement);
        });

    } catch (error) {
        console.error("Error loading tasks:", error);
    }
}


async function addTask() {
    const taskInput = document.getElementById("taskInput");

    const title = taskInput.value.trim();

    if (title === "") {
        alert("Please enter a task");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/tasks`, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title: title
            })
        });

        if (!response.ok) {
            throw new Error("Failed to add task");
        }

        taskInput.value = "";

        await loadTasks();

    } catch (error) {
        console.error("Error adding task:", error);
        alert("Task could not be added. Check that the backend is running.");
    }
}


async function toggleTask(taskId) {
    try {
        await fetch(`${API_URL}/tasks/${taskId}`, {
            method: "PUT"
        });

        await loadTasks();

    } catch (error) {
        console.error("Error updating task:", error);
    }
}


async function deleteTask(taskId) {
    try {
        await fetch(`${API_URL}/tasks/${taskId}`, {
            method: "DELETE"
        });

        await loadTasks();

    } catch (error) {
        console.error("Error deleting task:", error);
    }
}


document.addEventListener("DOMContentLoaded", function () {

    const taskInput = document.getElementById("taskInput");

    taskInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            addTask();
        }

    });

    loadTasks();

});