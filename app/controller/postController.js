const postModel = require('../model/postModel'); 

class postController{
 async createPost  (req, res)  {
    try {
        const { title, content, category, tags } = req.body;

        
        if (!req.user) {
            return res.status(401).json({ 
                message: "Unauthorized. Please log in to create a post." 
            });
        }

        
        if (!title || !content || !category) {
            return res.status(400).json({ 
                message: "Title, content, and category are required." 
            });
        }

        
        const newPost = new postModel({
            title,
            content,
            category, 
            author: req.user.id || req.user._id, 
            tags: Array.isArray(tags) ? tags : [],
        });

        
        const savedPost = await newPost.save();

        res.status(201).json({
            message: "Blog post created successfully",
            post: savedPost
        });

    } catch (error) {
        console.error("Create Post Error:", error);
        res.status(500).json({ 
            message: "Server error while creating the blog post" 
        });
    }
}



async updatePost  (req, res) {
    try {
        const postId = req.params.blogId;
        
        const { title, content, category, tags } = req.body;

       
        if (!req.user) {
            return res.status(401).json({ 
                message: "Unauthorized. Please log in." 
            });
        }

        
        const post = await postModel.findById(postId);
        if (!post) {
            return res.status(404).json({ 
                message: "Blog post not found." 
            });
        }

        
        const loggedInUserId = req.user.id || req.user._id;
        if (post.author.toString() !== loggedInUserId.toString()) {
            return res.status(403).json({ 
                message: "Forbidden. You are not the author of this post." 
            });
        }

       
        post.title = title !== undefined ? title : post.title;
        post.content = content !== undefined ? content : post.content;
        post.category = category !== undefined ? category : post.category;
        
        if (tags !== undefined) {
            post.tags = Array.isArray(tags) ? tags : post.tags;
        }

       
        const updatedPost = await post.save();

        res.status(200).json({
            message: "Blog post updated successfully",
            post: updatedPost
        });

    } catch (error) {
        console.error("Update Post Error:", error);
        res.status(500).json({ 
            message: "Server error while updating the blog post" 
        });
    }
}



async toggleLikePost (req, res) {
    try {
        const postId = req.params.blogId;
        
        const userId = req.user.id || req.user._id;

        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized. Please log in." });
        }

        
        const post = await postModel.findById(postId);
        if (!post) {
            return res.status(404).json({ message: "Post not found." });
        }

        
        if (!post.likedBy) post.likedBy = [];

        const hasLiked = post.likedBy.includes(userId);

        let updatedPost;

        if (hasLiked) {
           
            updatedPost = await postModel.findByIdAndUpdate(
                postId,
                {
                    $pull: { likedBy: userId }, 
                    $inc: { likes: -1 }         
                },
                { new: true }
            );
            return res.status(200).json({
                message: "Post unliked successfully",
                likes: updatedPost.likes
            });
        } else {
            
            updatedPost = await postModel.findByIdAndUpdate(
                postId,
                {
                    $addToSet: { likedBy: userId }, 
                    $inc: { likes: 1 }             
                },
                { new: true }
            );
            return res.status(200).json({
                message: "Post liked successfully",
                likes: updatedPost.likes
            });
        }
    } catch (error) {
        console.error("Like Post Error:", error);
        res.status(500).json({ message: "Server error while processing like action" });
    }
};


async getPostsByLikes (req, res)  {
    try {
        const trendingPosts = await postModel.aggregate([
            
            { 
                $sort: { likes: -1 } 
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
                $lookup: {
                    from: 'categories',      
                    localField: 'category',  
                    foreignField: '_id',    
                    as: 'categoryDetails'
                }
            },
            
            { $unwind: '$authorDetails' },
            { $unwind: '$categoryDetails' },
           
            {
                $project: {
                    title: 1,
                    content: 1,
                    tags: 1,
                    likes: 1,
                    'authorDetails.name': 1,
                    'authorDetails.profileImage': 1,
                    'categoryDetails.name': 1
                }
            }
        ]);

        res.status(200).json({
            success: true,
            count: trendingPosts.length,
            data: trendingPosts
        });

    } catch (error) {
        console.error("Aggregation Error:", error);
        res.status(500).json({ 
            message: "Server error while fetching trending posts" 
        });
    }
};

async deletePost (req, res)  {
    try {
        const postId = req.params.blogId;

       
        if (!req.user) {
            return res.status(401).json({ 
                message: "Unauthorized. Please log in." 
            });
        }

       
        const post = await postModel.findById(postId);
        if (!post) {
            return res.status(404).json({ 
                message: "Blog post not found." 
            });
        }

        
        const loggedInUserId = req.user.id || req.user._id;
        if (post.author.toString() !== loggedInUserId.toString()) {
            return res.status(403).json({ 
                message: "Forbidden. You are not authorized to delete this post." 
            });
        }

       
        await postModel.findByIdAndDelete(postId);

        
        res.status(200).json({
            message: "Blog post deleted successfully"
        });

    } catch (error) {
        console.error("Delete Post Error:", error);
        res.status(500).json({ 
            message: "Server error while deleting the blog post" 
        });
    }
}
}

module.exports = new postController();