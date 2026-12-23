// Loads the sample catalogue from ../database into MongoDB.
// Replaces the city, cuisine, mealtype and restaurant collections. Users and orders are not touched.
const mongoose = require('mongoose');
const connect = require('../db');

const collections = [
    ['city', require('../auth/CitySchema'), require('../../database/cities.json')],
    ['cuisine', require('../auth/CuisineSchema'), require('../../database/cuisines.json')],
    ['mealtype', require('../auth/MealtypeSchema'), require('../../database/mealtypes.json')],
    ['restaurant', require('../auth/RestaurantSchema'), require('../../database/restaurants.json')]
];

async function seed() {
    await connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/edumato');
    for (const [name, Model, rows] of collections) {
        await Model.deleteMany({});
        await Model.insertMany(rows);
        console.log(`${name}: ${rows.length} documents`);
    }
}

seed()
    .catch((err) => {
        console.error('Seeding failed:', err.message);
        process.exitCode = 1;
    })
    .finally(() => mongoose.disconnect());
