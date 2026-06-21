const express = require("express"); 
const app = express();
const port = 3000;
const connectDB = require("./config/db.js");
const employeeRoutes = require("./routes/employeeRoutes");

connectDB();
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use("/", employeeRoutes);


app.listen(port, () => {
    console.log(`app is running on the port no. ${port}`);
});