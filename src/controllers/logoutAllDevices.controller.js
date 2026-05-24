const SessionModel = require('../models/Session.model.js')

const logoutAllDevicesController = async (req, res) => {
    try {
        // revoke all sessions of user except current session
        await SessionModel.updateMany(
            {
                userId: req.user.userId,
                _id:{
                    $ne: req.user.sessionId
                }
            },
            {isRevoked: true}
        );
        
        res.status(200).json({msg:"logged out from all devices"})
    } catch (error) {
        res.status(500).json({msg:"INTERNAL SERVER ERROR"})
    }
};

module.exports = logoutAllDevicesController; 