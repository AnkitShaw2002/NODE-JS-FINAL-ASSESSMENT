const Comment = require("../model/commentModel");
const mongoose = require("mongoose");
const postModel = require("../model/postModel");
const commentModel = require("../model/commentModel");


class commentController{

async addComment  (req, res)  {
    try {
        const postId = req.params.blogId;
        const { text } = req.body;

        if (!req.user) {
            return res.status(401).json({ 
                message: "Unauthorized. Please log in to leave a comment." 
            });
        }

        // 2. Validation
        if (!text || text.trim() === "") {
            return res.status(400).json({ 
                message: "Comment text cannot be empty." 
            });
        }

       
        const postExists = await postModel.findById(postId);
        if (!postExists) {
            return res.status(404).json({ 
                message: "Target blog post not found." 
            });
        }


        const newComment = new commentModel({
            post: postId,
            author: req.user.id || req.user._id, 
            text: text.trim()
        });

        const savedComment = await newComment.save();

        res.status(201).json({
            message: "Comment posted successfully",
            comment: savedComment
        });

    } catch (error) {
        console.error("Add Comment Error:", error);
        res.status(500).json({ 
            message: "Server error while posting comment" 
        });
    }
}

async getCommentsByPost   (req, res)  {
    try {
        const postId = req.params.blogId;

        
        if (!mongoose.Types.ObjectId.isValid(postId)) {
            return res.status(400).json({ message: "Invalid post ID format." });
        }

        const comments = await Comment.aggregate([
            
            {
                $match: { post: new mongoose.Types.ObjectId(postId) }
            },
            
            {
                $lookup: {
                    from: 'users',           
                    localField: 'author',    
                    foreignField: '_id',     
                    as: 'authorDetails'     
                }
            },
           
            {
                $unwind: '$authorDetails'
            },
            
            {
                $project: {
                    _id: 1,
                    text: 1,
                    createdAt: 1,
                    'authorDetails._id': 1,
                    'authorDetails.name': 1,
                    'authorDetails.profileImage': 1
                }
            },
            
            {
                $sort: { createdAt: -1 }
            }
        ]);

        res.status(200).json({
            success: true,
            count: comments.length,
            data: comments
        });

    } catch (error) {
        console.error("Get Comments Error:", error);
        res.status(500).json({ 
            message: "Server error while retrieving comments" 
        });
    }
};

}

module.exports=new commentController();