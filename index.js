const express=require("express")
const app=express()
const session=require("express-session")

app.use (session({
      secret:'password',
      resave: false,
      saveUninitialized:false,
      cookie:{maxAge:10000*60*60*24}
}))


app.get('/',(req,res)=>{
 if(req.session.username){
    res.send(`UserNmae from session${req.session.username}`)

    }
    else{
      res.send("no username found in session")
    }})

app.get('/set-username',(req,res)=>{
    req.session.username="Satyam Babaa";

    res.send("UserNmae has been set in session")
})

app.get('/get-username',(req,res)=>{
    if(req.session.username){
    res.send(`UserNmae from session${req.session.username}`)

    }
    else{
      res.send("no username found in session")
    }
})

app.get('/destroy',(req,res)=>{
    req.session.destroy((err)=>{
        if(err){
 res.status(500).send("Failed to destroy session")
        }
        else{
 res.send("Session destroy successfully")

        }
    })
})

app.listen(9000,()=>{
    console.log("we are live ")
})