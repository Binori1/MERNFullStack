const express = require("express"); //its exported as a function
const taskRouter = require("./taskRoute/tasks.router.js")
const app = express();
const port = 3001; //0 - 65,535

app.use("/",taskRouter)
app.listen(port,() =>{
    console.log(`App listening on port number : ${port}`)
})
