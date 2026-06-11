const mongooose = require("mongoose");

const mongoDB = async ()=>{
    try{
        await mongooose.connect(process.env.MONGO_ULR)
        console.log("MONGODB  conneted successfully");
        

    } catch (err){
        console.log(err.message)
        process.exit(1)

    }

}
module.exports = mongoDB;