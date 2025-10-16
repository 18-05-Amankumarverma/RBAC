const express = require("express")
const router = express.Router()
const {register,login} = require("../controllers/auth.controller")
const verifyToken = require("../middlewares/authMiddleware")
const authorizeRole = require("../middlewares/roleMiddleware")

// Only admin can access this route

router.get("/admin",verifyToken,authorizeRole("admin"),(req,res)=>{
    res.status(200).json({message:"Welcome admin"})
})


// Only manager can access this route
router.get("/manager",verifyToken,authorizeRole("admin","manager"),(req,res)=>{
    res.status(200).json({message:"Welcome manager"})
})


// Only user can access this route
router.get("/user",verifyToken,authorizeRole("admin","manager","user"),(req,res)=>{
    res.status(200).json({message:"Welcome user"})
})



module.exports = router

