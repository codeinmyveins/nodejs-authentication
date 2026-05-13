const jwt = require('jsonwebtoken');

const refreshToken = async (req, res) => {
    console.log(req.cookies)
    const storedRefreshToken = req.cookies.refreshToken;
    console.log(req.cookies)
    if (!refreshToken) {
        return res.status(401).json({"msg":"no refresh token found, please login to access this resource."});
    };
    
    try {
        const decoded = jwt.verify(storedRefreshToken, process.env.REFRESH_TOKEN_SECRET);

        const newAccessToken = jwt.sign({email:decoded.email}, process.env.JWT_SECRET, {expiresIn: '15s'});
        res.cookie("accessToken",newAccessToken,{
            httpOnly: true,
            sameSite: "strict",
            secure: false, // set to true in production
            maxAge: 15 * 60 * 1000
        });
        return res.status(200).json({"msg":"Access token refreshed"});
    }
    catch(error){
        return res.status(401).json(({"msg":"invalid refresh token"}));
    }
};

module.exports = refreshToken;