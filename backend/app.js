const express = require('express');
const app = express();
const cors = require('cors');
const db = require('./db');
const port = 8900;

app.use(cors());

var AuthController = require('./auth/AuthController');
app.use('/', AuthController);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})