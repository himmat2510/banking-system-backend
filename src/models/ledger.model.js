const mongoose = require("mongoose");

const ledgerSchema = new mongoose.Schema({
    account:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"account",
        required:[true," Ledger must be assosicated with account"],
        index:true,
        immutable:true,
    },
    amount:{
        type:Number,
        required:[true,"Amount is required for creating a ledger enter"],
        immutable:true
    },
    transaction:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"transaction",
        required:[true, "Ledger must be assosicated with transaction"],
        index:true,
        immutable:true,
    },
    
    type:{
        type:String,
        enum:["CREDIT","DEBIT"],
        message:"can be either CREDIT 0r DEBIT",
        required :[true, "Ledger type is required"],
        immutable:true
    }
})

function preventLedgerModification(){
    throw new Error("Ledger entries is immutable can't be delete and modified and delete")
}

ledgerSchema.pre("findOneAndUpdate",preventLedgerModification)
ledgerSchema.pre("updateOne",preventLedgerModification)
ledgerSchema.pre("deleteOne",preventLedgerModification)
ledgerSchema.pre("remove",preventLedgerModification)
ledgerSchema.pre("deleteMany",preventLedgerModification)
ledgerSchema.pre("findOneAndDelete",preventLedgerModification)
ledgerSchema.pre("findOneRemove",preventLedgerModification)
ledgerSchema.pre("updateMany",preventLedgerModification)

const ledgerModel =mongoose.model("ledger",ledgerSchema)

module.exports = ledgerModel