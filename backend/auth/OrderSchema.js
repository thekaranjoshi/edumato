var mongoose = require('mongoose');

var OrderSchema = new mongoose.Schema({
    _id:Number,
    rest_id:String,
    name:String,
    phone:Number,
    address:String,
    person:Number
})

mongoose.model('orders',OrderSchema)
module.exports = mongoose.model('orders')