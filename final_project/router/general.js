
const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

// Task 6: Register a new user
public_users.post("/register", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password ||
        typeof username !== "string" ||
        typeof password !== "string" ||
        !username.trim() || !password.trim()) {
        return res.status(400).json({
            message: "Username and password are required."
        });
    }

    if (users.some(user => user.username === username)) {
        return res.status(409).json({
            message: "Username already exists."
        });
    }

    users.push({ username, password });

    return res.status(200).json({
        message: "User successfully registered. Now you can login."
    });
});

// Task 1: Get all books
public_users.get('/', function (req, res) {
    return res.status(200)
        .type('application/json')
        .send(JSON.stringify(books, null, 4));
});

// Task 2: Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;

    if (!Object.prototype.hasOwnProperty.call(books, isbn)) {
        return res.status(404).json({
            message: "Book not found."
        });
    }

    return res.status(200).json(books[isbn]);
});

// Task 3: Get books based on author
public_users.get('/author/:author', function (req, res) {
    const author = req.params.author;
    const matchingBooks = [];

    Object.keys(books).forEach(isbn => {
        if (books[isbn].author.toLowerCase() === author.toLowerCase()) {
            matchingBooks.push(books[isbn]);
        }
    });

    return res.status(200).json(matchingBooks);
});

// Task 4: Get books based on title
public_users.get('/title/:title', function (req, res) {
    const title = req.params.title;
    const matchingBooks = [];

    Object.keys(books).forEach(isbn => {
        if (books[isbn].title.toLowerCase() === title.toLowerCase()) {
            matchingBooks.push(books[isbn]);
        }
    });

    return res.status(200).json(matchingBooks);
});

// Task 5: Get book reviews
public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;

    if (!Object.prototype.hasOwnProperty.call(books, isbn)) {
        return res.status(404).json({
            message: "Book not found."
        });
    }

    return res.status(200).json(books[isbn].reviews);
});

module.exports.general = public_users;
