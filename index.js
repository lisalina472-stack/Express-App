require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 1. JSON parsing middleware
app.use(express.json());

// 2. Bonus: Custom request logging middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} to ${req.url}`);
    next();
});

// 3. Serve static HTML page at GET /
app.use(express.static(path.join(__dirname, 'public')));

// 4. POST /user -> Accepts {name, email}; responds "Hello, [name]!"
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    // Error handling (400 for missing data)
    if (!name || !email) {
        return res.status(400).json({ 
            error: "Bad Request", 
            message: "Missing required fields: 'name' and 'email' are required." 
        });
    }

    res.send(`Hello, ${name}!`);
});

// 5. GET /user/:id -> "User [id] profile"
app.get('/user/:id', (req, res) => {
    res.send(`User ${req.params.id} profile`);
});

// Start server
app.listen(PORT, () => {
    console.log(` Server running on http://localhost:${PORT}`);
});