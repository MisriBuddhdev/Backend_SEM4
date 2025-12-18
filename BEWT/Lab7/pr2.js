const http = require("http");
const server = http.createServer((req,res)=>{
    res.setHeader("Content-Type","text/plain");
    if(req.url==="/"){
        res.statusCode = 200
        res.end("home page")
    }
    else if(req.url==="/about"){
        res.statusCode = 200
        res.end("about page")
    }
    else if(req.url==="/contact"){
        res.statusCode = 200
        res.end("contact page")
    }
    else if(req.url==="/product"){
        res.statusCode = 200
        res.end("aproduct page")
    }
    else if(req.url==="/xyz"){
        res.statusCode = 200
        res.end("xyz page")
    }
    else{
        res.statusCode = 404
        res.end("error")
    }
})
server.listen(3020,()=>{
    console.log("success");
})