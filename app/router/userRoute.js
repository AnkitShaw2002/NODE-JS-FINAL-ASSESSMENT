const express = require('express');
const Router = express.Router();
const userController = require('../controller/userController');

const checkAuth=require('../middleware/checkAuth');
const uploadChecker=require('../middleware/uploadChecker');


Router.get('/getProfile', checkAuth, userController.getProfile);

Router.put('/editProfile', checkAuth,uploadChecker.single('profileImage'), userController.editProfile);


module.exports = Router;
