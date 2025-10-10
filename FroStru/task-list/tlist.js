let tasks = [
  { id: 1, title: 'Sample Task 1', desc: 'Practice frontend UI' },
  { id: 2, title: 'Sample Task 2', desc: 'Add edit/delete features' }
];

function renderTasks() {
  const list = document.getElementById('taskList');
  list.innerHTML = '';

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.classList.add('task-item');
    li.innerHTML = `
      <div class="task-info">
        <strong>${task.title}</strong><br>
        <small>${task.desc}</small>
      </div>
      <div class="task-buttons">
        <button onclick="editTask(${task.id})">Edit</button>
        <button class="delete" onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });
}

function editTask(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  const newTitle = prompt('Edit title:', task.title);
  const newDesc = prompt('Edit description:', task.desc);
  if (newTitle !== null) task.title = newTitle.trim();
  if (newDesc !== null) task.desc = newDesc.trim();
  renderTasks();
}

function deleteTask(id) {
  if (confirm('Delete this task?')) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
  }
}

renderTasks();