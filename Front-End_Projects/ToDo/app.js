const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function () {

    let task = taskInput.value;

    if (task == "") {
        alert("Please enter a task");
        return;
    }

    // Create <li>
    let li = document.createElement("li");
    li.innerText = task;

    // Create Delete Button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    // Add Delete Button inside <li>
    li.appendChild(deleteBtn);

    // Add <li> to <ul>
    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";

    // Delete task
    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

});