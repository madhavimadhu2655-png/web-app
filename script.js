document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addBtn = document.getElementById('add-btn');
    const pendingList = document.getElementById('pending-list');
    const completedList = document.getElementById('completed-list');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function renderTasks() {
        pendingList.innerHTML = '';
        completedList.innerHTML = '';

        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span class="task-text">${task.text}</span>
                <span class="task-time">Added: ${new Date(task.added).toLocaleString()}</span>
                ${task.completed ? `<span class="task-time">Completed: ${new Date(task.completed).toLocaleString()}</span>` : ''}
                <button class="edit-btn" data-index="${index}">Edit</button>
                <button class="delete-btn" data-index="${index}">Delete</button>
                ${!task.completed ? `<button class="complete-btn" data-index="${index}">Complete</button>` : ''}
            `;

            if (task.completed) {
                li.classList.add('completed');
                completedList.appendChild(li);
            } else {
                pendingList.appendChild(li);
            }
        });
    }

    addBtn.addEventListener('click', () => {
        const text = taskInput.value.trim();
        if (text) {
            tasks.push({
                text,
                added: new Date().toISOString(),
                completed: null
            });
            taskInput.value = '';
            saveTasks();
            renderTasks();
        }
    });

    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addBtn.click();
        }
    });

    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('complete-btn')) {
            const index = e.target.dataset.index;
            tasks[index].completed = new Date().toISOString();
            saveTasks();
            renderTasks();
        } else if (e.target.classList.contains('delete-btn')) {
            const index = e.target.dataset.index;
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        } else if (e.target.classList.contains('edit-btn')) {
            const index = e.target.dataset.index;
            const newText = prompt('Edit task:', tasks[index].text);
            if (newText !== null && newText.trim()) {
                tasks[index].text = newText.trim();
                saveTasks();
                renderTasks();
            }
        }
    });

    renderTasks();
});