var mongoose = require('mongoose');

var MealtypeSchema = new mongoose.Schema({
    name:String,
    mealtype:Number
})

mongoose.model('mealtype',MealtypeSchema)
module.exports = mongoose.model('mealtype')