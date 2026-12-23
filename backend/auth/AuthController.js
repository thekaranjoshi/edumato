const express = require('express');
const router = express.Router();
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const config = require('../config');
const User = require('./UserSchema');
const city = require('./CitySchema');
//const Cuisine = require('./CuisineSchema');
//const Mealtype = require('./MealtypeSchema');
const Restaurant = require('./RestaurantSchema');
const Order = require('./OrderSchema');

const mongo = require('mongodb');
const CitySchema = require('./CitySchema');
const MongoClient = mongo.MongoClient;
const mongoUrl = "mongodb://localhost:27017";

router.use(bodyParser.urlencoded({extended:true}));
router.use(bodyParser.json());

//Register User
router.post('/register',(req,res) => {
    var hashedpassword = bcrypt.hashSync(req.body.password,8);
    User.create({
        name:req.body.name,
        email:req.body.email,
        password:hashedpassword,
        role: req.body.role ?req.body.role :'User'
    },(err,result) => {
        if(err) return res.status(500).send('There is a problem in registration');
        res.setHeader('Access-Control-Allow-Origin','*')
        res.setHeader('Access-Control-Allow-Headers','Origin, X-Requested-With,Content-Type,Accept')
        res.status(200).send('Registration Successful')
    })
})

//Login User
router.post('/login',(req,res) => {
    User.findOne({email:req.body.email},(err,user) =>{
        if(err) return res.status(500).send('There is a problem in login');
        if(!user) return res.status(403).send('No User Found register first')
        if(user.role=="admin"){
            const passIsValid = bcrypt.compareSync(req.body.password,user.password)
            if(!passIsValid) return res.status(401).send('Invalid Password')
            var token = jwt.sign({id:user._id},config.secert,{expiresIn:86400});
            res.send({auth:true,token:token,user:user})
        }
        else{
            const passIsValid = bcrypt.compareSync(req.body.password,user.password)
            if(!passIsValid) return res.status(401).send('Invalid Password')
            var token = jwt.sign({id:user._id},config.secert,{expiresIn:86400});
            res.send({auth:true,token:token,user:user})
        }
    })
})


//Get User info
router.get('/userInfo',(req,res) => {
    var token = req.headers['x-access-token']
    if(!token) res.send({auth:false,token:'No Token Provided'})
    jwt.verify(token,config.secert,(err,data) => {
        if(err) return res.status(500).send({auth:false,token:'Invalid Token Provided'});
        User.findById(data.id,{password:0},(err,user) => {
            if(err) return res.status(500).send({auth:false,token:'err fetching user'});
            res.send(user)
        })
    })
})

//List all users
router.get('/users',(req,res) => {
    User.find({},(err,user) => {
        if(err) throw err;
        res.send(user);
    })
})

//place order
router.post('/placeorder',(req,res)=>{
    Order.create({
        _id:req.body._id,
        rest_id:req.body.rest_id,
        name:req.body.name,
        phone:req.body.phone,
        address:req.body.address,
        person:req.body.person
    },(err,result)=>{
        if(err) return res.status(500).send('There is a problem in placing order');
        res.send('Ordered Successfully')
    })
})

/*
//City List
router.get('/location',(req,res) => {
    city.find({},(err,city) => {
        if(err) throw err;
        res.send(city);
    })
})

//Cuisine
router.get('/cuisine',(req,res) => {
    Cuisine.find({},(err,user) => {
        if(err) throw err;
        res.send(user);
    })
})

//Meal Type
router.get('/mealtype',(req,res) => {
    Mealtype.find({},(err,user) => {
        if(err) throw err;
        res.send(user);
    })
})

//Restaurant
router.get('/restaurant',(req,res) => {
    var query = {};
    if(req.query.city && req.query.mealtype){
        query={city:req.query.city,"type.mealtype":req.query.mealtype}
    }
    else if(req.query.city){
        query={city:req.query.city}
    }
    else if(req.query.mealtype){
        query={"type.mealtype":req.query.mealtype}
    }
    Restaurant.find(query,(err,result) => {
        if(err) throw err;
        res.send(result);
    })
})

router.get('/restaurantDetails/:id',(req,res) => {
    console.log(req.params.id)
    var query = {_id:req.params.id}
    Restaurant.find(query,(err,result) => {
        if(err) throw err;
        res.send(result);
    })
});

////////////////////////Listing Page Api//////////////
router.get('/restaurantlist/:mealtype', (req,res) => {
    var query = {"type.mealtype":req.params.mealtype};
    var sort = {cost:-1}
    if(req.query.city && req.query.sort){
        query={"type.mealtype":req.params.mealtype,"city":req.query.city}
        sort = {cost:Number(req.query.sort)}
    }else if(req.query.cuisine  && req.query.sort){
        query={"type.mealtype":req.params.mealtype,"Cuisine.cuisine":(req.query.cuisine)}
        sort = {cost:Number(req.query.sort)}
    }else if(req.query.lcost && req.query.hcost && req.query.sort){
        query={"type.mealtype":req.params.mealtype,"cost":{$lt:parseInt(req.query.lcost),$gt:parseInt(req.query.hcost)} }
        sort = {cost:Number(req.query.sort)}
    }else if(req.query.city){
        query={"type.mealtype":req.params.mealtype,"city":req.query.city}
    }else if(req.query.cuisine){
        query={"type.mealtype":req.params.mealtype,"Cuisine.cuisine":(req.query.cuisine)}
    }else if(req.query.lcost && req.query.hcost){
        query={"type.mealtype":req.params.mealtype,"cost":{$lt:parseInt(req.query.lcost),$gt:parseInt(req.query.hcost)} }
    }
    Restaurant.find(query,(err,result) => {
        if(err) throw err;
        res.send(result);
    })
});
*/

