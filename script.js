// --- Core To-Do Functions (from previous step) ---

function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    const taskList = document.getElementById('taskList');
    const listItem = document.createElement('li');

    // Inner HTML structure with checkbox and text span
    listItem.innerHTML = `
        <div class="task-content">
            <input type="checkbox" onclick="toggleComplete(this)">
            <span class="task-text">${taskText}</span>
        </div>
        <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
    `;

    taskList.appendChild(listItem);
    taskInput.value = '';
    // No need to check for completion here, as a task was just added.
}

function toggleComplete(checkbox) {
    const listItem = checkbox.closest('li'); 
    listItem.classList.toggle('completed');

    // When a task is toggled, check if the whole list is done
    checkIfAllCompleted(); 
}

function deleteTask(deleteButton) {
    const listItem = deleteButton.closest('li'); 
    listItem.remove();
    
    // When a task is deleted, check if the whole list is done
    checkIfAllCompleted(); 
}

// --- NEW POPUP FUNCTIONS ---

function checkIfAllCompleted() {
    const taskList = document.getElementById('taskList');
    // Select ALL <li> elements
    const totalTasks = taskList.querySelectorAll('li');
    
    // Select only <li> elements that have the 'completed' class
    const completedTasks = taskList.querySelectorAll('li.completed');

    // Check if there are tasks AND the number of completed tasks equals the total number of tasks
    if (totalTasks.length > 0 && totalTasks.length === completedTasks.length) {
        document.getElementById('popupOverlay').style.display = 'block';
    }
}

function closePopup() {
    // Hide the popup
    document.getElementById('popupOverlay').style.display = 'none';
}

function resetList() {
    // Clear all tasks from the list
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = ''; 
    
    // Hide the popup after resetting
    closePopup();
}