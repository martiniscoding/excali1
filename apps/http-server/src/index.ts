import express from "express"
import jwt from "jsonwebtoken"
const app = express()
import cookieparser from "cookie-parser"
import { AuthMid } from "./middleware"
import {JWT_KEY} from "@repo/backend-common/config"
import {createUserSchema} from "@repo/common/types"

app.use(cookieparser())
app.use(express.json())

app.post("/signup", (req,res)=>{
    const checkInputs = createUserSchema.safeParse(req.body)
    if(!checkInputs.success){
        return res.json({
            msg:"incorrect inputs "
        })
    }
   
})
app.post("/signin", AuthMid, (req,res)=>{
    const userId=1
    const token = jwt.sign({
        userId: userId
    }, JWT_KEY, {expiresIn:"24h"})

    res.cookie("token", token, {maxAge:24*60*60*1000}).json({
        msg:'login success'
    })
})




app.listen(3001, ()=>{
    console.log(`server started`)
})
