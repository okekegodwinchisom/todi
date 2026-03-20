document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // Handle form submission
    taskForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const taskText = taskInput.value.trim();
        if (taskText) {
            await addTask(taskText);
            taskInput.value = '';
        }
    });

    // Add a new task
    async function addTask(taskText) {
        try {
            const response = await fetch('/tasks', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ text: taskText }),
            });

            if (response.ok) {
                const task = await response.json();
                renderTask(task);
            } else {
                console.error('Failed to add task');
            }
        } catch (error) {
            console.error('Error:', error);
        }
    }

    // Mark a task as complete
    async function markTaskComplete(taskId) {
        try {
            const response = await fetch(`/tasks/${taskId}/complete`, {
                method: 'PUT',
            });

            if (response.ok) {
                const task = await response.json();
                updateTaskElement(task);
            } else {
                console.error('Failed to mark task as complete');
            }
        } catch (error) {
            console.error('Error:', error);
        }
    }

    // Delete a task
    async function deleteTask(taskId) {
        try {
            const response = await fetch(`/tasks/${taskId}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                removeTaskElement(taskId);
            } else {
                console.error('Failed to delete task');
            }
        } catch (error) {
            console.error('Error:', error);
        }
    }

    // Render a task
    function renderTask(task) {
        const taskElement = document.createElement('li');
        taskElement.id = `task-${task.id}`;
        taskElement.className = `task ${task.completed ? 'completed' : ''}`;
        taskElement.innerHTML = `
            <span class="task-text">${task.text}</span>
            <div class="task-actions">
                <button class="complete-btn" hx-put="/tasks/${task.id}/complete" hx-target="#task-${task.id}" hx-swap="outerHTML">
                    ${task.completed ? 'Undo' : 'Complete'}
                </button>
                <button class="delete-btn" hx-delete="/tasks/${task.id}" hx-target="#task-${task.id}" hx-swap="outerHTML">
                    Delete
                </button>
            </div>
        `;
        taskList.appendChild(taskElement);
    }

    // Update a task element
    function updateTaskElement(task) {
        const taskElement = document.getElementById(`task-${task.id}`);
        if (taskElement) {
            taskElement.className = `task ${task.completed ? 'completed' : ''}`;
            const completeBtn = taskElement.querySelector('.complete-btn');
            if (completeBtn) {
                completeBtn.textContent = task.completed ? 'Undo' : 'Complete';
            }
        }
    }

    // Remove a task element
    function removeTaskElement(taskId) {
        const taskElement = document.getElementById(`task-${taskId}`);
        if (taskElement) {
            taskElement.remove();
        }
    }

    // Load tasks on page load
    async function loadTasks() {
        try {
            const response = await fetch('/tasks');
            if (response.ok) {
                const tasks = await response.json();
                tasks.forEach(task => renderTask(task));
            } else {
                console.error('Failed to load tasks');
            }
        } catch (error) {
            console.error('Error:', error);
        }
    }

    loadTasks();
});