const { default: mongoose } = require("mongoose");
const accountModel = require ("../models/account.model");
const userModel = require("../models/user.model");
async function createAccountController  (req,res){

    const user =req.user

    const account = await accountModel.create({
        user : user._id
})

    res.status(201).json({
        account,
        message: "account created succeessfully"
    })
}
async function fatchAccount(req,res){
    
    const account = await accountModel.find()

    res.status(200).json({
        account ,
        message:"fatch account "
    })
}

async function deleteaccount (req,res){
   const accountId = req.params.id

   const account = await accountModel.findOneAndDelete(accountId)

   res.status(200).json({
    message:"account delete suceesfuly",
    account 
   })    
}

async function getAccountBalancedController(req, res) {

    try {

        const { accountId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(accountId)) {
            return res.status(400).json({
                message: "Invalid account ID"
            });
        }

        const account = await accountModel.findOne({
            _id: accountId,
            user: req.user._id
        });


        if (!account) {
            return res.status(404).json({
                message: "Account not found"
            });
        }

        const balance = await account.getBalance();

        return res.status(200).json({
            account: accountId,
            balance
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
}
module.exports = {
    createAccountController,
    fatchAccount,
    deleteaccount,
    getAccountBalancedController
}