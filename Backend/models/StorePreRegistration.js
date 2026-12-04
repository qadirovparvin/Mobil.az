const mongoose = require('mongoose');

// Hər bir bildiriş kanalının nəticəsi (email / admin email / SMS / WhatsApp)
const channelResultSchema = new mongoose.Schema({
    status: {
        type: String,
        enum: ['pending', 'sent', 'simulated', 'skipped', 'failed'],
        default: 'pending'
    },
    providerId: { type: String, default: '' },
    detail: { type: String, default: '' },
    sentAt: { type: Date, default: null }
}, { _id: false });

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
    // İstifadəçiyə təsdiq emaili REAL göndərildimi? (user-facing modal bu bayrağı göstərir)
    emailSent: {
        type: Boolean,
        default: false
    },
    notifiedAt: {
        type: Date,
        default: null
    },
    // 3 kanal üzrə bildiriş nəticələri: istifadəçi emaili, admin emaili, SMS, WhatsApp
    channels: {
        userEmail:  { type: channelResultSchema, default: () => ({}) },
        adminEmail: { type: channelResultSchema, default: () => ({}) },
        sms:        { type: channelResultSchema, default: () => ({}) },
        whatsapp:   { type: channelResultSchema, default: () => ({}) }
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('StorePreRegistration', storePreRegistrationSchema);
