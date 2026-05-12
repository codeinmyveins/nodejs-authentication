const express = require('express')
const getFeed = require('../controllers/feed.controller')
const router = express.Router()

router.route('/feed')
.get(getFeed)

module.exports = router;