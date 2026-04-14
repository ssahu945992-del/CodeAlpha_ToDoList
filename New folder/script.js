const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

// CREATE: Add new task
function addTask() {
    if (inputBox.value === '') {
        alert("Please enter a task!");
        return;
    }
    createTaskElement(inputBox.value);
    inputBox.value = "";
    saveData();
}

function createTaskElement(text) {
    let li = document.createElement("li");
    li.innerHTML = `<span class="task-text">${text}</span>`;
    
    let btnContainer = document.createElement("div");
    btnContainer.className = "btn-container";

    // UPDATE: Edit button
    let editBtn = document.createElement("span");
    editBtn.innerHTML = "\u270E"; // Pencil icon
    editBtn.onclick = (e) => editTask(li, e);

    // DELETE: Delete button
    let delBtn = document.createElement("span");
    delBtn.innerHTML = "\u00d7"; // X icon
    delBtn.onclick = (e) => { li.remove(); saveData(); };

    btnContainer.appendChild(editBtn);
    btnContainer.appendChild(delBtn);
    li.appendChild(btnContainer);
    listContainer.appendChild(li);
}

// UPDATE: Toggle completed or handle clicks
listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI" || e.target.className === "task-text") {
        const targetLi = e.target.closest("li");
        targetLi.classList.toggle("checked");
        saveData();
    }
}, false);

// UPDATE: Logic to edit existing task
function editTask(li, event) {
    event.stopPropagation();
    let currentText = li.querySelector(".task-text").innerText;
    let newText = prompt("Edit your task:", currentText);
    if (newText !== null && newText.trim() !== "") {
        li.querySelector(".task-text").innerText = newText;
        saveData();
    }
}

// LOCAL STORAGE: Save & Load
function saveData() {
    localStorage.setItem("todoData", listContainer.innerHTML);
}

function showTask() {
    const saved = localStorage.getItem("todoData");
    if (saved) {
        listContainer.innerHTML = saved;
        // Re-attach delete/edit listeners to loaded elements
        document.querySelectorAll('.btn-container span').forEach(span => {
            if(span.innerHTML === "\u00d7") span.onclick = (e) => { span.closest('li').remove(); saveData(); };
            else span.onclick = (e) => editTask(span.closest('li'), e);
        });
    }
}
showTask();