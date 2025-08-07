import {WebSocketServer, WebSocket} from "ws"
import jwt, { JwtHeader, JwtPayload } from "jsonwebtoken"
const ws = new WebSocketServer({
    port:8080
})

interface allRoom{
    socket: string,
    roomdid: string
}

ws.on("connection", (socket:WebSocket , Request)=>{
    const url = Request.url
   const queryParams = new URLSearchParams(url?.split("?")[1])
   const token = queryParams.get("token")
   console.log(url) 
   console.log(queryParams)
    console.log(token)

    //@ts-ignore
    const decode = jwt.verify(token, "token")
    if(!decode || !(decode as JwtPayload).userId){
       socket.close()
    }
    socket.on("message" , (e)=>{
       const message = JSON.parse(e.toString())
       console.log(message)
       if(message.text=="hi"){
        socket.send("bye")
       }
        
    })
})