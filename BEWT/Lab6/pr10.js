const fs = require("fs");
fs.watch(".",(eventType,filename)=>{
     if(filename==="data.txt"){
        console.log(`event :${eventType}, file : ${filename}`)
     }
})