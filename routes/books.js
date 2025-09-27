const express = require('express');
const router = express.Router();
const books = require('../db/booksDB');
const { v4: uuidv4 } = require('uuid');

// Get all books
router.get('/', (req, res) => {
  res.json(books);
});

// Get book by id
router.get('/:id', (req, res) => {
  const book = books.find(b => b.id === req.params.id);
  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }
  res.json(book);
});

// Post a new book
router.post('/', (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ message: 'Title is required' });
  }

  const newBook = { 
    id: uuidv4(), 
    title: title 
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

// Patch: edit book by id
router.patch('/:id', (req, res) => {
  const book = books.find(b => b.id === req.params.id);
  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  const { title } = req.body;
  if (title) {
    book.title = title;
  }

  res.json(book);
});

// Delete a book by id
router.delete('/:id', (req, res) => {
  const index = books.findIndex(b => b.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }

  const deletedBook = books.splice(index, 1);
  res.json(deletedBook[0]);
});

module.exports = router;