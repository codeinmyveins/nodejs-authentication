const mongoose = require('mongoose')

const otpSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    phone:{
        type: String,
        required: true
    },
    otpHash: {
        type: String,
        required: true
    },
    purpose:{
        type: String,
        required: true,
        default: ['otp']
    },
    attemps:{
        type: Number,
        required: true
    },
    isUsed:{
        type: Boolean,
        required: true
    },
    expiresAt: {
        type: Date,
        required: true,
        expires: 0
    }
}, {timestamps: true});

module.exports = mongoose.model('OtpModel',otpSchema);