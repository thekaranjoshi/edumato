const mongoose = require('mongoose');

const Counter = mongoose.model('counter', new mongoose.Schema({ _id: String, value: Number }), 'counters');

// Returns 1, 2, 3 ... for the given name. Pass a model to start after its highest existing _id.
module.exports = async function nextSequence(name, Model) {
    if (Model) {
        const last = await Model.findOne({}, { _id: 1 }).sort({ _id: -1 });
        await Counter.updateOne({ _id: name }, { $max: { value: last ? last._id : 0 } }, { upsert: true });
    }
    const counter = await Counter.findOneAndUpdate(
        { _id: name },
        { $inc: { value: 1 } },
        { returnDocument: 'after', upsert: true }
    );
    return counter.value;
};
