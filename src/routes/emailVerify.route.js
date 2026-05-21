const express = require('express');
const { verifyEmail } = require('../controllers/emailVerify.controller.js');
const router = express.Router();

router.get('/verify-email', verifyEmail);

module.exports = router;