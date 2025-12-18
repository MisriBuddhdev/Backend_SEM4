// . Create a webapp in NodeJS which reads ƒles like about.txt, contact.txt and display it using 
// http core module (C)
const http = require("http");
const fs = require("fs");
const server = http.createServer((req,res)=>{
    res.setHeader("Content-Type","text/plain");
    if(req.url==="/"){
        fs.readFile("home.txt",(err,data)=>{
        if(err){
            res.end("error")
        }
        res.statusCode = 200
        res.end(data)
    })
    }
})
server.listen(3030,()=>{
    console.log("success");
})

