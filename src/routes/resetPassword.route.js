const express = require('express')
const router = express.Router()
const resetPasswordController = require('../controllers/resetPassword.controller')

router.route('/reset-password/:resetToken')
.post(resetPasswordController);

module.exports = router;