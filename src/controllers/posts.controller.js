const Post = require('../models/Post.model.js');

const getAllPosts = async (req,res) => {
    try {
       
        const posts = await Post.find().populate('createdBy', 'email');
        return res.status(200).json({posts});

    } catch (error) {
        console.error(error); // log
        return res.status(500).json({"msg":"Internal Server Error"});
    }
};

const createPost = async (req,res) => {
    try {
        const {title, content} = req.body;

        if (!title || !content) {
            return res.status(400).json({"msg":"Title and content are required"});
        }

        // create post
        await Post.create({
            title,
            content,
            createdBy: req.user.userId
        });
        return res.status(201).json({"msg":"Post created successfully"});
    } catch (error) {
        console.error(error); // log
        return res.status(500).json({"msg":"Internal Server Error"});
    }
};

const deletePost = async (req,res) => {
    try {
        const {id} = req.params;

        const post = await Post.findById(id);

        if (!post) {
            return res.status(404).json({"msg":"Post not found"});
        }

        await Post.findByIdAndDelete(id);
        return res.status(200).json({"msg":"Post deleted successfully"});

    } catch (error) {
        console.error(error); // log
        return res.status(500).json({"msg":"Internal Server Error"});
    }
};

module.exports = {getAllPosts, createPost, deletePost};