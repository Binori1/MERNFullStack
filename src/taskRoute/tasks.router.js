const express = require("express");
const taskRouter = express.Router();
taskRouter.get("/tasks",(req,res)=> {
res.send("All task")
})

taskRouter.post("/tasks",(req,res)=> {
res.send("new task Craeted")
})
module.exports = taskRouter;