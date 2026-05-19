const Feed = require('../config/db.js')

const getPosts = (req,res) => {
    return res.status(200).json({"msg":"THIS IS YOUR FEED"});
};

const createPost = (req,res) => {
    return res.status(200).json({"msg":"you have created post successfully"});
};

module.exports = {getPosts, createPost};