const express = require('express');
const commentController = require('../controller/commentController');

const checkAuth=require('../middleware/checkAuth');
const authorize=require('../middleware/validateRole')

const Router = express.Router();

Router.post("/add/:blogId",checkAuth,authorize('author','user'), commentController.addComment);
Router.get("/list/:blogId", checkAuth,authorize('author','user'),commentController.getCommentsByPost);

module.exports = Router;
