const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        unique: true,
        sparse: true
    },

    phone: {
        type: String,
        unique: true,
        required: true
    },

    password: {
        type: String,
        required: true
    },

    city: String,
    address: String,
    profilePic: String,

    role: {
        type: String,
        enum: ['user', 'worker', 'admin'],
        default: 'user'
    },

    serviceType: String,
    experience: Number,
    pricePerHour: Number,
    description: String,

    availability: {
        type: Boolean,
        default: true
    },

    isVerified: {
        type: Boolean,
        default: false
    },

    rating: {
        type: Number,
        default: 0
    },

    totalReviews: {
        type: Number,
        default: 0
    }

}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);