const {Router} =require("express")
const authMiddleware = require("../middleware/auth.middleware")
const transactionController = require("../controllers/transaction.controller")

const transactionRouter = Router();


transactionRouter.post("/",authMiddleware.authUser,transactionController.createTransaction);
transactionRouter.post("/system/initial-fund",authMiddleware.authSystemUserMiddleware,transactionController.createInitailFundTransaction)

module.exports = transactionRouter