const express = require('express');
const { getAllUsers, addUser, updateUser, deleteUser, fetchPaginatedData } = require('./controllers/userControllers');
const app = express();

// CORS middleware
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

app.use(express.json());

app.get('/api/v1/users', getAllUsers);
app.post('/api/v1/users', addUser);
app.put('/api/v1/users/:id', updateUser);
app.delete('/api/v1/users/:id', deleteUser);

app.get('/api/v1/users/:page/:limit',fetchPaginatedData)






module.exports = app;