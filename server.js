// Import Express
const express = require('express');

// Create Express application
const app = express();

// Middleware to parse JSON data
app.use(express.json());

// Server port
const PORT = 3000;

// Array to store books
let books = [
    { id: 1, title: "Java Programming", author: "James Gosling" },
    { id: 2, title: "Python Basics", author: "Guido van Rossum" }
];

// GET - Display all books
app.get('/books', (req, res) => {
    res.status(200).json(books);
});

// POST - Add a new book
app.post('/books', (req, res) => {

    const newBook = {
        id: books.length > 0
            ? Math.max(...books.map(book => book.id)) + 1
            : 1,
        title: req.body.title,
        author: req.body.author
    };

    if (!newBook.title || !newBook.author) {
        return res.status(400).json({
            message: "Title and author are required"
        });
    }

    books.push(newBook);

    res.status(201).json({
        message: "Book added successfully",
        book: newBook
    });
});

// PUT - Update a book
app.put('/books/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    book.title = req.body.title || book.title;
    book.author = req.body.author || book.author;

    res.status(200).json({
        message: "Book updated successfully",
        book: book
    });
});

// DELETE - Delete a book
app.delete('/books/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const index = books.findIndex(b => b.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    books.splice(index, 1);

    res.status(200).json({
        message: "Book deleted successfully"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});