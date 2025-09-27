const { v4: uuidv4 } = require('uuid');

let books = [
  { id: uuidv4(), title: 'Book One' },
  { id: uuidv4(), title: 'Book Two' },
  { id: uuidv4(), title: 'Book Three' },
  { id: uuidv4(), title: 'Book Four' },
  { id: uuidv4(), title: 'Book Five' }
];

module.exports = books;