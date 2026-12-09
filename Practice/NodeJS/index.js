//const operations = require("./module.js");
const {add,multiply} = require("./module.js")


function printMessage(message){

  console.log(message);
}

printMessage("Hello, World");

//console.log("Sum:",operations.add(3,4));
console.log("Sum:",add(3,5));