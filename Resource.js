
const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['Rights', 'Schemes', 'Helplines', 'Organizations']
    },
    description: {
        type: String,
        required: true
    },
    contact: {
        type: String,
        default: ''
    },
    link: {
        type: String,
        default: ''
    }
}, { timestamps: true });

module.exports = mongoose.model('Resource', resourceSchema);
