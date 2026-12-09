const express = require("express"); //its exported as a function
const app = express();
const port = 3001; //0 - 65,535
//To use url param we can use : 
app.get("/users/:role",(req,res)=>{
    console.log("Request URL", req.url)
    console.log("Request params", req.params)
    console.log("Request query", req.query)
    console.log("Request Method", req.method)
    res.send("Hello WOrld")
})

app.post("/",(req,res)=>{
    console.log("Request URL", req.url)
    console.log("Request params", req.params)
    console.log("Request query", req.query)
    console.log("Request Method", req.method)
    res.send("Hello WOrld")
})

app.listen(port,() =>{
    console.log(`App listening on port number : ${port}`)
})
