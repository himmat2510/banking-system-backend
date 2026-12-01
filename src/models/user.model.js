const mongoose =require("mongoose")
const bcrypt =require("bcrypt")

const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required:[true,"Email is required for create user"],
        unique:true,
        trim:true,
        lowercase:true,
        match:[/^[^\s@]+@[^\s@]+\.[^\s@]+$/,"Please Enter Valid Email"],
    },
    name:{
        type:String, 
        required:[true,"Name is require for create User"],
    },
    password:{
        type:String,
        required:[true, "Password is required for create Account"],
        minlength:[true,"contain minmum length 6"],
        select:false,
    },
    systemUser:{
        type:Boolean,
        default:false,
        immutable:true,
        select:false
    }
})

userSchema.pre("save",async function (next) {
    if(!this.isModified("password")){
        return next ()
    }

    const hash = await bcrypt.hash(this.password,10)
    this.password=hash 

    return 
})

userSchema.methods.comparePassword= async function(password){
    return await bcrypt.compare(password,this.password)
}

const userModel = mongoose.model("user",userSchema)

module.exports =userModel ;