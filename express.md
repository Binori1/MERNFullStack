Express is a web framework 
Routing
Middelware
Error handeling
Templating


const express = require("express"); //its exported as a function
const app = express();
const port = 3001; //0 - 65,535
app.listen(port,() =>{
    console.log(`App listening on port number : ${port}`)
})
