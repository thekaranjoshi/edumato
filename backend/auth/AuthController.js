const express = require('express');
const rateLimit = require('express-rate-limit');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const config = require('../config');
const { requireAuth, requireAdmin } = require('./middleware');
const v = require('./validate');
const User = require('./UserSchema');
const City = require('./CitySchema');
const Cuisine = require('./CuisineSchema');
const Mealtype = require('./MealtypeSchema');
const Restaurant = require('./RestaurantSchema');
const Order = require('./OrderSchema');
const nextSequence = require('./CounterSchema');

const router = express.Router();

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: config.authRateLimit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: 'Too many attempts. Please try again later.'
});

// Compared against when the email is unknown, so both cases take the same time
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 12);

const publicUser = (user) => ({ _id: user._id, name: user.name, email: user.email, role: user.role });

//Register User
router.post('/register', authLimiter, async (req, res) => {
    const body = req.body || {};
    const name = v.text(body.name, 2, 60);
    const email = v.email(body.email);
    const password = v.password(body.password);
    if (!name || !email || !password) {
        return res.status(400).send('Enter a name, a valid email and a password of 8 to 72 characters');
    }
    try {
        // The role is never taken from the request. Admins are made with "npm run create-admin".
        await User.create({ name, email, password: await bcrypt.hash(password, 12), role: 'User' });
    } catch (err) {
        if (err.code === 11000) return res.status(409).send('That email is already registered');
        throw err;
    }
    res.status(201).send('Registration Successful');
});

//Login User
router.post('/login', authLimiter, async (req, res) => {
    const body = req.body || {};
    const email = v.email(body.email);
    const password = v.password(body.password);
    if (!email || !password) return res.status(400).send('Enter your email and password');

    const user = await User.findOne({ email });
    const passIsValid = await bcrypt.compare(password, user ? user.password : DUMMY_HASH);
    if (!user || !passIsValid) return res.status(401).send('Wrong email or password');

    const token = jwt.sign({ id: user.id }, config.jwtSecret, { algorithm: 'HS256', expiresIn: '1d' });
    res.send({ auth: true, token, user: publicUser(user) });
});

//Get User info
router.get('/userInfo', requireAuth, (req, res) => {
    res.send(publicUser(req.user));
});

//List all users (admin only, never includes password hashes)
router.get('/users', requireAuth, requireAdmin, async (req, res) => {
    const users = await User.find({}, { password: 0 });
    res.send(users);
});

//Place a booking
router.post('/placeorder', requireAuth, async (req, res) => {
    const body = req.body || {};
    const restId = v.id(body.rest_id);
    const phone = v.phone(body.phone);
    const address = v.text(body.address, 5, 200);
    const person = v.integer(body.person, 1, 4);
    if (!restId || !phone || !address || !person) {
        return res.status(400).send('Enter a phone number, an address and 1 to 4 persons');
    }
    const restaurant = await Restaurant.findById(restId);
    if (!restaurant) return res.status(404).send('Restaurant not found');

    // Order number, customer and restaurant name are decided by the server
    const order = await Order.create({
        _id: await nextSequence('orders'),
        userId: req.user.id,
        rest_id: restaurant.id,
        rest_name: restaurant.name,
        name: req.user.name,
        phone,
        address,
        person
    });
    res.status(201).send(order);
});

//Orders: users see their own, admins see all
router.get('/orders', requireAuth, async (req, res) => {
    const query = req.user.role === 'admin' ? {} : { userId: req.user.id };
    const orders = await Order.find(query, { userId: 0 }).sort({ _id: -1 });
    res.send(orders);
});

//City List
router.get(['/location', '/city'], async (req, res) => {
    res.send(await City.find({}).sort({ _id: 1 }));
});

//Meal Type
router.get('/mealtype', async (req, res) => {
    res.send(await Mealtype.find({}).sort({ mealtype: 1 }));
});

//Cusine
router.get('/cuisine', async (req, res) => {
    res.send(await Cuisine.find({}).sort({ cuisine: 1 }));
});

//Restaurant
router.get('/restaurant', async (req, res) => {
    const query = {};
    const city = v.integer(req.query.city, 1, 100000);
    const mealtype = v.integer(req.query.mealtype, 1, 100000);
    if (city) query.city = city;
    if (mealtype) query['type.mealtype'] = mealtype;
    res.send(await Restaurant.find(query).sort({ name: 1 }));
});

router.get('/restaurantDetails/:id', async (req, res) => {
    const id = v.id(req.params.id);
    res.send(id ? await Restaurant.find({ _id: id }) : []);
});

////////////////////////Listing Page Api//////////////
// Filters can be combined: ?city=1&cuisine=3&lcost=100&hcost=300&sort=1
router.get('/restaurantlist/:mealtype', async (req, res) => {
    const mealtype = v.integer(req.params.mealtype, 1, 100000);
    if (!mealtype) return res.send([]);

    const query = { 'type.mealtype': mealtype };
    const city = v.integer(req.query.city, 1, 100000);
    const cuisine = v.integer(req.query.cuisine, 1, 100000);
    const lcost = v.integer(req.query.lcost, 0, 1000000);
    const hcost = v.integer(req.query.hcost, 0, 1000000);
    if (city) query.city = city;
    if (cuisine) query['cuisine.cuisine'] = cuisine;
    if (lcost !== null && hcost !== null) query.cost = { $gte: lcost, $lte: hcost };

    const sort = { cost: req.query.sort === '1' ? 1 : -1 };
    res.send(await Restaurant.find(query).sort(sort));
});

//adding new restaurant (admin only)
router.post('/addrestaurant', requireAuth, requireAdmin, async (req, res) => {
    const body = req.body || {};
    const type = body.type || {};
    const cuisine = body.cuisine || {};
    const restaurant = {
        name: v.text(body.name, 2, 80),
        city_name: v.text(body.city_name, 2, 60),
        city: v.integer(body.city, 1, 100000),
        area: v.integer(body.area, 1, 100000),
        locality: v.text(body.locality, 2, 100),
        thumb: v.imagePath(body.thumb),
        cost: v.integer(body.cost, 1, 1000000),
        address: v.text(body.address, 5, 200),
        contact_number: v.phone(body.contact_number),
        type: [{ mealtype: v.integer(type.mealtype, 1, 100000), name: v.text(type.name, 2, 40) }],
        cuisine: [{ cuisine: v.integer(cuisine.cuisine, 1, 100000), name: v.text(cuisine.name, 2, 40) }]
    };
    const values = [...Object.values(restaurant), restaurant.type[0].mealtype, restaurant.type[0].name,
        restaurant.cuisine[0].cuisine, restaurant.cuisine[0].name];
    if (values.includes(null)) return res.status(400).send('Some restaurant fields are missing or invalid');

    await Restaurant.create(restaurant);
    res.status(201).send('Restaurant added Successfully');
});

//adding new city (admin only)
router.post('/addcity', requireAuth, requireAdmin, async (req, res) => {
    const body = req.body || {};
    const city = {
        name: v.text(body.name, 2, 80),
        city_name: v.text(body.city_name, 2, 60),
        city: v.integer(body.city, 1, 100000),
        area: v.integer(body.area, 1, 100000),
        country_name: v.text(body.country_name, 2, 60)
    };
    if (Object.values(city).includes(null)) return res.status(400).send('Fill in every field. Codes are numbers.');

    await City.create({ _id: await nextSequence('city', City), ...city });
    res.status(201).send('City added Successfully');
});

module.exports = router;
