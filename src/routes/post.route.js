const express = require('express')
const {getPosts, createPost} = require('../controllers/posts.controller');
const authMiddleware = require('../middleware/auth.middleware.js');
const authorizeRolesMiddleware = require('../middleware/authorizeRoles.js');
const router = express.Router()

router.route('/posts')

.get(getPosts) // both user and admin can access this route

.post(authMiddleware, authorizeRolesMiddleware('user'), createPost) // only logged in user can create post, otherwise any logged out user can only read posts

module.exports = router;