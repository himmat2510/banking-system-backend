const mongoose = require("mongoose")

const tokenBlackListSchema = new mongoose.Schema({
    token:{
        type:String,
        required:[true,"Token is must require"],
        unique:[true, "Token is always unique"]
    }
},
{
    timestamps:true
}
)

tokenBlackListSchema.index({created:1},
    {
        expiredAfterSecond:60*60*24*4
    }
)

const tokenBlackListModel = mongoose.model("tokenBlackList",tokenBlackListSchema)

module.exports = tokenBlackListModel