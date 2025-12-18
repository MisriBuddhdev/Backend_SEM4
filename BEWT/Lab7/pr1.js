const http = require("http");
const server = http.createServer((req,res)=>{
    res.setHeader("Content-Type","text/plain");
    res.end("hello");
});
server.listen(3000,()=>{
    console.log("sucess");
})