const express = require("express")
const app = express()
const PORT = process.env.PORT || 3001
const cookieParser = require("cookie-parser")
const mongoose = require('mongoose');
const dotenv = require("dotenv").config()
const {databaseConnection} = require("./app/config/db.config")
const authRoute = require("./app/routes/auth.route")
const userRoute = require("./app/routes/user.route")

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
app.get('/', (req, res) => {
    res.send("<h1>Welcome to backend</h1>")
})


app.listen(PORT, () => {
    console.log(`server is listening on ${PORT} http://localhost:${PORT}/`)
})