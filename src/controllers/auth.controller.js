const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')
const crypto = require('crypto');
// const refreshTokensdb = require('../config/refreshToken.store.js');
const User = require('../models/User.model.js');
const Session = require('../models/Session.model.js');
const VerificationTokenModel = require('../models/VerificationToken.model.js');


const signup = async (req,res) => {
     try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                msg: 'Email and password are required'
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                msg: 'User already exists'
            });
        }

       
     // hash password
        const hashPassword = await bcrypt.hash(password, 10);

        // create user
        const user = await User.create({
            email,
            hashPassword,
            roles : ['user']
        });

        await VerificationTokenModel.deleteMany({
            userId: user._id
        });

        const rawToken = crypto.randomBytes(32).toString('hex');
        const tokenHash = await bcrypt.hash(rawToken, 10);

        await VerificationTokenModel.create({
            userId: user._id,
            tokenHash: tokenHash,
            expiresAt: new Date(Date.now() + 60 * 60 * 1000) // 1 hour
        });

        const verificationLink = `http://localhost:${process.env.PORT}/verify-email?token=${rawToken}&userId=${user.id}`;
        console.log(`Verification link (send this to user via email): ${verificationLink}`);


        return res.status(201).json({
            msg: 'User signup successful'
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            msg: 'Internal server error'
        });
    }
};

const login = async (req,res) => {
    try {

        
        const {email, password} = req.body;
        
        if (!email || !password) {
            return res.status(400).json({
                msg: 'Email and password are required'
            });
        }
        
        const user = await User.findOne({email});
        
        if (!user){
            return res.status(404).json({
                "msg":"User not found !"
            });
        }
        
        if(user.isVerified === false){
            return res.status(403).json({
                "msg":"Please verify your email before logging in."
            });
        };
        
        const match = await bcrypt.compare(password, user.hashPassword);

        if(!match){
            return res.status(401).json({msg:"invalid credentials try again."}
        )};
        // jwtToken creation
        // const jwtToken = jwt.sign({email:data.email},process.env.JWT_SECRET,{expiresIn: '1h'})

        // accessToken creation
        const accessToken = jwt.sign({userId:user._id, roles: user.roles},process.env.JWT_SECRET,{expiresIn: '15m'})
        
        const session = await Session.create({
            userId: user._id,
            refreshTokenHash: 'temporary', // will be updated after creating the refresh token
            userAgent: req.headers['user-agent'] || 'Unknown Device',
            ipAddress: req.ip || 'Unknown IP',
            expiresAt: new Date(
                Date.now() + 7 * 24 * 60 * 60 * 1000
            ) // 7 days
        });

        // refreshToken creation
        const refreshToken = jwt.sign({userId: user._id, sessionId: session._id},process.env.REFRESH_TOKEN_SECRET,{expiresIn: '7d'});
        session.refreshTokenHash = await bcrypt.hash(refreshToken, 10);
        await session.save();
        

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
    } catch (error) {
        return res.status(500).json({
            "msg":"Internal server error"
        });
    }
};


const logout = async (req,res) => {
    // res.clearCookie('token');
    // res.clearCookie('accessToken',{
    //         httpOnly:true,
    //         secure : false, // set to true in production
    //         sameSite : "strict",
    //         maxAge: 15 * 60 * 1000
    // });
    // res.clearCookie('refreshToken', {
    //         httpOnly:true,
    //         secure : false, // set to true in production
    //         sameSite : "strict",
    //         maxAge: 7 * 24 * 60 * 60 * 1000
    // });
    try {
        const refreshToken = req.cookies.refreshToken; 
        if (!refreshToken) {
            return res.status(400).json({
                "msg":"already logged out !"
            });
        }

        const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
        const session = await Session.findById(decoded.sessionId);

        if (!session || session.isRevoked) {
            return res.status(400).json({
                "msg":"already logged out !"
            });
        }

        session.isRevoked = true;
        await session.save();   

        res.clearCookie('accessToken', {
            httpOnly: true,
            secure: false,
            sameSite: 'strict'
        });

        res.clearCookie('refreshToken', {
            httpOnly: true,
            secure: false,
            sameSite: 'strict'
        });

        return res.status(200).json({
            "msg":"User logged out successfully"
        }); 
    } catch (error) {
        return res.status(500).json({
            "msg":"Internal server error"
        });
    }
};

module.exports = {
    login,
    signup,
    logout,
}