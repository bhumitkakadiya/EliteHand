const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    icon: String,
    description: String,
    category: String
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);