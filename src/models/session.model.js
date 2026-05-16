const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    refreshTokenHash: {
        type: String,
        required: true
    },

    userAgent: {
        type: String,
        default: 'Unknown Device'
    },

    ipAddress: {
        type: String,
        default: 'Unknown IP'
    },

    isRevoked: {
        type: Boolean,
        default: false
    },

    expiresAt: {
        type: Date,
        required: true
    }

}, { timestamps: true });

sessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const Session = mongoose.model('Session', sessionSchema);

module.exports = Session;