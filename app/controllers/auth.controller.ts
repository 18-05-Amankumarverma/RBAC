import User from "../models/userSchema.ts"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import userSchema from "../models/userSchema.ts"
import type { Request, Response } from "express"

export const register = async (
    req: Request<{}, unknown, { username: string, password: string, role: string }>,
    res: Response<{ message: string }>)
    : Promise<void> => {
    try {
        const { username, password, role } = req.body
        const hashedPassword: string = await bcrypt.hash(password, 10)

        const newUser = await User.create({ username, password: hashedPassword, role })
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

export const login = async (
    req: Request<{}, unknown, { username: string, password: string}>,
    res: Response<{ message: string }>):
    Promise<void>=> {
    try {
        const { username, password } = req.body
        const user = await userSchema.findOne({ username })
        if (!user) {
            res.status(400).json({
                message: `user with  ${username} not found ! `
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            res.status(400).json({
                message: `Invalid creadiential`
            })
        }

        const payload = {
            id: user._id,
            role: user.role
        }

        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" })


        res.status(200).json({ token })

    }
    catch (error) {
        res.status(500).json({
            message: "Something get wrong !"
        })
    }
}
