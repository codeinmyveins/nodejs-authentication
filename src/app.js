const express  = require('express')
const cookieParser = require('cookie-parser')
const app = express()

const authMiddleware = require('./middleware/auth.middleware.js')
const authRouter = require('./routes/auth.route.js')
const postRouter = require('./routes/post.route.js')
const refreshTokenRouter = require('./routes/refreshToken.route.js')
const emailVerifyRouter = require('./routes/emailVerify.route.js')
const forgetPasswordRouter = require('./routes/forgetPassword.route.js')
const resetPasswordRouter = require('./routes/resetPassword.route.js')
const logoutAllDevicesRouter = require('./routes/logoutAllDevices.route.js')

app.use(express.json())
app.use(express.urlencoded(true))
app.use(cookieParser())


app.use('/api/v1/auth', authRouter)
app.use('/api/v1/', refreshTokenRouter)
app.use('/api/v1/', postRouter)
app.use('/api/v1/', emailVerifyRouter)
app.use('/api/v1/', forgetPasswordRouter)
app.use('/api/v1/', resetPasswordRouter)
app.use('/api/v1/', logoutAllDevicesRouter)

app.use('/api/v1/health', (req,res) => {
    return res.status(200).json({"msg":"API is healthy"});
})


module.exports = {
    app
}
