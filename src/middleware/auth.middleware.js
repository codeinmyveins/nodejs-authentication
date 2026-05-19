const jwt = require('jsonwebtoken')

const authMiddleware = (req,res, next) => {
    // const token = req.cookies.token;
    
    // protected route now access with accessToken
    const token = req.cookies.accessToken;
    if (!token) {
        return res.status(401).json({"msg":"no access token found, please login to access this resource."});
    };

    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        console.log('decoded', decoded)
        req.user = decoded;
    
        next();
    } catch (error) {
        return res.status(401).json({"msg":"Invalid Token"});
    };

}

module.exports = authMiddleware;