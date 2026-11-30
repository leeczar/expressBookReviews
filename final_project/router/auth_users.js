
const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

// Check whether a username already exists
const isValid = (username) => {
    return users.some(user => user.username === username);
};

// Validate username and password
const authenticatedUser = (username, password) => {
    return users.some(user =>
        user.username === username &&
        user.password === password
    );
};

// Task 7: Login as a registered user
regd_users.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password are required."
        });
    }

    if (authenticatedUser(username, password)) {
        const accessToken = jwt.sign(
            { username: username },
            "access",
            { expiresIn: "1h" }
        );

        req.session.authorization = {
            accessToken,
            username
        };

        return res.status(200).json({
            message: "Customer successfully logged in."
        });
    }

    return res.status(401).json({
        message: "Invalid username or password."
    });
});

// Task 8: Add or modify a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
    const isbn = req.params.isbn;
    const review = req.query.review;
    const username = req.user.username;

    if (!Object.prototype.hasOwnProperty.call(books, isbn)) {
        return res.status(404).json({
            message: "Book not found."
        });
    }

    if (typeof review !== "string" || !review.trim()) {
        return res.status(400).json({
            message: "Review is required."
        });
    }

    const existingReview = Object.prototype.hasOwnProperty.call(
        books[isbn].reviews, username
    );

    Object.defineProperty(books[isbn].reviews, username, {
        value: review,
        writable: true,
        enumerable: true,
        configurable: true
    });

    return res.status(200).json({
        message: existingReview
            ? "Review successfully modified."
            : "Review successfully added.",
        reviews: books[isbn].reviews
    });
});

// Task 9: Delete the authenticated user's own review
regd_users.delete("/auth/review/:isbn", (req, res) => {
    const isbn = req.params.isbn;
    const username = req.user.username;

    if (!Object.prototype.hasOwnProperty.call(books, isbn)) {
        return res.status(404).json({
            message: "Book not found."
        });
    }

    if (!Object.prototype.hasOwnProperty.call(
        books[isbn].reviews, username
    )) {
        return res.status(404).json({
            message: "No review found for this user."
        });
    }

    delete books[isbn].reviews[username];

    return res.status(200).json({
        message: "Review successfully deleted.",
        reviews: books[isbn].reviews
    });
});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
