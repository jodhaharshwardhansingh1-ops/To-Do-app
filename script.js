let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all"){

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        if(filter==="active" && task.completed) return;
        if(filter==="completed" && !task.completed) return;

        const li = document.createElement("li");

        li.innerHTML = `
        <span class="${task.completed ? "completed" : ""}">
            ${task.text}
        </span>

        <button onclick="toggleTask(${index})">
            Complete
        </button>

        <button onclick="editTask(${index})">
            Edit
        </button>

        <button onclick="deleteTask(${index})">
            Delete
        </button>
        `;

        taskList.appendChild(li);

    });

}

addBtn.addEventListener("click",()=>{

    const text = taskInput.value.trim();

    if(text==="") return;

    tasks.push({
        text:text,
        completed:false
    });

    saveTasks();

    renderTasks();

    taskInput.value="";

});

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    renderTasks();

}

function toggleTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    saveTasks();

    renderTasks();

}

function editTask(index){

    const newText =
    prompt("Edit Task",tasks[index].text);

    if(newText){

        tasks[index].text = newText;

        saveTasks();

        renderTasks();

    }

}

function filterTasks(type){

    renderTasks(type);

}

renderTasks();