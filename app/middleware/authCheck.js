const jwt=require('jsonwebtoken');


const AuthCheck=async(req,res,next)=>
{
    const token=req.header['xtoken'];
    if(!token){
    return res.status(400).json({
        status:false,
        message:'token need'
    })}

    try {
        const decoded=jwt.verify(token,process.env.JWT_SECRET_KEY);
        req.user=decoded;
        console.log('after Login user',req.user);
    } catch (error) {
        console.log(error);
        return res.status(400).json({
            status:false,
            message:"invalid token"
        });
    }
    return next();
}

module.exports=AuthCheck;