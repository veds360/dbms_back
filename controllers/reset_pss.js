const jwt=require("jsonwebtoken")
const User=require('../models/User')
const {sendResetEmail}= require('./email')
const {BadRequestError,NotFoundError}=require('../errors')


const forgotPassword=async (req,res)=>{
    const{email}=req.body;

    if(!email){
        throw new BadRequestError("please provide email");
    }

    const user=await User.findOne({email});

    if(!user){
        throw new NotFoundError("user not found")
    }

    const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"15m"})

    await sendResetEmail(user.email,token);

    res.status(200).json({message:"password reser email sent",token})
}

const resetPassword= async (req,res)=>{
    const {newPassword,token}=req.body

    if (!token || !newPassword) {
        throw new BadRequestError("Token and new password are required.");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;

    const user = await User.findById(userId);

    if(!user){
        throw new BadRequestError("user not found or invalid token");
    }

    user.password=newPassword

    await user.save()
    res.status(200).json({ message: "Password reset successful" });


}

module.exports={forgotPassword,resetPassword}

