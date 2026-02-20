// Get DOM Elements
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const emptyState = document.getElementById('emptyState');
const taskCount = document.getElementById('taskCount');
const filterBtns = document.querySelectorAll('.filter-btn');

// Initialize todos array from Local Storage or empty array
let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all';

// Initialize app on page load
init();
function init() {
    renderTodos();
    updateTaskCount();
}

// Add Task Event Listeners
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

// Filter Event Listeners
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        // Set current filter
        currentFilter = btn.dataset.filter;
        // Re-render todos with filter
        renderTodos();
    });
});

// Add Todo Function
function addTodo() {
    const todoText = todoInput.value.trim();
    
    // Validate input
    if (todoText === '') {
        alert('Please enter a task!');
        return;
    }
    
    // Create todo object
    const todo = {
        id: Date.now(), // Unique ID using timestamp
        text: todoText,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    // Add to todos array
    todos.push(todo);
    
    // Save to Local Storage
    saveTodos();
    
    // Clear input
    todoInput.value = '';
    
    // Re-render
    renderTodos();
    updateTaskCount();
}

// Render Todos Function
function renderTodos() {
    // Clear current list
    todoList.innerHTML = '';
    
    // Filter todos based on current filter
    let filteredTodos = todos;
    
    if (currentFilter === 'active') {
        filteredTodos = todos.filter(todo => !todo.completed);
    } else if (currentFilter === 'completed') {
        filteredTodos = todos.filter(todo => todo.completed);
    }
    
    // Show/hide empty state
    if (filteredTodos.length === 0) {
        emptyState.classList.add('show');
        return;
    } else {
        emptyState.classList.remove('show');
    }
    
    // Create and append todo items
    filteredTodos.forEach(todo => {
        const todoItem = createTodoElement(todo);
        todoList.appendChild(todoItem);
    });
}

// Create Todo Element
function createTodoElement(todo) {
    // Create list item
    const li = document.createElement('li');
    li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
    li.dataset.id = todo.id;
    
    // Create checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-checkbox';
    checkbox.checked = todo.completed;
    checkbox.addEventListener('change', () => toggleTodo(todo.id));
    
    // Create text span
    const textSpan = document.createElement('span');
    textSpan.className = 'todo-text';
    textSpan.textContent = todo.text;
    
    // Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteTodo(todo.id));
    
    // Append elements
    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(deleteBtn);
    
    return li;
}

// Toggle Todo (Complete/Incomplete)
function toggleTodo(id) {
    // Find todo and toggle completed status
    todos = todos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    
    // Save and re-render
    saveTodos();
    renderTodos();
    updateTaskCount();
}

// Delete Todo
function deleteTodo(id) {
    // Filter out the todo with matching id
    todos = todos.filter(todo => todo.id !== id);
    
    // Save and re-render
    saveTodos();
    renderTodos();
    updateTaskCount();
}

// Save Todos to Local Storage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Update Task Count
function updateTaskCount() {
    const activeTasks = todos.filter(todo => !todo.completed).length;
    taskCount.textContent = activeTasks;
}

// Local Storage Explanation:
// ===========================
// localStorage.setItem(key, value) - Saves data
// localStorage.getItem(key) - Retrieves data
// JSON.stringify() - Converts JavaScript object to string
// JSON.parse() - Converts string back to JavaScript object
//
// Why we need it:
// - Browser's localStorage only stores strings
// - We convert our todos array to string before saving
// - We convert it back to array when retrieving
// - Data persists even after closing browser!
