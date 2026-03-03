const mainTitle = document.getElementById('main-title');
const description = document.querySelector('.description');
const themeBtn = document.querySelector('#theme-toggle');

const input = document.getElementById('user-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('list');
const taskCount = document.getElementById('task-count');

mainTitle.textContent = "Привет, студенты! Я теперь живой!";
mainTitle.style.color = "royalblue";
mainTitle.style.fontSize = "40px";

// Переключение темы
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

//  Добавление задачи
function addTask() {
    if (input.value.trim() == '') return;

    const li = document.createElement('li');

    const textSpan = document.createElement('span');
    textSpan.textContent = input.value;

    // дата
    const dateSpan = document.createElement('small');
    const now = new Date();
    dateSpan.textContent = ` (${now.toLocaleDateString()} ${now.toLocaleTimeString()})`;
    dateSpan.style.color = 'gray';
    dateSpan.style.fontSize = '12px';

    // кнопка удаления
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = ' Удалить';
    deleteBtn.style.marginLeft = '10px';

    deleteBtn.addEventListener('click', () => {
        li.remove();
        updateCount();
    });

    // редактирование по клику
    textSpan.addEventListener('click', () => {
        const newText = prompt('Редактировать задачу:', textSpan.textContent);
        if (newText !== null && newText.trim() !== '') {
            textSpan.textContent = newText;
        }
    });

    li.append(textSpan, dateSpan, deleteBtn);
    list.appendChild(li);

    input.value = '';
    updateCount();
}

//  Кнопка "Добавить"
addBtn.addEventListener('click', addTask);

//  Enter
input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});

// Счётчик задач
function updateCount() {
    taskCount.textContent = `Всего задач: ${list.children.length}`;
}

updateCount();
