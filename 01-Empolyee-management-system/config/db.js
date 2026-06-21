const mongoose = require("mongoose");

const connectDB = async () =>{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/collegeDB");
        console.log("MongoDB Connected Successfully");
    }catch (err){
        console.error("Database connection failed:");

    }
}

module.exports = connectDB;