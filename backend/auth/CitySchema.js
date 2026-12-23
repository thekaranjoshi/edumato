const mongoose = require('mongoose');

const CitySchema = new mongoose.Schema({
    _id: Number,
    name: String,
    city_name: String,
    city: Number,
    area: Number,
    country_name: String
}, { versionKey: false });

module.exports = mongoose.model('city', CitySchema, 'city');
