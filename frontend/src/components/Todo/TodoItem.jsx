import React, { useState } from 'react';
import api from '../../services/api';

const TodoItem = ({ todo, onTodoUpdated, onTodoDeleted, onEditTodo }) => {
  const [rating, setRating] = useState(todo.rating || 0);
  const [loading, setLoading] = useState(false);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString();
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#ff4757';
      case 'medium': return '#ffa502';
      case 'low': return '#26de81';
      default: return '#747d8c';
    }
  };

  const handleToggleComplete = async () => {
    setLoading(true);
    try {
      const response = await api.put(`/todos/${todo._id}`, {
        ...todo,
        completed: !todo.completed
      });
      onTodoUpdated(response.data);
    } catch (error) {
      console.error('Error updating todo:', error);
    }
    setLoading(false);
  };

  const handleRating = async (newRating) => {
    try {
      const response = await api.put(`/todos/${todo._id}/rate`, {
        rating: newRating
      });
      setRating(newRating);
      onTodoUpdated(response.data);
    } catch (error) {
      console.error('Error rating todo:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      try {
        await api.delete(`/todos/${todo._id}`);
        onTodoDeleted(todo._id);
      } catch (error) {
        console.error('Error deleting todo:', error);
      }
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-header">
        <div className="todo-title-section">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggleComplete}
            disabled={loading}
          />
          <h4 className={todo.completed ? 'strikethrough' : ''}>{todo.title}</h4>
          <span 
            className="priority-badge"
            style={{ backgroundColor: getPriorityColor(todo.priority) }}
          >
            {todo.priority}
          </span>
        </div>
        
        <div className="todo-actions">
          <button
            className="btn btn-small btn-secondary"
            onClick={() => onEditTodo(todo)}
          >
            Edit
          </button>
          <button
            className="btn btn-small btn-danger"
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>
      </div>
      
      {todo.description && (
        <p className="todo-description">{todo.description}</p>
      )}
      
      <div className="todo-meta">
        {todo.dueDate && (
          <span className="due-date">
            Due: {formatDate(todo.dueDate)}
          </span>
        )}
        <span className="created-date">
          Created: {formatDate(todo.createdAt)}
        </span>
      </div>
      
      <div className="todo-rating">
        <span>Rate this task: </span>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            className={`star ${rating >= star ? 'filled' : ''}`}
            onClick={() => handleRating(star)}
          >
            ★
          </button>
        ))}
        {rating > 0 && (
          <button
            className="clear-rating"
            onClick={() => handleRating(0)}
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
};

export default TodoItem;