import React, { useState } from 'react';
import './TodoList.css';

const TodoList = () => {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [filter, setFilter] = useState('all');

    const addTodo = () => {
        if (inputValue.trim()) {
            const newTodo = {
                id: Date.now(),
                text: inputValue.trim(),
                completed: false,
                createdAt: new Date().toLocaleString()
            };
            setTodos(prevTodos => [...prevTodos, newTodo]);
            setInputValue('');
        }
    };

    const deleteTodo = (id) => {
        setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
    };

    const toggleComplete = (id) => {
        setTodos(prevTodos =>
            prevTodos.map(todo =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    const clearCompleted = () => {
        setTodos(prevTodos => prevTodos.filter(todo => !todo.completed));
    };

    const filteredTodos = todos.filter(todo => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
    });

    const activeTodosCount = todos.filter(todo => !todo.completed).length;
    const completedTodosCount = todos.filter(todo => todo.completed).length;

    return (
        <div className="todo-container">
            <h2>Todo List App</h2>
            
            <div className="todo-input-section">
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Tambahkan todo baru..."
                    onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                    className="todo-input"
                />
                <button onClick={addTodo} className="add-btn">
                    Tambah
                </button>
            </div>

            <div className="todo-stats">
                <p>Total: {todos.length} | Aktif: {activeTodosCount} | Selesai: {completedTodosCount}</p>
            </div>

            <div className="filter-buttons">
                <button
                    onClick={() => setFilter('all')}
                    className={filter === 'all' ? 'active' : ''}
                >
                    Semua
                </button>
                <button
                    onClick={() => setFilter('active')}
                    className={filter === 'active' ? 'active' : ''}
                >
                    Aktif
                </button>
                <button
                    onClick={() => setFilter('completed')}
                    className={filter === 'completed' ? 'active' : ''}
                >
                    Selesai
                </button>
                <button onClick={clearCompleted} className="clear-btn">
                    Hapus Selesai
                </button>
            </div>

            <div className="todo-list">
                {filteredTodos.length === 0 ? (
                    <p className="no-todos">Tidak ada todo</p>
                ) : (
                    filteredTodos.map(todo => (
                        <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                            <input
                                type="checkbox"
                                checked={todo.completed}
                                onChange={() => toggleComplete(todo.id)}
                                className="todo-checkbox"
                            />
                            <span className="todo-text">{todo.text}</span>
                            <small className="todo-date">{todo.createdAt}</small>
                            <button
                                onClick={() => deleteTodo(todo.id)}
                                className="delete-todo-btn"
                            >
                                Hapus
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default TodoList;