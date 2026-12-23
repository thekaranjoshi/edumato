const mongoose = require('mongoose');

const CuisineSchema = new mongoose.Schema({
    _id: Number,
    name: String,
    cuisine: Number
}, { versionKey: false });

module.exports = mongoose.model('cuisine', CuisineSchema, 'cuisine');
