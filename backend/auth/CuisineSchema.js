var mongoose = require('mongoose');

var CuisineSchema = new mongoose.Schema({
    name:String,
    cuisine:Number
})

mongoose.model('cuisine',CuisineSchema)
module.exports = mongoose.model('cuisine')