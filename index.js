const fileSystem = require("fs");
//console.log(fileSystem);

fileSystem.readFile("example.txt","utf8",(err,data)=>{
if(err){
    console.log("Error reading the file:", err)
    return;
}
console.log("file contains", data)

})

const content = "Date Inserted";
fileSystem.writeFile("example.txt","content",(err)=>{
if(err){
    console.log("Error Writing the file:", content)
    return;
}
console.log("File writeen succesfully", content)

})