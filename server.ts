import express from "express"
import type { Express,Request,Response } from "express"
const app:Express = express()
const PORT = process.env.PORT || 3001
import cookieParser from "cookie-parser"
import mongoose from "mongoose"
import dotenv from "dotenv"
dotenv.config()
import databaseConnection from "./app/config/db.config.js"
import {router as authRoute} from "./app/routes/auth.route.js"
import {router as userRoute} from "./app/routes/user.route.js"

// Middlewares
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Database Connection
databaseConnection()

// Routes Middleware
app.use("/api/auth",authRoute)
app.use("/api/users",userRoute)

// Routes
app.get('/', (req:Request, res:Response):void => {
    res.send("<h1>Welcome to backend</h1>")
})


app.listen(PORT, ():void=> {
    console.log(`server is listening on ${PORT} http://localhost:${PORT}/`)
})