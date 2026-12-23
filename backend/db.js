const mongoose = require('mongoose');

module.exports = (uri) => mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
