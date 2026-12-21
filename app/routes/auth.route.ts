import express from "express"
import type { Express, Router } from "express"
export const router:Router = express.Router()
import {register,login} from "../controllers/auth.controller.js"

router.post("/register",register)
router.post("/login",login)



