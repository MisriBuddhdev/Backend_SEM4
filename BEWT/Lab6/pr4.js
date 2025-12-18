const fs = require("fs");
fs.appendFile("data.txt","jnceuincirnc",(err)=>{
    if(err){
        console.error(err)
    }
    else{
        console.log("success")
    }
})