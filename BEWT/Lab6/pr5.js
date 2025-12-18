const fs = require('fs')
fs.unlink("data.txt",(err)=>{
    if(err){
        console.error(err)
    }
})