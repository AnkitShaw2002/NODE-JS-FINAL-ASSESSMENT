require('dotenv').config();
const jwt = require('jsonwebtoken');

const CheckAuth = (req, res, next) => {
    if (req.cookies && req.cookies.token) {
        
        jwt.verify(req.cookies.token, process.env.JWT_SECRET_KEY, (err, data) => {
            if (err) {
                req.user = null;
                next(); 
            } else {
                req.user = data;
                console.log("Authenticated User:", req.user);
                next(); 
            }
        });
    } else {
        req.user = null;
        next();
    }
};

module.exports = CheckAuth;