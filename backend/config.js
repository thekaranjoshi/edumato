// All settings come from environment variables (see .env.example).
const jwtSecret = process.env.JWT_SECRET || '';

if (jwtSecret.length < 32) {
    console.error('JWT_SECRET is missing or shorter than 32 characters. Copy .env.example to .env and set it.');
    process.exit(1);
}

module.exports = {
    jwtSecret,
    mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/edumato',
    port: Number(process.env.PORT) || 8900,
    clientOrigins: (process.env.CLIENT_ORIGIN || 'http://localhost:3000').split(',').map((s) => s.trim()),
    authRateLimit: Number(process.env.AUTH_RATE_LIMIT) || 30
};
