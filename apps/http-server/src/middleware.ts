import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"



export async function AuthMid(req:Request ,res :Response,next:NextFunction){
    const token  = req.cookies.token 
    const decoded= jwt.verify(token ,"token")
    if(!decoded){
        return res.status(400).json({
            msg:"invalid"
        })
    }
    //@ts-ignore
    decoded= req.user
    next()
}