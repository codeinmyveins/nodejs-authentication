const express = require('express')
const {getAllPosts, createPost, deletePost, updatePost} = require('../controllers/posts.controller');
const authMiddleware = require('../middleware/auth.middleware.js');
const authorizeRolesMiddleware = require('../middleware/authorizeRoles.js');
const router = express.Router()

router.route('/posts')

.get(getAllPosts) // anybody can access this route even with out logging in, so that they can read posts.

.post(authMiddleware, authorizeRolesMiddleware('user'), createPost) // only logged in user can create post, otherwise any logged out user can only read posts

router.route('/posts/:id')
.patch(authMiddleware, authorizeRolesMiddleware('user'), updatePost) // only logged in user can update post their own post.
.delete(authMiddleware, authorizeRolesMiddleware('user','admin'),  deletePost)

module.exports = router;