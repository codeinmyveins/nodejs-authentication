const VerificationTokenModel = require('../models/VerificationToken.model.js');
const UserModel = require('../models/User.model.js');
const bcrypt = require('bcrypt');

const verifyEmail = async (req,res) => {
    try {
        const { token, userId } = req.query;
        
        if (!token || !userId) {
            return res.status(400).json({"msg":"Token and userId are required"});
        }

        const verificationToken = await VerificationTokenModel.findOne({
            userId
        });

        if (!verificationToken) {
            return res.status(400).json({"msg":"Invalid or expired token"});
        }

        const isValid = await bcrypt.compare(token, verificationToken.tokenHash);

        if (!isValid) {
            return res.status(400).json({"msg":"Invalid or expired token"});
        }

        // mark user as verified
        await UserModel.findByIdAndUpdate(userId, {
            isVerified: true,
            verifiedAt: new Date()
        });

        // delete the verification token
        await VerificationTokenModel.findByIdAndDelete(verificationToken._id);

        return res.status(200).json({"msg":"Email verified successfully"});

    } catch (error) {
        console.error(error);
        return res.status(500).json({"msg":"Internal Server Error"});
    }
};

module.exports = {
    verifyEmail     
};