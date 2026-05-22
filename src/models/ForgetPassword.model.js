const mongoose = require('mongoose')

const forgetPasswordSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    forgetPasswordTokenHash: {
        type: String,
        required: true
    },
    expiresAt: {
        type: Date,
        required: true,
        expires: 0 // TTL (Time To Live)
    }
}, {timestamps: true});

const ForgetPassword = mongoose.model('ForgetPassword',forgetPasswordSchema);

module.exports = ForgetPassword;