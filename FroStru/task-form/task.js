document.getElementById('taskForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const title = document.getElementById('taskTitle').value.trim();
  const desc = document.getElementById('taskDesc').value.trim();

  if (!title) {
    alert('Please enter a task title.');
    return;
  }

  console.log('Task Created:', { title, desc });
  alert(`Task "${title}" added!`);

  // Reset form
  e.target.reset();
});