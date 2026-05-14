const express = require('express');
const Router = express.Router();
const postController = require('../controller/postController');

const checkAuth=require('../middleware/checkAuth');
const authorize=require('../middleware/validateRole')


Router.post('/create-blog', checkAuth,authorize('author'),postController.createPost);
Router.put('/edit-blog/:blogId', checkAuth,authorize('author'),postController.updatePost);
Router.post('/like-blog/:blogId', checkAuth,authorize('author','user'),postController.toggleLikePost);
Router.get('/get-blog-likes', checkAuth,authorize('author','user'),postController.getPostsByLikes);
Router.delete('/delete-blog/:blogId', checkAuth,authorize('author'),postController.deletePost);


module.exports = Router;
