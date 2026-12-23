const mongoose = require('mongoose');

const MealtypeSchema = new mongoose.Schema({
    _id: Number,
    name: String,
    mealtype: Number
}, { versionKey: false });

module.exports = mongoose.model('mealtype', MealtypeSchema, 'mealtype');
