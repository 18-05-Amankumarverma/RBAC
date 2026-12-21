import express from "express"
import type { Express, Router,Request,Response} from "express"
export const router:Router = express.Router()
import {register,login} from "../controllers/auth.controller.ts"
import verifyToken from "../middlewares/authMiddleware.ts"
import authorizeRole from "../middlewares/roleMiddleware.ts"

// Response Schema
type responseSchema = {
    message:string
}

// Only admin can access this route

router.get("/admin",verifyToken,authorizeRole("admin"),(req:Request,res:Response<responseSchema>):void=>{
    res.status(200).json({message:"Welcome admin"})
})


// Only manager can access this route
router.get("/manager",verifyToken,authorizeRole("admin","manager"),(req:Request,res:Response<responseSchema>):void=>{
    res.status(200).json({message:"Welcome manager"})
})


// Only user can access this route
router.get("/user",verifyToken,authorizeRole("admin","manager","user"),(req:Request,res:Response<responseSchema>):void=>{
    res.status(200).json({message:"Welcome user"})
})



