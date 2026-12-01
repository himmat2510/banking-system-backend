const userModel =require("../models/user.model")
const bcrypt = require ("bcrypt")
const jwt = require("jsonwebtoken")
const emailServices =require("../services/email.services")
const tokenBlackListModel = require("../models/blackList.model")

async function registerUser(req,res){
try{
        const { email , name, password} = req.body;

    const isExist = await userModel.findOne({
        email,
    })

    if(isExist){
        return res.status(409).json({
            message:"User is Already Exist"
        })
    }
    

    const user = await userModel.create({
        email,
        name,
        password
    })

    const token =jwt.sign(
        {userId:user._id},
        process.env.JWT_SECRET,
        {expiresIn: "1d"}
    )
    res.cookie("token",token)

    res.status(201).json({
        message:"User create successfully",
        user:{
            id:user._id,
            email:user.email,
            name:user.name
        },


    })
    emailServices.sendRegistrationEmail(user.email, user.name)
}catch(error){
    console.log("ERROR:",error)
    return res.status(500).json({
        message:"Internal server Error"
    })
}
}

//Login User 
async function loginUser(req,res) {
    const{email,password} = req.body;

    const user = await userModel.findOne({email}).select("+password");

    if(!user){
        return res.status(401).json({
            message:"user Invalid"
        })
    }

    const isPasswordValid = await user.comparePassword(password);
    console.log(password,user.password)
    if(!isPasswordValid){
        return res.status(401).json({
            message:"email and password Invalid"
        })
    }

    const token = jwt.sign(
        {userId:user._id},
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
    )
    res.cookie("token",token)

    res.status(400).json({
         message:"User create successfully",
        user:{
            id:user._id,
            email:user.email,
            name:user.name
        },
        token
    })
}

async function logoutUser(req,res) {
    const token = req.cookie.token || req.headers.authorization?.splid(" ")[ 1 ];
    if(!token){
        return res.status(200).json({
            message:"token is not availavle"
        })
    }

    await tokenBlackListModel.create({
        token:token
    })

    res.clearCookie("token")

    res.status(200).json({
        message:"your logout successfully"
    })

}

module.exports = {registerUser , loginUser, logoutUser}