// server.js - A simple Todo API built with Express

const express = require('express');

const app = express();
const PORT = 3000;

// Middleware: lets Express read JSON sent in request bodies
app.use(express.json());

// In-memory "database": an array of todo objects
let todos = [];
let nextId = 1;

// READ ALL: GET /todos
app.get('/todos', (req, res) => {
  res.json(todos);
});

// READ ONE: GET /todos/:id
app.get('/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === Number(req.params.id));
  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  res.json(todo);
});

// CREATE: POST /todos
app.post('/todos', (req, res) => {
  const { title } = req.body || {};
  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'A non-empty "title" is required' });
  }
  const todo = { id: nextId++, title: title.trim(), completed: false };
  todos.push(todo);
  res.status(201).json(todo);
});

// UPDATE: PUT /todos/:id
app.put('/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === Number(req.params.id));
  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  const { title, completed } = req.body || {};
  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: '"title" must be a non-empty string' });
    }
    todo.title = title.trim();
  }
  if (completed !== undefined) {
    if (typeof completed !== 'boolean') {
      return res.status(400).json({ error: '"completed" must be true or false' });
    }
    todo.completed = completed;
  }
  res.json(todo);
});

// DELETE: DELETE /todos/:id
app.delete('/todos/:id', (req, res) => {
  const index = todos.findIndex(t => t.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  todos.splice(index, 1);
  res.status(204).send();
});

// Start the server
app.listen(PORT, () => {
  console.log(`Todo app running at http://localhost:${PORT}`);
});