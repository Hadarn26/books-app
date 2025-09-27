const express = require('express');
const app = express();
const port = 3000;

const booksRouter = require('./routes/books');
const logger = require('./logger');  

app.use(express.json());
app.use(logger);

app.use('/books', booksRouter);

app.get('/', (req, res) => {
  res.send('Welcome to the Books API!');
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
