const express  = require('express')
const cookieParser = require('cookie-parser')
const app = express()

const authMiddleware = require('./middleware/auth.middleware.js')
const authRouter = require('./routes/auth.route.js')
const postRouter = require('./routes/post.route.js')
const refreshTokenRouter = require('./routes/refreshToken.route.js')

app.use(express.json())
app.use(cookieParser())



app.use('/api/v1/auth', authRouter)
app.use('/api/v1/', refreshTokenRouter)
app.use('/api/v1/', authMiddleware, postRouter)

module.exports = {
    app
}
