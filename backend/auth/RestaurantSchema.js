var mongoose = require('mongoose');

var RestaurantSchema = new mongoose.Schema({
    name:String,
    city_name:String,
    city:Number,
    area:Number,
    locality:String,
    thumb:String,
    cost:Number,
    adress:String,
    type:[{mealtype:Number,name:String}],
    cuisine:[{cuisine:Number,name:String}]
})

mongoose.model('restaurant',RestaurantSchema)
module.exports = mongoose.model('restaurant')