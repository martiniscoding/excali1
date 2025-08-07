import {z} from "zod"

export const createUserSchema= z.object({
    username:z.string().min(3),
    password: z.string(),
    name: z.string()
})
export const SigninScehema= z.object({
    username:z.string().min(3),
    password: z.string(),
})

export const CreateRoomSchema= z.object({
    name : z.string().min(3).max(20)
})