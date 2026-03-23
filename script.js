let tasksData = {}

const todo = document.querySelector("#todo");
const done = document.querySelector("#done");
const progress = document.querySelector("#progress");
const columns = [todo, progress, done];
const tasks = document.querySelectorAll(".task");

let dragElement = null;

function updatelocalstorage() {
    columns.forEach(col => {

        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".heading .right");

        tasksData[col.id] = Array.from(tasks).map(t => {
            return {
                title: t.querySelector("h2").innerText,
                desc: t.querySelector("p").innerText
            }
        })

        count.innerText = tasks.length;

    });

    localStorage.setItem("tasks", JSON.stringify(tasksData));
}

if (localStorage.getItem("tasks")) {

    const data = JSON.parse(localStorage.getItem("tasks"));

    for (const col in data) {

        const column = document.querySelector(`#${col}`);
        data[col].forEach(task => {

            const div = document.createElement("div");

            div.classList.add("task");
            div.setAttribute("draggable", "true");

            div.innerHTML = `<h2>${task.title}</h2>
                    <p>${task.desc}</p>
                    <button>delete</button>`;

            column.appendChild(div);

            div.addEventListener("drag", function () {
                dragElement = div;

            });

            div.querySelector("button").addEventListener("click",function(){
                div.remove();
                updatelocalstorage();
            });
        })
    }

    updatelocalstorage();
}

tasks.forEach(task => {

    task.addEventListener("drag", () => {

        dragElement = task;
    })
})

function addDragEventsOnColumn(column) {
    column.addEventListener("dragenter", (e) => {

        e.preventDefault();
        column.classList.add("hover-over");
    })
    column.addEventListener("dragleave", (e) => {

        e.preventDefault();
        column.classList.remove("hover-over");
    })

    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    })
    column.addEventListener("drop", (e) => {

        e.preventDefault();
        column.appendChild(dragElement);
        column.classList.remove("hover-over");

        updatelocalstorage();

    });

}

addDragEventsOnColumn(todo);
addDragEventsOnColumn(progress);
addDragEventsOnColumn(done);

let modal = document.querySelector(".modal");
let AddNewTaskBtn = document.querySelector("#add-new-taskbtn");
let modalbg = document.querySelector(".modal .bg");

AddNewTaskBtn.addEventListener("click", function (e) {

    modal.classList.toggle("active");

});

modalbg.addEventListener("click", function () {

    modal.classList.remove("active");

})

let addTask = document.querySelector("#add-task");

addTask.addEventListener("click", function () {

    let taskTitle = document.querySelector("#task-title").value
    let taskDescription = document.querySelector("#task-desc").value

    const div = document.createElement("div");
    div.classList.add("task");

    div.setAttribute("draggable", "true");

    div.innerHTML = `<h2>${taskTitle}</h2>
                    <p>${taskDescription}</p>
                    <button>delete</button>`;

    todo.appendChild(div);

    updatelocalstorage();

    div.addEventListener("drag", function () {
        dragElement = div;
    })

    div.querySelector("button").addEventListener("click", () => {
        div.remove();
        updatelocalstorage();
    });

    modal.classList.remove("active");

    
})







