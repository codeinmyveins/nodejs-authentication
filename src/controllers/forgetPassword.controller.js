const crypto = require('crypto');
const ForgetPassword = require('../models/ForgetPassword.model.js');
const User = require('../models/User.model.js');
const resetPasswordTemplate = require('../templates/resetPassword.template.js')
const sendEmail = require('../utils/emailSender.utils.js')

const ForgetPasswordController = async (req,res) => {
    try{
        const {email} = req.body;
        
        if(!email){
            return res.status(400).json({msg:"email required"})
        }
        
        const user = await User.findOne({email})
        console.log(user)
        if (!user){
            return res.status(404).json({msg:"If account exists, reset email sent."});
        }

        await ForgetPassword.deleteMany({
            userId: user._id
        });

        const rawToken = crypto.randomBytes(32).toString('hex');
        const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
        await ForgetPassword.create({
            userId: user._id,
            forgetPasswordTokenHash: tokenHash,
            expiresAt: Date.now() + 60 * 60 * 1000 // 1 hour
        })

        // send link
        const resetPasswordVerificationLink = `http://localhost${process.env.PORT}/reset-password/${rawToken}`;
        console.log(resetPasswordVerificationLink)
        await sendEmail({
            from: process.env.EMAIL_USER,
            to: user.email,
            subject: 'Password reset link',
            html: resetPasswordTemplate(resetPasswordVerificationLink)
        });
        return res.status(200).json({msg:"Check email to reset password"});
    }
    catch(error){
        return res.status(500).json({msg:"Internal Server Error "+error});
    }
};

module.exports = ForgetPasswordController;