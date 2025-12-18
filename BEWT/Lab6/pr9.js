const fs = require("fs");

try{
    if (fs.existsSync("config.json")) {
    console.log("config.json exists");
} else {
    console.log("not");
}
}catch(err){
    console.error(err)
}
