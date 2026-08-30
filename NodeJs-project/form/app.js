const express = require("express");
const app = express();
const port = 3000;
const fs = require("fs");

app.use(express.urlencoded({extended:true}))
app.use(express.json());
app.use(express.static("public"));
app.use("/Asset", express.static("Asset"));


app.post("/submit",(req,res)=>{
    console.log(req.body)
    fs.appendFileSync("details.json", JSON.stringify(req.body)+"\n", "utf-8");
    // res.redirect("/resImg.png");
    res.redirect("/Asset/resImg.png");
    
})
app.listen(port,()=>{
    console.log(`server is running on pert n0.${port}`)
})