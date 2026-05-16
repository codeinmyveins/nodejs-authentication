const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')
const User = require('../models/User.model.js');
const refreshTokensdb = require('../config/refreshToken.store.js');


const signup = async (req,res) => {
    const data = req.body;
    const hashPassword = await bcrypt.hash(data.password,10);
    // User.push({ email: data.email, hashPassword: hashPassword });
    try {
        const newUser = await User.create({ email: data.email, hashPassword: hashPassword });
        return res.status(200).json({
            "msg":"user signup successful",
        })
    } catch (error) {
        console.error("Error creating user:", error);
        return res.status(500).json({
            "msg":"Internal server error while creating user",
        });
    };
}

const login = async (req,res) => {
    const data = req.body;
    const isuserValid = User.findOne(user => user.email == data.email)
    if (!isuserValid){
        return res.status(404).json({
            "msg":"User not found !"
        });
    }
    
    const match = await bcrypt.compare(data.password,isuserValid.hashPassword);
    if(!match){return res.status(401).json({"msg":"invalid credentials try again."})}
    // jwtToken creation
    // const jwtToken = jwt.sign({email:data.email},process.env.JWT_SECRET,{expiresIn: '1h'})

    // accessToken creation
    const accessToken = jwt.sign({email:data.email},process.env.JWT_SECRET,{expiresIn: '15s'})

    // refreshToken creation
    const refreshToken = jwt.sign({email:data.email},process.env.REFRESH_TOKEN_SECRET,{expiresIn: '7d'});

    refreshTokensdb.push(refreshToken)

    return res.status(200)
    // .cookie("token",jwtToken,
    //     {
    //         httpOnly:true,
    //         secure : false,
    //         sameSite : "strict",
    //         maxAge: 60 * 60 * 1000
    // })
    .cookie("accessToken",accessToken,
        {
            httpOnly:true,
            secure : false, // set to true in production
            sameSite : "strict",
            maxAge: 15 * 60 * 1000
    })
    .cookie("refreshToken",refreshToken,
        {
            httpOnly:true,
            secure : false, // set to true in production
            sameSite : "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
    })
    .json({
        "msg":"user login successful",
    })
};


const logout = async (req,res) => {
    // res.clearCookie('token');
    res.clearCookie('accessToken',{
            httpOnly:true,
            secure : false, // set to true in production
            sameSite : "strict",
            maxAge: 15 * 60 * 1000
    });
    res.clearCookie('refreshToken', {
            httpOnly:true,
            secure : false, // set to true in production
            sameSite : "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
    });
    refreshTokensdb = [];

    return res.status(200).json({"msg":"logged out successfully!"})
}

module.exports = {
    login,
    signup,
    logout,
}