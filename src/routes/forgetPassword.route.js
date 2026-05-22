const express = require('express')
const router = express.Router()

const ForgetPassword = require('../controllers/forgetPassword.controller.js')

router.route('/forget-password')
.post(ForgetPassword)

module.exports = router;