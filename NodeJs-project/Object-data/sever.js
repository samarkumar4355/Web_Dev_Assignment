const express = require("express")
const app = express()
const port = 3000;
const fs = require("fs");


app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res)=>{
    res.send("home page")
})

app.post("/register", (req,res)=>{
    console.log(req.body)
    fs.appendFileSync("detail.json", JSON.stringify(req.body) + "\n", "utf-8")
    res.send("reg completed");
})


app.listen(port,()=>{
    console.log(`server is running at port no ${port}`);
})





