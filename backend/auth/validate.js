// Small input checks. Each returns the cleaned value, or null when the input is not acceptable.
// Requiring real strings also blocks MongoDB operator injection such as {"$ne": null}.

const text = (value, min, max) => {
    if (typeof value !== 'string') return null;
    const s = value.trim();
    return s.length >= min && s.length <= max ? s : null;
};

const email = (value) => {
    const s = text(value, 5, 120);
    return s && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? s.toLowerCase() : null;
};

// bcrypt only uses the first 72 bytes
const password = (value) =>
    typeof value === 'string' && value.length >= 8 && Buffer.byteLength(value) <= 72 ? value : null;

const integer = (value, min, max) => {
    if (typeof value !== 'number' && typeof value !== 'string') return null;
    if (value === '') return null;
    const n = Number(value);
    return Number.isInteger(n) && n >= min && n <= max ? n : null;
};

const phone = (value) => {
    const s = text(value, 7, 20);
    return s && /^\+?[0-9 -]+$/.test(s) && s.replace(/\D/g, '').length >= 7 ? s : null;
};

const id = (value) => (typeof value === 'string' && /^[a-zA-Z0-9]{1,40}$/.test(value) ? value : null);

const imagePath = (value) => {
    const s = text(value, 1, 300);
    return s && /^(https:\/\/|images\/)[^\s"'<>]+$/.test(s) ? s : null;
};

module.exports = { text, email, password, integer, phone, id, imagePath };
