const express = require('express');
const refreshTokenController = require('../controllers/refreshToken.controller');

const router = express.Router()

router.post('/refresh',refreshTokenController)

module.exports = router;