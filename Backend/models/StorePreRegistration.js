const mongoose = require('mongoose');

const storePreRegistrationSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, 'Email daxil edilməlidir'],
        trim: true,
        lowercase: true,
        index: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },
    ip: {
        type: String,
        default: ''
    },
    status: {
        type: String,
        enum: ['pending', 'notified', 'registered'],
        default: 'pending'
    },
    notifiedAt: {
        type: Date,
        default: null
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('StorePreRegistration', storePreRegistrationSchema);
