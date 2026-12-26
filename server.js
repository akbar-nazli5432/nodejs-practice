const http = require("node:http");
const dotenv = require("dotenv").config();
const {sendJson, sendText} = require('./src/response')
const portn = Number(process.env.PORT)

function handleRequest(req,res){
    const url = new URL(req.url, `http://${req.headers.host}`);
    const {pathname} = url;

    if(req.method === 'GET' && pathname === '/health'){
        sendText(res, 200, "Health check passed")
    }else if(req.method === 'GET' && pathname === '/about'){
        sendJson(res, 200, {message: "This is About Page"})
    }else{
        sendText(res, 404, "Page Not Found")
    }
}


    
const server = http.createServer((req,res)=>{
        handleRequest(req,res)

    })

server.listen(portn,()=>{
    console.log(`Server is running on http://localhost:${portn}`)
})