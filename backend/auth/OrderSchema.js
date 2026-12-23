const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    _id: Number,
    userId: { type: String, index: true },
    rest_id: String,
    rest_name: String,
    name: String,
    phone: String,
    address: String,
    person: Number,
    status: { type: String, default: 'Placed' }
}, { versionKey: false, timestamps: true });

module.exports = mongoose.model('orders', OrderSchema, 'orders');
