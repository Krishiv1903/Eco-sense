const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const pickupSchema = new Schema({
    username: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
    time: {
        type: String,
        required: true
    },
    wasteType: {
        type: String,
        required: true
    },
    approxWeight: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Pending', 'Completed', 'Cancelled'],
        default: 'Pending'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Pickup = mongoose.model("Pickup", pickupSchema);
module.exports = Pickup;
