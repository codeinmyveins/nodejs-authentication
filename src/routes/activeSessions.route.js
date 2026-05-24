const express = require('express')
const router = express.Router()

const {getAllSessions, deleteSession} = require('../controllers/activeSessions.controller.js')

router.route('/sessions')
.get(getAllSessions)

router.route('/sessions/:id')
.delete(deleteSession)

module.exports = router;