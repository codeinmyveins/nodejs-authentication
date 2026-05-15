const jwt = require('jsonwebtoken');
const refreshTokens = require('../config/refreshToken.store.js')

const refreshTokenController = async (req, res) => {
    const storedRefreshToken = req.cookies.refreshToken;
    console.log(refreshTokens)
    if (!storedRefreshToken) {
        return res.status(401).json({"msg":"no refresh token found, please login to access this resource."});
    };
    
    // check if token exists in db
    const tokenExists = refreshTokens.includes(storedRefreshToken) 
    if (!tokenExists){
        return res.status(401).json({"msg":"Refresh token invoked !"})
    }

    try {
        // verify old token
        const decoded = jwt.verify(storedRefreshToken, process.env.REFRESH_TOKEN_SECRET);

        const newAccessToken = jwt.sign({email:decoded.email}, process.env.JWT_SECRET, {expiresIn: '15s'});
        res.cookie("accessToken",newAccessToken,{
            httpOnly: true,
            sameSite: "strict",
            secure: false, // set to true in production
            maxAge: 15 * 60 * 1000
            // maxAge: 15 * 1000
        });
        
        //CREATE NEW REFRESH TOKEN
        const newRefreshToken = jwt.sign({email:decoded.email}, process.env.REFRESH_TOKEN_SECRET,{expiresIn : "7d"})
        // remove old token
        const index = refreshTokens.indexOf(storedRefreshToken);
        refreshTokens.splice(index,1);
        
        //save new refresh token
        refreshTokens.push(newRefreshToken);
        console.log(refreshTokens)
        res.cookie("refreshToken", 
            newRefreshToken, 
            {httpOnly:true,
            secure:false,
            sameSite:"strict", 
            maxAge: 7 * 24 * 60 * 60 * 1000
            })
        
        return res.status(200).json({"msg":"Tokens Refreshed !"});
    }
    catch(error){
        return res.status(401).json(({"msg":"invalid refresh token"}));
    }
};

module.exports = refreshTokenController;