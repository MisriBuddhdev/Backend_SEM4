const fs = require('fs')
fs.copyFile("data.txt","mb.txt",(err)=>{
    if(err){
        console.error(err)
    }
    else{
        console.log("success")
    }
})