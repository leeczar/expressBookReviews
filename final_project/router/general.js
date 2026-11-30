
const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

// Task 6: Register a new user
public_users.post("/register", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password are required."
        });
    }

    if (isValid(username)) {
        return res.status(409).json({
            message: "Username already exists."
        });
    }

    users.push({ username, password });

    return res.status(201).json({
        message: "User successfully registered. Now you can login."
    });
});

// Task 1: Get all books
public_users.get('/', function (req, res) {
    return res.status(200)
        .type("application/json")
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

// Base URL for asynchronous Axios requests
const BASE_URL = "http://localhost:5000";

// Task 10: Get all books using Async/Await with Axios
const getAllBooks = async () => {
    const response = await axios.get(`${BASE_URL}/`);
    return response.data;
};

// Task 11: Get book by ISBN using Promises with Axios
const getBookByISBN = (isbn) => {
    return axios.get(
        `${BASE_URL}/isbn/${encodeURIComponent(isbn)}`
    ).then(response => response.data);
};

// Task 12: Get books by author using Promises with Axios
const getBooksByAuthor = (author) => {
    return axios.get(
        `${BASE_URL}/author/${encodeURIComponent(author)}`
    ).then(response => response.data);
};

// Task 13: Get books by title using Promises with Axios
const getBooksByTitle = (title) => {
    return axios.get(
        `${BASE_URL}/title/${encodeURIComponent(title)}`
    ).then(response => response.data);
};

// Export router and asynchronous functions
module.exports.general = public_users;
module.exports.getAllBooks = getAllBooks;
module.exports.getBookByISBN = getBookByISBN;
module.exports.getBooksByAuthor = getBooksByAuthor;
module.exports.getBooksByTitle = getBooksByTitle;
