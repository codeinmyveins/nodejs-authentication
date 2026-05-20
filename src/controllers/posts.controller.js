const Feed = require('../config/db.js')

const getPosts = async (req,res) => {
    return res.status(200).json({"msg":"THIS IS YOUR FEED"});
};

const createPost = (req,res) => {
    return res.status(200).json({"msg":"you have created post successfully"});
};

const deletePost = (req,res) => {
    return res.status(200).json({"msg":"you have deleted post successfully"});
};

module.exports = {getPosts, createPost, deletePost};