let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        let span = document.createElement("span");
        span.innerText = task.text;

        if (task.completed) {
            span.style.textDecoration = "line-through";
            span.style.color = "green";
        }

        let completeBtn = document.createElement("button");
        completeBtn.innerText = "Complete";

        completeBtn.onclick = function() {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";

        deleteBtn.onclick = function() {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        };

        li.appendChild(span);
        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);

        list.appendChild(li);
    });
    let completed = tasks.filter(task => task.completed).length;

document.getElementById("totalTasks").innerText = tasks.length;

document.getElementById("completedTasks").innerText = completed;

document.getElementById("pendingTasks").innerText =
    tasks.length - completed;
}

function addTask() {
    let input = document.getElementById("taskInput");
    let value = input.value.trim();

    if (value === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text: value,
        completed: false
    });

    saveTasks();
    displayTasks();

    input.value = "";
}

displayTasks();