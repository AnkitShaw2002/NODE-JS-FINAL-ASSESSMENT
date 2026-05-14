const express = require('express');
const Router = express.Router();
const categoryController = require('../controller/categoryController');

const checkAuth=require('../middleware/checkAuth');
const authorize=require('../middleware/validateRole')


Router.post('/add-category', checkAuth,authorize('author','user'), categoryController.addCategory);
Router.get('/get-categoryPost', checkAuth, authorize('author','user'),categoryController.getCategorySummary);



module.exports = Router;
