const express = require ("express")
const router = express.Router()
const authMiddleware = require ("../middleware/auth.middleware")
const accountcontroller = require ("../controllers/account.controller")


router.post("/",authMiddleware.authUser,accountcontroller.createAccountController)

router.get("/",accountcontroller.fatchAccount)
router.delete("//:accountId",accountcontroller.deleteaccount)
router.get("/balance/:accountId",authMiddleware.authUser,accountcontroller.getAccountBalancedController)
module.exports = router;