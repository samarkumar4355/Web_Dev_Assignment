const express = require("express");
const app = express();
const port = 3000;

const mongoose = require("mongoose");

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true })); // this is for ejs
app.use(express.static("public")); // this is for static file, Because Express needs permission to serve: to the browser.

mongoose.connect("mongodb://127.0.0.1:27017/collegeDB")
.then(() => console.log("mongodb is connected"))
.catch(() => console.log("not connected"));


const noteSchema = new mongoose.Schema({
    title: {
        type: String
       
    },

    content: {
        type: String,
        required: true
    }
});

const Note = mongoose.model("Note", noteSchema);


app.get("/", async (req, res) => {

    let allNotes = await Note.find();

    console.log(allNotes);

    res.render("home", { allNotes });

});




app.post("/create", async (req, res) => {

    await Note.create({
        title: req.body.title,
        content: req.body.content
    });

   res.redirect("/");

});


app.get("/delete/:id", async (req, res) => {

    await Note.findByIdAndDelete(req.params.id);
    
    res.redirect("/");

});


app.get("/update/:id", async (req, res) => {

    const data = await Note.findById(req.params.id);

    res.render("edit", { data });

});


app.post("/update/:id", async (req, res) => {

    await Note.findByIdAndUpdate(req.params.id, {
        title: req.body.title,
        content: req.body.content
    });

    res.redirect("/");

});




app.listen(port, () => {
    console.log(`server is running on port ${port}`);
});