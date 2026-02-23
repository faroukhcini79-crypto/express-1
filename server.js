const express = require("express")
const app =express()

const authMiddleware =(req,res,next) =>{
const now = new date()
if (
    now.getDay() >= 1 &&now.getDay()<= 5 &&
    now.getHours() >= 9 &&now.getHours() <18
){next()}

else(
    res.send("We Are Closed")
)


}
//endpoint = router
app.get("/",(req,res)=>{
    res.send(" WELCOME TO THE RESTAURANT")
})


app.get("/home",(req,res)=>{
    res.sendFile(__dirname+"/home.html")
})
app.get("/contact",(req,res)=>{
    res.sendFile(__dirname+"/contact.html")
})
app.get("/",(req,res)=>{
    res.sendFile(__dirname+"/")
})










const port = 5000
app.listen(port,()=> console.log("my server is running pn port:", port))
