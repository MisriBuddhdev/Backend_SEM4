const fs = require('fs')
fs.mkdir("misri.txt",(err)=>{
    if(err){
        if(err.code==='EXIST'){
            console.error("exist problem")
        }
        else{
            console.error("creating error")
        }
        return;
    }
})