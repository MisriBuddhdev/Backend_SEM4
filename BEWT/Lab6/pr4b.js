const fs = require("fs");
try{
    fs.appendFileSync("data.txt","after sync")
    console.log("done")
}catch(err){
    console.log("error :",err)
}