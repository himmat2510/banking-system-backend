const mongoose =require("mongoose")

const transactionSchema = new mongoose.Schema({
    fromAccount:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"account",
        required:[true,"transaction must be assosicated with a from"],
        index:true
    },
    toAccount:{
        type :mongoose.Schema.Types.ObjectId,
        ref:"account",
        required:[true ,"Transaction must be assosicated with a to"],
        index:true
    },
    status:{
        type:String,
        enum:["PENDING","COMPLETED","FAILED","REVERSE"],
        message:"Status can be either PENDING COMPLETED FAILED AND REVERSED",
        default:"PENDING"
    },
    amount:{
        type:Number,
        required:[true,"amount is required for creating transaction"],
        min:[0,"Transaction amount can't be nagetive"]
    },
    idempotencyKey:{
        type:String ,
        required:[true,"idempotencyKey is required for creating transation "],
        index:true,
        unique:true
    }
},{
timestames:true
}) 
const transactionModel =mongoose.model("transaction",transactionSchema)

module.exports =transactionModel;