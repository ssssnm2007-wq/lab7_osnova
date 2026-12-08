// === Ссылки на элементы DOM ===
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

const filterAll = document.getElementById('filterAll');
const filterCompleted = document.getElementById('filterCompleted');
const filterUncompleted = document.getElementById('filterUncompleted');

// === Состояние приложения ===
let tasks = [];            // [{ id, text, completed }]
let currentFilter = 'all'; // 'all' | 'completed' | 'uncompleted'

// === localStorage ===
const STORAGE_KEY = 'todo_tasks';

function loadTasks() {
  const raw = localStorage.getItem(STORAGE_KEY);
  tasks = raw ? JSON.parse(raw) : [];
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// === Отрисовка списка ===
function renderTasks() {
  taskList.innerHTML = '';

  const visible = tasks.filter(task => {
    if (currentFilter === 'completed') return task.completed;
    if (currentFilter === 'uncompleted') return !task.completed;
    return true;
  });

  visible.forEach(task => {
    // <li>
    const li = document.createElement('li');
    li.dataset.id = task.id;
    if (task.completed) li.classList.add('completed');

    // Чекбокс для отметки выполнения
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => toggleTask(task.id));

    // Текст задачи
    const span = document.createElement('span');
    span.textContent = task.text;
    span.style.flex = '1';
    span.style.marginLeft = '8px';
    span.addEventListener('click', () => toggleTask(task.id));

    // Кнопка удаления
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

// === Действия ===
function addTask() {
  const text = taskInput.value.trim();
  if (text === '') {          // проверка на пустое поле
    alert('Введите задачу!');
    return;
  }

  tasks.push({
    id: Date.now().toString(),
    text: text,
    completed: false
  });

  taskInput.value = '';
  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  task.completed = !task.completed;
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

// === Фильтры ===
function setFilter(filter) {
  currentFilter = filter;
  [filterAll, filterCompleted, filterUncompleted].forEach(btn =>
    btn.classList.remove('active')
  );
  if (filter === 'all') filterAll.classList.add('active');
  if (filter === 'completed') filterCompleted.classList.add('active');
  if (filter === 'uncompleted') filterUncompleted.classList.add('active');
  renderTasks();
}

// === Обработчики событий ===
addTaskBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

filterAll.addEventListener('click', () => setFilter('all'));
filterCompleted.addEventListener('click', () => setFilter('completed'));
filterUncompleted.addEventListener('click', () => setFilter('uncompleted'));

// === Инициализация ===
loadTasks();
renderTasks();