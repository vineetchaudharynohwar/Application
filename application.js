let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let input = document.getElementById("taskInput");

    if (input.value.trim() === "") {
        alert("Enter a task");
        return;
    }

    tasks.push({
        text: input.value,
        completed: false
    });

    input.value = "";
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function editTask(index) {
    let newTask = prompt("Edit Task", tasks[index].text);

    if (newTask !== null) {
        tasks[index].text = newTask;
        saveTasks();
        renderTasks();
    }
}

function filterTasks(type) {
    currentFilter = type;
    renderTasks();
}

function renderTasks() {

    let list = document.getElementById("taskList");
    let search = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    list.innerHTML = "";

    tasks.forEach((task, index) => {

        if (
            currentFilter === "completed" &&
            !task.completed
        ) return;

        if (
            currentFilter === "pending" &&
            task.completed
        ) return;

        if (
            !task.text.toLowerCase().includes(search)
        ) return;

        let li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.completed ? "completed" : ""}">
                ${task.text}
            </span>

            <div class="actions">
                <button onclick="toggleTask(${index})">
                    ✓
                </button>

                <button onclick="editTask(${index})">
                    ✏️
                </button>

                <button onclick="deleteTask(${index})">
                    🗑️
                </button>
            </div>
        `;

        list.appendChild(li);
    });
}

document
.getElementById("searchInput")
.addEventListener("keyup", renderTasks);

renderTasks();