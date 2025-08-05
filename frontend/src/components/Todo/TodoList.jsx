import React, { useState, useEffect } from 'react';
import TodoItem from './TodoItem';
import TodoForm from './TodoForm';
import api from '../../services/api';

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingTodo, setEditingTodo] = useState(null);
  const [filter, setFilter] = useState('all'); // all, completed, pending
  const [sortBy, setSortBy] = useState('createdAt'); // createdAt, priority, dueDate

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await api.get('/todos');
      setTodos(response.data);
    } catch (error) {
      setError('Failed to fetch todos');
    }
    setLoading(false);
  };

  const handleTodoAdded = (newTodo) => {
    setTodos([newTodo, ...todos]);
  };

  const handleTodoUpdated = (updatedTodo) => {
    setTodos(todos.map(todo => 
      todo._id === updatedTodo._id ? updatedTodo : todo
    ));
  };

  const handleTodoDeleted = (todoId) => {
    setTodos(todos.filter(todo => todo._id !== todoId));
  };

  const handleEditComplete = (updatedTodo) => {
    if (updatedTodo) {
      handleTodoUpdated(updatedTodo);
    }
    setEditingTodo(null);
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'completed') return todo.completed;
    if (filter === 'pending') return !todo.completed;
    return true;
  });

  const sortedTodos = [...filteredTodos].sort((a, b) => {
    switch (sortBy) {
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      case 'dueDate':
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      default:
        return new Date(b.createdAt) - new Date(a.createdAt);
    }
  });

  if (loading) return <div className="loading">Loading todos...</div>;

  return (
    <div className="todo-container">
      <div className="todo-controls">
        <div className="filters">
          <button
            className={filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            All ({todos.length})
          </button>
          <button
            className={filter === 'pending' ? 'active' : ''}
            onClick={() => setFilter('pending')}
          >
            Pending ({todos.filter(t => !t.completed).length})
          </button>
          <button
            className={filter === 'completed' ? 'active' : ''}
            onClick={() => setFilter('completed')}
          >
            Completed ({todos.filter(t => t.completed).length})
          </button>
        </div>
        
        <div className="sort-controls">
          <label>Sort by: </label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="createdAt">Date Created</option>
            <option value="priority">Priority</option>
            <option value="dueDate">Due Date</option>
          </select>
        </div>
      </div>

      <TodoForm
        onTodoAdded={handleTodoAdded}
        editTodo={editingTodo}
        onEditComplete={handleEditComplete}
      />

      {error && <div className="error-message">{error}</div>}

      <div className="todos-list">
        {sortedTodos.length === 0 ? (
          <div className="no-todos">
            {filter === 'all' 
              ? 'No todos yet. Add your first todo above!' 
              : `No ${filter} todos found.`
            }
          </div>
        ) : (
          sortedTodos.map(todo => (
            <TodoItem
              key={todo._id}
              todo={todo}
              onTodoUpdated={handleTodoUpdated}
              onTodoDeleted={handleTodoDeleted}
              onEditTodo={setEditingTodo}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TodoList;