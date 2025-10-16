const User = require("../models/userSchema")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
const userSchema = require("../models/userSchema")

const register = async (req, res) => {
    try {
        const { username, password, role } = req.body
        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = await User.create({ username,password:hashedPassword, role })
        await newUser.save()
        res.status(201).json({
            message: `user regiestered with username ${username}`
        })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            message: "Something get wrong !"
        })
    }
}

const login = async (req, res) => {
    try {
        const { username, password, role } = req.body
        const user = await userSchema.findOne({ username })
        if (!user) {
            res.status(400).json({
                message: `user with  ${username} not found ! `
            })
        }

        const isMatch = await bcrypt.compare(password,user.password)

        if(!isMatch){
            res.status(400).json({
                message: `Invalid creadiential`
            })
        }

        const payload = {
            id:user._id,
            role:user.role
        }

        const token = jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"1h"})


        res.status(200).json({token})

    }
    catch (error) {
        res.status(500).json({
            message: "Something get wrong !"
        })
    }
}

module.exports = {
    register,
    login
}