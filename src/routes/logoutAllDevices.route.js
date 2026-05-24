const express = require('express')
const router = express.Router()
const logoutAllDevicesController = require('../controllers/logoutAllDevices.controller.js');
const authMiddleware = require('../middlewares/auth.middleware.js')

router.route('/logout-all-devices')
.post(authMiddleware, logoutAllDevicesController)

module.exports = router;