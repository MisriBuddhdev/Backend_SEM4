const fs = require('fs')
fs.readdir("misri.txt",(err,data)=>{//dot muki dai name ni badle to current dir nu jove
    if(err){
        console.log(err)
    }
    else{
        console.log(data)
    }
})