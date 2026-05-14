require('dotenv').config();
const express=require('express');
const path = require('path');
const DbConnection=require('./app/config/db');
const cookieParser = require('cookie-parser');
const session = require('express-session');

const app=express();

DbConnection();

app.set('view engine','ejs');
app.set('views','view');


app.use(cookieParser());
app.use(session({
    secret:process.env.SESSION_SECRECT,
    resave:false,
    saveUninitialized:false,
    cookie:{
        httpOnly:true,
        secure:process.env.NODE_ENV ==='production',
        maxAge:7*24*60*60*1000
    }
}))

app.use(express.static('public'));
app.use(express.static(path.join(__dirname,'public')))

app.use(express.json());
app.use(express.urlencoded({extended:true}))


app.use("/auth",require('./app/router/authRoute'));
app.use('/user',require('./app/router/userRoute'));
app.use('/category',require('./app/router/categoryRoute'));
app.use('/blog',require('./app/router/postRoute'));
app.use("/comment", require("./app/router/commentRoutes"));




const port=process.env.PORT || 7000
app.listen(port,()=>{
    console.log(`Server at http://localhost:${port}`);
    
})