const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')

const User = require('../config/db.js')


const signup = async (req,res) => {
    const data = req.body;
    const hashPassword = await bcrypt.hash(data.password,10);
    User.push({ email: data.email, hashPassword: hashPassword });
    return res.status(200).json({
        "msg":"user signup successful",
        "data": User
    })
};

const login = async (req,res) => {
    const data = req.body;
    const isuserValid = User.find(user => user.email == data.email)
    if (!isuserValid){
        return res.status(404).json({
            "msg":"User not found !"
        });
    }
    
    const match = await bcrypt.compare(data.password,isuserValid.hashPassword);
    if(!match){return res.status(401).json({"msg":"invalid credentials try again."})}
    
    const jwtToken = jwt.sign({email:data.email},process.env.JWT_SECRET,{expiresIn: '1h'})

    return res.status(200)
    .cookie("token",jwtToken,
        {
            httpOnly:true,
            secure : false,
            sameSite : "strict",
            maxAge: 60 * 60 * 1000
    })
    .json({
        "msg":"user login successful",
        "data": User
    })
};


const logout = async (req,res) => {
    res.clearCookie('token');

    return res.status(200).json({"msg":"logged out successfully!"})
}

module.exports = {
    login,
    signup,
    logout,
}