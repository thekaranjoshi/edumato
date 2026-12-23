const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const config = require('./config');
const connect = require('./db');
const AuthController = require('./auth/AuthController');

const app = express();

app.use(helmet());
app.use(cors({ origin: config.clientOrigins }));
app.use(express.json({ limit: '10kb' }));
app.use('/', AuthController);

app.use((req, res) => res.status(404).send('Not found'));

// Never send stack traces or database errors to the client
app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    const status = err.status && err.status < 500 ? err.status : 500;
    if (status === 500) console.error(err);
    res.status(status).send(status === 500 ? 'Something went wrong' : 'Bad request');
});

connect(config.mongoUri)
    .then(() => {
        app.listen(config.port, () => {
            console.log(`Server is running on port ${config.port}`);
        });
    })
    .catch((err) => {
        console.error('Could not connect to MongoDB:', err.message);
        process.exit(1);
    });
