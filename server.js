const http = require("node:http");
const dotenv = require("dotenv").config();
const portn = Number(process.env.PORT)

const server = http.createServer((req,res)=>{
        res.writeHead(200,
            {'Content-type':'text/plain'})
        res.end("Welcome to Main Menu")

    })

server.listen(portn,()=>{
    console.log(`Server is running on http://localhost:${portn}`)
})