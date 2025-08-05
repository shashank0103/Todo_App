const express = require('express');
const {
  getTodos,
  getTodo,
  createTodo,
  updateTodo,
  rateTodo,
  deleteTodo
} = require('../controllers/todoController');
const auth = require('../middleware/auth');
const router = express.Router();

// All routes are protected
router.use(auth);

// @route   GET /api/todos
// @desc    Get all todos for user
// @access  Private
router.get('/', getTodos);

// @route   GET /api/todos/:id
// @desc    Get single todo
// @access  Private
router.get('/:id', getTodo);

// @route   POST /api/todos
// @desc    Create todo
// @access  Private
router.post('/', createTodo);

// @route   PUT /api/todos/:id
// @desc    Update todo
// @access  Private
router.put('/:id', updateTodo);

// @route   PUT /api/todos/:id/rate
// @desc    Rate todo
// @access  Private
router.put('/:id/rate', rateTodo);

// @route   DELETE /api/todos/:id
// @desc    Delete todo
// @access  Private
router.delete('/:id', deleteTodo);

module.exports = router;