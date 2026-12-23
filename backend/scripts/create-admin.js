// Creates an admin account, or makes an existing account an admin.
// Asks for email and password, or reads ADMIN_EMAIL and ADMIN_PASSWORD.
const readline = require('readline');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connect = require('../db');
const User = require('../auth/UserSchema');
const v = require('../auth/validate');

// One interface for both questions, so piped input is not lost between them
async function askCredentials() {
    let email = process.env.ADMIN_EMAIL;
    let password = process.env.ADMIN_PASSWORD;
    if (email && password) return { email, password };

    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    const lines = rl[Symbol.asyncIterator]();
    const ask = async (question) => (await lines.next()).value || '';
    if (!email) {
        process.stdout.write('Admin email: ');
        email = await ask();
    }
    if (!password) {
        process.stdout.write('Password (8+ characters): ');
        rl._writeToOutput = () => {}; // do not echo the password
        password = await ask();
        process.stdout.write('\n');
    }
    rl.close();
    return { email, password };
}

async function main() {
    const input = await askCredentials();
    const email = v.email(input.email);
    const password = v.password(input.password);
    if (!email || !password) throw new Error('Need a valid email and a password of 8 to 72 characters');

    await connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/edumato');
    await User.updateOne(
        { email },
        { $set: { password: await bcrypt.hash(password, 12), role: 'admin' }, $setOnInsert: { name: 'Admin' } },
        { upsert: true }
    );
    console.log(`${email} is now an admin`);
}

main()
    .catch((err) => {
        console.error(err.message);
        process.exitCode = 1;
    })
    .finally(() => mongoose.disconnect());
