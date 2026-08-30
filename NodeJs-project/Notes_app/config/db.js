const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/notesAppDB");
    console.log("MongoDB Connected Successfully");
  } catch (err) {
    console.error("Database connection failed", err);
  }
};

module.exports = connectDB;
