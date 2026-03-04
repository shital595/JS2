// SELECT DOM ELEMENTS

const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const colorBtn = document.getElementById("colorBtn");


// ADD TASK EVENT

addBtn.addEventListener("click", function(){

let taskText = input.value;

if(taskText === ""){
alert("Please enter a task");
return;
}

// CREATE LIST ITEM
let li = document.createElement("li");
li.innerText = taskText;


// CREATE DELETE BUTTON
let deleteBtn = document.createElement("button");
deleteBtn.innerText = "Delete";
deleteBtn.classList.add("delete");


// DELETE EVENT
deleteBtn.addEventListener("click", function(){

li.remove();

});


// APPEND BUTTON
li.appendChild(deleteBtn);

// ADD TASK TO LIST
taskList.appendChild(li);


// CLEAR INPUT
input.value = "";

});


// CHANGE BACKGROUND EVENT

colorBtn.addEventListener("click", function(){

document.body.style.background =
"#" + Math.floor(Math.random()*16777215).toString(16);

});