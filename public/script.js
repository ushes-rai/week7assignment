//ushes
const API_URL = '/api/tasks';

const form = document.getElementById('task-form');
const taskList = document.getElementById('task-list');
const filterSelect = document.getElementById('filter');

async function loadTasks() {
  let url = API_URL;
  if (filterSelect.value === 'completed') url = `${API_URL}?completed=true`;
  if (filterSelect.value === 'pending') url = `${API_URL}?completed=false`;

  const res = await fetch(url);
  const tasks = await res.json();

  taskList.innerHTML = '';

  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div>
        <strong class="${task.isCompleted ? 'done' : ''}">${task.title}</strong>
        ${task.description ? `<p>${task.description}</p>` : ''}
      </div>
      <div>
        <button onclick="toggleTask('${task.id}', ${task.isCompleted})">
          ${task.isCompleted ? 'Undo' : 'Done'}
        </button>
        <button onclick="deleteTask('${task.id}')">Delete</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const title = document.getElementById('title').value;
  const description = document.getElementById('description').value;

  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, description }),
  });

  form.reset();
  loadTasks();
});

async function toggleTask(id, isCompleted) {
  await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ isCompleted: !isCompleted }),
  });
  loadTasks();
}

async function deleteTask(id) {
  await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  loadTasks();
}

filterSelect.addEventListener('change', loadTasks);
loadTasks();
