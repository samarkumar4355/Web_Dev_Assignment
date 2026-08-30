const express = require("express");

const connectDB = require("./config/db");
const notesRoute = require("./routes/notesRoute");

const app = express();


connectDB();


app.set("view engine", "ejs");


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));


app.use(notesRoute);


app.listen(4000, () => {

    console.log("Server is running on port 4000");

});