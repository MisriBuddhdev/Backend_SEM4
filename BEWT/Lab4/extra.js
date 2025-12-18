const http = require("http");
const server = http.createServer((req,res)=>{
    res.write("Hello world uqidbioqwb");
    res.end();
})

server.listen(3200,()=>{
    console.log("ja ne");
})
