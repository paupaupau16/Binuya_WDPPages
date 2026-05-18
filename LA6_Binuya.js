
//Student Name: BINUYA, Paulo Gabriel L.
//filename:LA6_Binuya.js

// Comment 1: It Displays Pre-Added List When Code Is Running
let tasks = [
    { task: "Continue Adding Lists", completed: false },
];

// Comment 2: Display The Lists of Tasks
function displayTasks() {
    // Get the <ul> element to add tasks to
    const todoList = document.getElementById("todolist");

    // Comment 3: It Clears Out The ToDoList
    todoList.innerHTML = "";

    // Comment 4: It Loops All The Tasks in the Array
    for (let i = 0; i < tasks.length; i++) {
        let li = document.createElement("li");

        // Comment 5: It Shows That A Task Is Completed
        if (tasks[i].completed) {
            li.classList.add("completed");
        }

        // Comment 6: It Creates A <span>
        let taskText = document.createElement("span");
        taskText.textContent = tasks[i].task;

        // Comment 7: It Displays The Status Of The Specific List
        let toggleButton = document.createElement("button");
        toggleButton.textContent = tasks[i].completed ? "Done" : "Complete";

        // Comment 8: It Adds Event Listener To The Button
        toggleButton.addEventListener("click", function() {
            tasks[i].completed = !tasks[i].completed;   // Comment 9: It Makes It So That The User Can Undo A Task
            displayTasks(); // Comment 10: Updates The Tasks List To The Current
        });

        // Comment 11: It Adds The Add Button And Toggle Button Into The ToDo List
        li.appendChild(taskText);
        li.appendChild(toggleButton);

        // Comment 12: Adds Into Main List
        todoList.appendChild(li);
    }
}
// Comment 13: Adds An Event Listener To The "Add Task" Button
document.getElementById("addTaskBtn").addEventListener("click", function() {
    let newTask = prompt("Enter a new task: ");
    if (newTask) {
        tasks.push({ task: newTask, completed: false });
        displayTasks(); // Comment 14: It Updates The Task List To The Current One
    }
});
// Comment 15: It Displays The Page When Loaded 
displayTasks();
