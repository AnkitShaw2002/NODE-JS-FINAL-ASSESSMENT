const express=require('express');
const Router=express.Router();
const authController=require('../controller/authController');
const checkAuth=require('../middleware/checkAuth');

Router.post('/register',authController.register);
Router.post('/verify/:token',authController.verifyAccount);
Router.post('/login', authController.login);
Router.get('/logout',checkAuth,  authController.logout);

module.exports=Router;