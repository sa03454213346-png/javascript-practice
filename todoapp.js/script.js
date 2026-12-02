const input=document.querySelector("#todo-input")
const button=document.querySelector("#addtask")
const ul=document.querySelector("#tasklist")
const tasks=JSON.parse(localStorage.getItem("tasks"))||[]


function addTask() {

    let tasktext=input.value.trim()
    if (tasktext==="") {
        return
    }else{
    tasks.push(tasktext)}
    render()
    input.value=""
    }
button.addEventListener("click",addTask)
input.addEventListener("keydown",function(e){
    if (e.key==="Enter") {
        addTask()
    }
})
function render() {
    ul.innerHTML=""
    localStorage.setItem("tasks",JSON.stringify(tasks))

    if (tasks.length===0) {
        const empty=document.createElement("li")
        empty.textContent="No tasks yet"
        empty.className="empty"
        ul.appendChild(empty)
        return
    }

    tasks.forEach((task,index) => {
        const view=document.createElement("li")
        view.textContent=task
        const delbtn=document.createElement("button")
        delbtn.textContent="delete"
        delbtn.addEventListener("click",function() {
            tasks.splice(index,1)
            render()
        })
        view.append(delbtn)
        ul.appendChild(view)
    });
}
render()
