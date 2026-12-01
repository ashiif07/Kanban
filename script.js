let tasksData = {};

const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
const columns = [todo, progress, done];
let dragElement = null;

const successSound = new Audio("success.wav");

function addTask(title, desc, column) {

    successSound.play();

    const div = document.createElement("div");

    div.classList.add("task");
    div.setAttribute("draggable", "true");

    div.innerHTML = `<h2>${title}</h2>
                        <p>${desc}</p>
                       <button>Delete</button>`;

    column.appendChild(div);

    div.addEventListener("drag", (e) => {
        dragElement = div;
    });

    const deleteButton = div.querySelector("button");

    deleteButton.addEventListener("click",()=>{
        div.remove();
        successSound.play();
        updateTaskCount();
    })

    

    return div;
}

function updateTaskCount() {

    columns.forEach(col => {
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".right");

        tasksData[col.id] = Array.from(tasks).map(t => {

            return {
                title: t.querySelector("h2").innerText,
                desc: t.querySelector("p").innerText
            }
        })

        localStorage.setItem("tasks", JSON.stringify(tasksData))
        count.innerText = tasks.length;
    })

}

if (localStorage.getItem("tasks")) {

    const data = JSON.parse(localStorage.getItem("tasks"));

    for (const col in data) {

        const column = document.querySelector(`#${col}`);

        data[col].forEach(task => {
            addTask(task.title, task.desc, column);
        })
    }

    updateTaskCount();
}

const tasks = document.querySelectorAll(".task"); //correct

tasks.forEach(task => {
    task.addEventListener("drag", (e) => {
        // console.log("dragging",e)
        dragElement = task;
    })
})


function addDragEventOnColumn(column) {

    column.addEventListener("dragenter", e => {
        e.preventDefault();
        column.classList.add("hover-over");
    })

    column.addEventListener("dragleave", e => {
        e.preventDefault();
        column.classList.remove("hover-over");
    })

    column.addEventListener("dragover", e => {
        e.preventDefault();
    })

    column.addEventListener("drop", e => {
        e.preventDefault();

        column.appendChild(dragElement);
        column.classList.remove("hover-over");

        updateTaskCount();
    })
}

addDragEventOnColumn(todo)
addDragEventOnColumn(progress)
addDragEventOnColumn(done)

/* Modal Related Logic */
const toggleModalButton = document.querySelector("#toggle-modal");
const modalBg = document.querySelector(".modal .bg");
const modal = document.querySelector(".modal");
const addTaskButton = document.querySelector("#add-new-task");

toggleModalButton.addEventListener("click", () => {
    modal.classList.toggle("active");
});

modalBg.addEventListener("click", () => {
    modal.classList.remove("active");
});




addTaskButton.addEventListener("click", () => { //correct

    const taskTitle = document.querySelector("#task-title-input").value;
    const taskDesc = document.querySelector("#task-desc-input").value;

    if(!(taskTitle && taskDesc)){
        
        alert("Please Enter 'Task Title' or 'Task Description'")        
       
        return;
    }

    addTask(taskTitle, taskDesc, todo);

    updateTaskCount();

    modal.classList.remove("active");
    document.querySelector("#task-title-input").value = "";
    document.querySelector("#task-desc-input").value = "";

})