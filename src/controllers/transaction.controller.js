const accountModel = require("../models/account.model")
const transactionModel = require("../models/transaction.model")
const ledgerModel = require("../models/ledger.model");
const mongoose = require("mongoose");
const emailServises =require("../services/email.services");
const userModel = require("../models/user.model");


async function createTransaction (req,res) {

    //validate request 
    const {fromAccount , toAccount , amount , idempotencyKey} = req.body;

    if(!fromAccount || !toAccount || !amount || !idempotencyKey){
        return res.status(400).json({
            message:"fromAccount toAccount amount idempotencyKey is required for transaction "
        })
    }

    const fromUserAccount = await accountModel.findOne({
        _id:fromAccount
    })

     const toUserAccount = await accountModel.findOne({
        _id:toAccount
    })

    if(!fromUserAccount || !toUserAccount){
        return res.status(404).json({
            message:"invaid account"
        })
    }

    // validate idempotencyKey

   const isTransactionAlreadyExists = await transactionModel.findOne({
    idempotencyKey
   })
   
   if(isTransactionAlreadyExists){
    if(isTransactionAlreadyExists.status === "COMPLETED"){
        return res.status(200).json({
            message:"This transaction is already complete"
        })
    } 
    
    if(isTransactionAlreadyExists.status === "PENDING"){
        return res.status(200).json({
            message:"This transaction was still processing"
        })
    }

    if(isTransactionAlreadyExists.status === "FAILED")
        return res.status(500).json({
        message:"Transation is failed please try again"
        })

     if(isTransactionAlreadyExists.status === "REVERSE")
        return res.status(500).json({
        message:"Transation is reverse please try again"
        })    
   }
    
//    3.check Account status

if (
    fromUserAccount.status !== "ACTIVE" ||
    toUserAccount.status !== "ACTIVE"
){
    return res.status(400).json({
        message:"both account is must Active for Transaction "
    })
}

// 4.Derive sender balance from ledger 

const balance = await fromUserAccount.getBalance()

if(balance < amount ){
    return res.status(400).json({
        message:`insufficent balance . current balance is ${balance}, Requested balance is ${amount}`
    })
}

// Create transtion (PENDING)
const session = await mongoose.startSession()
session.startTransaction()
let transaction
try{
 transaction =( await transactionModel.create([{
    fromAccount:fromUserAccount._id,
    toAccount,
    status:"PENDING",
    amount,
    idempotencyKey
}],{session}))[0]

const debitLedgerEntry = await ledgerModel.create([{
    account:fromAccount,
    amount,
    transaction,
    type:"DEBIT",
}],{session})

await (()=>{
    return new Promise ((resolve)=> setTimeout(resolve,100*1000))
})()

const creditLedgerEntry = await ledgerModel.create([{
    account:toAccount,
    amount,
    transaction,
    type:"CREDIT"
}],{session})


await transactionModel.findOneAndUpdate(
    {_id:transaction._id},
   { status:"COMPLETED"},
    {session}
    )
// transaction.status = "COMPLETED"
// await transaction.save({session});

await session.commitTransaction()
await session.endSession()
}catch(err){
    console.log("ERROR:",err)
    return res.status(400).json({
        message:"you transaction is PENDING due to some issue , please try again sometime"
    })
}
//send email notification 

await emailServises.sendTransactionEmail(
    req.user.email,req.user.name,amount,toAccount
);

return res.status(201).json({
    message:"Transtion completed successfully",
    transaction : transaction
})

} 

// create createInitailFundTransaction
async function createInitailFundTransaction(req,res){
    const {toAccount , amount , idempotencyKey} = req.body;

    if(!toAccount || !amount || !idempotencyKey){
        return res.status(400).json({
            message:"toaccount amount and idempotencyKey is required"
        })
    }

    const toUserAccount = await accountModel.findOne({
        _id:toAccount
    })

    
if(!toUserAccount) {
      return res.status(400).json({
        message:"Invalid toAccount"
      })
}

const fromUserAccount = await accountModel.findOne({
    user:req.user._id
})

if(!fromUserAccount){
    return res.status(400).json({
        message:"System User Account Not Found"
    })
}

const session = await mongoose.startSession()
session.startTransaction()

const transaction =( await transactionModel.create([{
    fromAccount:fromUserAccount._id,
    toAccount,
    status:"PENDING",
    amount,
    idempotencyKey
}],{session}))[ 0 ]

const debitLedgerEntry = await ledgerModel.create([{
    account: fromUserAccount._id,
    amount,
    transaction: transaction._id,
    type: "DEBIT"
}], { session });

const creditLedgerEntry = await ledgerModel.create([{
    account:toAccount,
    amount,
    transaction:transaction._id , 
    type:"CREDIT"
}], {session})

await transactionModel.findOneAndUpdate(
    {_id:transaction._id},
   { status:"COMPLETED"},
    {session}
    )

// transaction.status = "COMPLETED"
// await transaction.save({session});

await session.commitTransaction()
await session.endSession()

return res.status(201).json({
    message:"Intial fund transtion completly successfuly",
    transaction:transaction
})



}

module.exports = {createTransaction, createInitailFundTransaction}