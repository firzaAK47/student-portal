const mongoose = require("mongoose")

const otpschema = new mongoose.Schema(
    {
        email:{
            type:String,
            required:true
        },
        otp:{
            type:String,
            require:true
        },
        expireAt:{
            type:Date,
            required:true
        },

    },
    {
        timestamps:true
    }
)
module.exports= mongoose.Model("OTP",otpschema)