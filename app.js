const express = require("express");
const userRoute = require("./routes/userRoute")
const app = express()

app.use(express.json())

app.get("/",(req,res)=>{
    res.send("Hello server");
 });

 app.use("/api/user",userRoute)

 module.exports = app;