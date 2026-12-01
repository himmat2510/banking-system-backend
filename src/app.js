const express = require("express")
const app = express()
const dns = require("node:dns/promises");
dns.setServers(["1.1.1.1", "8.8.8.8"]);
const authRouter =require("./routes/auth.routes")
const accountRouter =require("./routes/account.router")
const transactionRouter = require("./routes/transaction.router")
const cookieParser =require("cookie-parser")

app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({extended:true}))

app.use("/api/auth/",authRouter)
app.use("/api/account/",accountRouter)
app.use("/api/transaction/",transactionRouter)


module.exports =app ;