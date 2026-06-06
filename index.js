import express from 'express';
import http from 'http';
import { dirname, join } from 'path';
import { Server } from "socket.io";
import { fileURLToPath } from 'url';
const app  =express()
const  server = http.createServer(app)
const io = new Server(server) //entier web socket server
const __dirname = dirname(fileURLToPath(import.meta.url))
console.log(__dirname,'index.html');
app.get('/', (req, res) => {
    res.sendFile(join(__dirname, 'index.html'))
})
//define a connection event listener
io.on('connection',(socket)=>{
    console.log("a user connected");
    socket.on('disconnect',()=>{
        console.log("user Disconnected from the server");
    })
})
server.listen(3000, () => {
    console.log('listening on *:3000')
})