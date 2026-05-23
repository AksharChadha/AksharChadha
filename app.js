// Student Name: Akshar Chadha
// Student ID: 1233932702 
// Date: 05/23/2026

const express = require('express');
const loggerMiddleware = require('./loggerMiddleware');

const app = express();
const PORT = 3000;

// Use custom logger middleware
app.use(loggerMiddleware);

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to the Node.js Middleware Lab!');
});

// About route
app.get('/about', (req, res) => {
    res.send('This page demonstrates Express.js middleware integration.');
});

// Contact route
app.get('/contact', (req, res) => {
    res.send('Contact page for testing middleware.');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});