//Orders
router.get('/orders',(req,res) => {
    Order.find({},(err,user) => {
        if(err) throw err;
        res.send(user);
    })
})

//City List
router.get('/location',(req,res) => {
    db.collection('city').find({}).toArray((err,result) => {
        if(err) throw err;
        res.send(result)
    })
})

router.get('/city',(req,res) => {
    city.find({},(err,user) => {
        if(err) throw err;
        res.send(user);
    })
})

//Meal Type
router.get('/mealtype',(req,res) => {
    db.collection('mealtype').find({}).toArray((err,result) =>{
        if(err) throw err;
        res.send(result)
    })
})

//Cusine
router.get('/cuisine',(req,res) => {
    db.collection('cuisine').find({}).toArray((err,result) =>{
        if(err) throw err;
        res.send(result)
    })
})

//Restaurant
router.get('/restaurant',(req,res) => {
    var query = {};
    if(req.query.city && req.query.mealtype){
        query={city:req.query.city,"type.mealtype":req.query.mealtype}
    }
    else if(req.query.city){
        query={city:req.query.city}
    }
    else if(req.query.mealtype){
        query={"type.mealtype":req.query.mealtype}
    }
    db.collection('restaurant').find(query).toArray((err,result) =>{
        if(err) throw err;
        res.send(result)
    })
})

router.get('/restaurantDetails/:id',(req,res) => {
    console.log(req.params.id)
    var query = {_id:req.params.id}
    db.collection('restaurant').find(query).toArray((err,result) =>{
        if(err) throw err;
        res.send(result)
    })
});

////////////////////////Listing Page Api//////////////
router.get('/restaurantlist/:mealtype', (req,res) => {
    var query = {"type.mealtype":req.params.mealtype};
    var sort = {cost:-1}
    if(req.query.city && req.query.sort){
        query={"type.mealtype":req.params.mealtype,"city":req.query.city}
        sort = {cost:Number(req.query.sort)}
    }else if(req.query.cuisine  && req.query.sort){
        query={"type.mealtype":req.params.mealtype,"Cuisine.cuisine":(req.query.cuisine)}
        sort = {cost:Number(req.query.sort)}
    }else if(req.query.lcost && req.query.hcost && req.query.sort){
        query={"type.mealtype":req.params.mealtype,"cost":{$lt:parseInt(req.query.lcost),$gt:parseInt(req.query.hcost)} }
        sort = {cost:Number(req.query.sort)}
    }else if(req.query.city){
        query={"type.mealtype":req.params.mealtype,"city":req.query.city}
    }else if(req.query.cuisine){
        query={"type.mealtype":req.params.mealtype,"Cuisine.cuisine":(req.query.cuisine)}
    }else if(req.query.lcost && req.query.hcost){
        query={"type.mealtype":req.params.mealtype,"cost":{$lt:parseInt(req.query.lcost),$gt:parseInt(req.query.hcost)} }
    }
    db.collection('restaurant').find(query).sort(sort).toArray((err,result) =>{
        if(err) throw err;
        res.send(result)
    })
});

//finding from user
router.get('/users/:username',(req,res) => {
    var query = {"email":req.params.username};
    db.collection('users').find(query).toArray((err,result) =>{
        if(err) throw err;
        res.send(result)
    })
});

MongoClient.connect(mongoUrl,{ useUnifiedTopology: true },(err,client) => {
    if(err) console.log(err);
    db = client.db('edumato');
})

//adding new restaurant
router.post('/addrestaurant',(req,res) => {
    Restaurant.create({
        name:req.body.name,
        city_name:req.body.city_name,
        city:req.body.city,
        area:req.body.area,
        locality:req.body.locality,
        thumb:req.body.thumb,
        cost:req.body.cost,
        adress:req.body.address,
        type:[{mealtype:req.body.type.mealtype,name:req.body.type.name}],
        cuisine:[{cuisine:req.body.cuisine.cuisine,name:req.body.cuisine.name}]
    },(err,result) => {
        if(err) return res.status(500).send('There is a problem in adding restaurant');
        res.status(200).send('Restaurant added Successfully')
    })
})

//adding new city
router.post('/addcity',(req,res) => {
    city.create({
        name:req.body.name,
        city_name:req.body.city_name,
        city:req.body.city,
        area:req.body.area,
        country:req.body.country
    },(err,result) => {
        if(err) return res.status(500).send('There is a problem in adding city');
        res.status(200).send('City added Successfully')
    })
})
module.exports = router;