const fs = require('fs')
fs.writeFile("data.txt","ja ne jati hoi to","utf8",(err)=>{
    if(err){
        console.error("Error is here ",err)
    }
    else{
        console.log("success")
    }
})