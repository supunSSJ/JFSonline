const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Dummy Auth Endpoint
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    if (email === 'admin@jfs.com' && password === 'password') {
        res.json({ token: 'dummy-jwt-token', user: { name: 'Admin', role: 'Admin' } });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
});

// Dummy Products Endpoint
app.get('/api/products', (req, res) => {
    res.json([
        { id: 1, name: 'Apple', price: 1.5, sku: 'APL001' },
        { id: 2, name: 'Milk', price: 2.0, sku: 'MLK002' }
    ]);
});

app.get('/', (req, res) => {
    res.send('JFS Online API Server is running.');
});

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server listening at http://localhost:${port}`);
    });
}

module.exports = app;
