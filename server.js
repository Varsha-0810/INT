/*const express = require('express');
const app = express();

app.use(express.json());

const cors = require('cors');
app.use(cors());

const users = [];

app.post('/register', (req, res) => {
    const { username, password } = req.body;
    
    users.push({ username, password });
    
    res.json({ message: 'User registered successfully' });
});

// ADD THIS ROUTE to see all users
app.get('/users', (req, res) => {
    res.json({ users: users });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
}); */ 




/*const express = require('express');
const app = express();
const PORT = 5000;

const cors = require('cors');
app.use(cors());

app.get('/api/calc/:operation', (req, res) => {
    const { operation } = req.params;
    const { num1, num2 } = req.query;

    // Check if parameters are missing
    if (num1 === undefined || num2 === undefined) {
        return res.status(400).json({
            error: 'Missing parameters. Please provide both num1 and num2.'
        });
    }

    // Convert to numbers
    const number1 = parseFloat(num1);
    const number2 = parseFloat(num2);

    // Check if parameters are valid numbers
    if (isNaN(number1) || isNaN(number2)) {
        return res.status(400).json({
            error: 'Invalid parameters. num1 and num2 must be valid numbers.'
        });
    }

    let result;

    // Perform calculation based on operation
    switch (operation) {
        case 'add':
            result = number1 + number2;
            break;
        case 'subtract':
            result = number1 - number2;
            break;
        case 'multiply':
            result = number1 * number2;
            break;
        case 'divide':
            if (number2 === 0) {
                return res.status(400).json({
                    error: 'Division by zero is not allowed.'
                });
            }
            result = number1 / number2;
            break;
        default:
            return res.status(400).json({
                error: 'Invalid operation. Use add, subtract, multiply, or divide.'
            });
    }

    res.json({
        operation,
        num1: number1,
        num2: number2,
        result
    });
});

app.listen(PORT, () => {
    console.log(`Calculator API running on http://localhost:${PORT}`);
});*/




/*const express = require('express');
const app = express();
const PORT = 5000;

const cors = require('cors');
app.use(cors());

// Greet route
app.get('/greet/:name', (req, res) => {
    const name = req.params.name;
    const title = req.query.title;
    
    let greeting = `Hello, ${name}`;
    
    if (title) {
        greeting = `Hello, ${title} ${name}`;
    }
    
    res.json({ greeting });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});*/





/*const express = require('express');
const app = express();
const PORT = 5000;

// Middleware to parse JSON bodies
app.use(express.json());

const cors = require('cors');
app.use(cors());

// In-memory product catalogue
let products = [
    { id: 1, name: 'Laptop', category: 'Electronics', price: 999.99 },
    { id: 2, name: 'Desk Chair', category: 'Furniture', price: 149.99 }
];

// GET /products/:id - Retrieve a single product by ID
app.get('/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json(product);
});

// POST /products - Add a new product from JSON body
app.post('/products', (req, res) => {
    const { id, name, category, price } = req.body;
    
    // Check if all required fields are present
    if (!id || !name || !category || !price) {
        return res.status(400).json({ error: 'Missing required fields: id, name, category, price' });
    }
    
    // Check if product ID already exists
    if (products.find(p => p.id === id)) {
        return res.status(400).json({ error: 'Product ID already exists' });
    }
    
    const newProduct = { id, name, category, price };
    products.push(newProduct);
    
    res.status(201).json(newProduct);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});*/






const express = require('express');
const app = express();
const PORT = 5000;

const cors = require('cors');
app.use(cors());

// Middleware to log incoming requests
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    next();
});

// GET /info route
app.get('/info', (req, res) => {
    res.json({ message: "Server Information Route Accessed" });
});

// GET /status route
app.get('/status', (req, res) => {
    res.json({ 
        status: "Server is running",
        timestamp: new Date().toISOString()
    });
});

// Handle all other undefined routes - 404 error
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

