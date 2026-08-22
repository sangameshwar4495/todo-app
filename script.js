let tasks = [];

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

function addTask(task){
    const li = document.createElement("li");
    // li.textContent = taskText;
    // taskList.appendChild(li);
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    const span = document.createElement("span");
    span.textContent = task.text;
    li.appendChild(checkbox);
    li.appendChild(span);
    taskList.appendChild(li);
    checkbox.checked = task.completed;
    if(task.completed){
        span.classList.add("completed");    
    }
    // for ticking 
    checkbox.addEventListener("change", function(){
        if(checkbox.checked){
            span.classList.add("completed");    
        
        }else{
            span.classList.remove("completed");
        }
        task.completed = checkbox.checked;
        saveItems();
    })

    const trashEmoji = String.fromCodePoint(0x1F5D1);
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = trashEmoji;
    deleteBtn.className = "delete-btn";
    li.appendChild(deleteBtn);
    deleteBtn.addEventListener("click", function(){
        li.remove();
        tasks = tasks.filter(function(t){
            return t!==task;
        });
        // localStorage.setItem("tasks", JSON.stringify(tasks));
        saveItems();
    }) 
}

function handleAddTask(){
    const taskText = taskInput.value.trim();
    if(taskText ===""){
    taskInput.value = "";
        return;
    }
    
    const task = {
        text: taskText,
        completed:false
    };
    addTask(task);  
    tasks.push(task);
    // localStorage.setItem("tasks", JSON.stringify(tasks));
    saveItems();

    taskInput.value = "";
}

addBtn.addEventListener("click", function(){
    handleAddTask();
});

taskInput.addEventListener("keydown", 
    function(event){
        if(event.key === "Enter"){
            handleAddTask();
        }
    }
)

const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];   
tasks= savedTasks;
tasks.forEach(addTask);

function saveItems(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}