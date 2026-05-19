const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const Session = require('../models/Session.model.js');
const User = require('../models/User.model.js');
// const refreshTokens = require('../config/refreshToken.store.js')

const refreshTokenController = async (req, res) => {
    const storedRefreshToken = req.cookies.refreshToken;
    if (!storedRefreshToken) {
        return res.status(401).json({"msg":"no refresh token found, please login to access this resource."});
    };
    
    // check if token exists in db
    // const session = Session.findOne({refreshTokenHash})
    // if (!tokenExists){
    //     return res.status(401).json({"msg":"Refresh token invoked !"})
    // }
    
    try {
        // verify old token
        const decoded = jwt.verify(storedRefreshToken, process.env.REFRESH_TOKEN_SECRET);
        // check if user exists
        const user = await User.findById(decoded.userId);

        if (!user) {
            return res.status(404).json({
                msg: 'User not found'
            });
}

        const session = await Session.findById(decoded.sessionId);
        if (!session || session.isRevoked || session.expiresAt < new Date() ) {
            return res.status(401).json({"msg":"Refresh token revoked !"});
        }

        const isMatch = await bcrypt.compare(storedRefreshToken, session.refreshTokenHash);
        if(!isMatch){
            return res.status(401).json({"msg":"Refresh token revoked !"}) // possible token reuse attack so revoke all tokens for this session if you want to be more secure and it is done in actual production applications
        }

        const newAccessToken = jwt.sign({userId:user._id, roles: user.roles}, process.env.JWT_SECRET, {expiresIn: '15m'});
        
        //CREATE NEW REFRESH TOKEN
        const newRefreshToken = jwt.sign({userId:decoded.userId, sessionId:decoded.sessionId}, process.env.REFRESH_TOKEN_SECRET,{expiresIn : "7d"})
        // update refresh token in db
        session.refreshTokenHash = await bcrypt.hash(newRefreshToken, 10);
        await session.save();
        
        return res
        .cookie("accessToken",newAccessToken,{
            httpOnly: true,
            sameSite: "strict",
            secure: false, // set to true in production
            maxAge: 15 * 60 * 1000
        })
        .cookie("refreshToken", 
            newRefreshToken, 
            {httpOnly:true,
            secure:false,
            sameSite:"strict", 
            maxAge: 7 * 24 * 60 * 60 * 1000
            })
        
        .status(200)
        .json({"msg":"Tokens Refreshed !"});
    }
    catch(error){
        return res.status(401).json(({"msg":"invalid refresh token"}));
    }
};

module.exports = refreshTokenController;