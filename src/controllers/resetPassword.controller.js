const crypto = require('crypto')
const bcrypt = require('bcrypt')
const ForgetPassword = require('../models/ForgetPassword.model')
const User = require('../models/User.model')

const resetPasswordController = async (req,res) => {
    const token = req.params.resetToken;
    const {newPassword} = req.body;
    console.log(`token:${token}, newPassword:${newPassword}`)
    if (!token || !newPassword){
        return res.status(403).json({msg:"token and new password required"})
    }

    const tokenHash = crypto.createHash('sha256').update(token).digest('hex')
    const userId = await ForgetPassword.findOne({
        forgetPasswordTokenHash: tokenHash,
        expiresAt: {$gt: Date.now()}
    }, {userId: 1}); 
    console.log(userId);
    if (!userId) {
        return res.status(400).json({msg:"invalid token"})
    }

    const newPasswordHash = await bcrypt.hash(newPassword, 10);
    console.log(newPasswordHash)
    await User.findByIdAndUpdate(userId.userId,{
        hashPassword: newPasswordHash
    });
    
    await ForgetPassword.deleteOne({
        _id: resetDoc._id
    });

    await Session.updateMany(
        { userId: userId.userId },
        { isRevoked: true }
    );
    
    return res.status(200).json({msg:"password reset successfully !"})
}

module.exports = resetPasswordController;