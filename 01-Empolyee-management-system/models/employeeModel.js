const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({ // constructor for creating the blueprint
      name: String,
      email: String,
      department: String,
      salary: Number,
      experience: String

})

module.exports = mongoose.model("Employee", employeeSchema)
