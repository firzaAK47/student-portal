// const mongoose = require("mongoose");

// const userSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       require: true,
//       trim: true,
//     },
//     email: {
//       type: String,
//       required: true,
//       unique: true,
//       lowercase: true,
//     },
//     password: {
//       type: String,
//       require: true,
//     },
//     role: {
//       type: String,
//       enum: ["student", "admin"],
//       default: "student",
//     },
//     isVerified: {
//       type: Boolean,
//       default: false,
//     },
//     profileImage: {
//       type: String,
//       default: "",
//     },
//   },
//   {
//     timestamps: true,
//   },
// );

// const User = mongoose.model("User", userSchema);
// module.exports = User;


const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["student","admin"],
        default:"student"
    },
    isVerified:{
        type:Boolean,
        default:false
       
    },
    profileImage:{
        type:String,
        default:""
    },
},
    {
        timestamps:true
    }

)
const User = mongoose.model("user",userSchema);
module.exports = User;