const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
const tokenBlackListModel =require("../models/blackList.model")

async function authUser(req, res, next) {
    const token =
        req.cookies?.token ||
        req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Authentication token is required"
        });
    }
    const isBlackList = await tokenBlackListModel.findOne({token})

    if(isBlackList){
        return res.status(401).json({
            message:"unathorized access, Invalid token"
        })
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await userModel.findById(decoded.userId);

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        req.user = user;

        next();

    } catch (err) {
        console.error("Authentication error:", err.message);

        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}

async function authSystemUserMiddleware(req,res,next) {
    const token =
        req.cookies?.token ||
        req.headers.authorization?.split(" ")[1];

    if(!token){
        return res.status(401).json({
            message:"Unauthorized access , token is missing",  
        })
    }

     const isBlackList = await tokenBlackListModel.findOne({token})

    if(isBlackList){
        return res.status(401).json({
            message:"unathorized access, Invalid token"
        })
    }
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

       const user = await userModel.findOne({
    _id: decoded.userId
}).select("+systemUser");

        if(!user.systemUser){
            return res.status(403).json({
                message:"forbidden access, not be a systemUser"
            })
        }

        req.user = user;

        return next();
    }
    catch(err){
        console.log(err)
        return res.status(401).json({
            message:"token id expiredd"
        })
    }

}

module.exports = {
    authUser,authSystemUserMiddleware
};