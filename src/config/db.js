const mongoose =require("mongoose");

async function connectDB() {
   
    await mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
          console.log("DATABASE IS CONNECT")
    })
    .catch(err =>{
        console.log("ERROR",err)
        process.exit(1)
    })
    

}


module.exports = connectDB;