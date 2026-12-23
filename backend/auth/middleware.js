const jwt = require('jsonwebtoken');
const config = require('../config');
const User = require('./UserSchema');

async function requireAuth(req, res, next) {
    const token = req.headers['x-access-token'];
    if (!token) return res.status(401).send({ auth: false, message: 'Please log in' });

    let data;
    try {
        data = jwt.verify(token, config.jwtSecret, { algorithms: ['HS256'] });
    } catch (err) {
        return res.status(401).send({ auth: false, message: 'Session expired, please log in again' });
    }

    // Read the user (and role) from the database, not from the token
    const user = await User.findById(data.id);
    if (!user) return res.status(401).send({ auth: false, message: 'Please log in' });
    req.user = user;
    next();
}

function requireAdmin(req, res, next) {
    if (req.user.role !== 'admin') return res.status(403).send({ message: 'Admins only' });
    next();
}

module.exports = { requireAuth, requireAdmin };
