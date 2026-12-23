const mongoose = require('mongoose');

const RestaurantSchema = new mongoose.Schema({
    _id: { type: String, default: () => new mongoose.Types.ObjectId().toString() },
    name: String,
    city_name: String,
    city: Number,
    area: Number,
    locality: String,
    thumb: String,
    cost: Number,
    address: String,
    contact_number: String,
    type: [{ _id: false, mealtype: Number, name: String }],
    cuisine: [{ _id: false, cuisine: Number, name: String }]
}, { versionKey: false });

module.exports = mongoose.model('restaurant', RestaurantSchema, 'restaurant');
