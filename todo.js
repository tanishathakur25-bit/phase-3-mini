let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let tasks = [];
addBtn.addEventListener("click", function () {

  let taskText = taskInput.value;

  if (taskText === "") {
    return; 
  }

  let taskObj = {
    text: taskText,
    done: false
  };

  tasks.push(taskObj);
  taskInput.value = "";

  showTasks();
});
function showTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task, index) {

    let li = document.createElement("li");
    li.innerText = task.text;

    if (task.done) {
      li.style.textDecoration = "line-through";
    }

    // Mark task done
    li.addEventListener("click", function () {
      task.done = !task.done;
      showTasks();
    });

    // Delete button
    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";

    delBtn.addEventListener("click", function () {
      tasks.splice(index, 1);
      showTasks();
    });

    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}
