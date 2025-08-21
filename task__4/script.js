const form = document.getElementById('todo-form');
const taskList = document.getElementById('task-list');
const taskInput = document.getElementById('task-input');
const datetimeInput = document.getElementById('datetime');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const taskText = taskInput.value.trim();
  const dateTime = datetimeInput.value;

  if (taskText === '' || dateTime === '') return;

  const li = document.createElement('li');

  // task info section
  const taskInfo = document.createElement('div');
  taskInfo.className = 'task-info';
  taskInfo.innerHTML = `
    <span class="task-text">${taskText}</span>
    <span class="task-datetime">${new Date(dateTime).toLocaleString()}</span>
  `;

  // actions section
  const actions = document.createElement('div');
  actions.className = 'task-actions';

  // complete button
  const completeBtn = document.createElement('button');
  completeBtn.textContent = '✅';
  completeBtn.onclick = () => {
    li.classList.toggle('completed');
  };

  // edit button
  const editBtn = document.createElement('button');
  editBtn.textContent = '✏';
  editBtn.onclick = () => {
    const newTask = prompt('Edit task:', taskInfo.querySelector('.task-text').textContent);
    if (newTask) {
      taskInfo.querySelector('.task-text').textContent = newTask;
    }
  };

  // delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '🗑';
  deleteBtn.onclick = () => li.remove();

  actions.append(completeBtn, editBtn, deleteBtn);
  li.append(taskInfo, actions);
  taskList.appendChild(li);

  form.reset();
});
