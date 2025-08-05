import React, { useState } from 'react';
import api from '../../services/api';

const TodoForm = ({ onTodoAdded, editTodo, onEditComplete }) => {
  const [formData, setFormData] = useState({
    title: editTodo?.title || '',
    description: editTodo?.description || '',
    priority: editTodo?.priority || 'medium',
    dueDate: editTodo?.dueDate ? new Date(editTodo.dueDate).toISOString().split('T')[0] : ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (editTodo) {
        const response = await api.put(`/todos/${editTodo._id}`, formData);
        onEditComplete(response.data);
      } else {
        const response = await api.post('/todos', formData);
        onTodoAdded(response.data);
      }
      
      // Reset form if adding new todo
      if (!editTodo) {
        setFormData({
          title: '',
          description: '',
          priority: 'medium',
          dueDate: ''
        });
      }
    } catch (error) {
      setError(error.response?.data?.message || 'An error occurred');
    }
    
    setLoading(false);
  };

  return (
    <div className="todo-form">
      <h3>{editTodo ? 'Edit Todo' : 'Add New Todo'}</h3>
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            maxLength="100"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            maxLength="500"
          />
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="dueDate">Due Date</label>
            <input
              type="date"
              id="dueDate"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
            />
          </div>
        </div>
        
        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Saving...' : (editTodo ? 'Update' : 'Add Todo')}
          </button>
          
          {editTodo && (
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={() => onEditComplete(null)}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default TodoForm;