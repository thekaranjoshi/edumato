var mongoose = require('mongoose');

var CitySchema = new mongoose.Schema({
    name:String,
    city_name:String,
    city:String,
    area:String,
    country_name:String
})

mongoose.model('city',CitySchema)
module.exports = mongoose.model('city')