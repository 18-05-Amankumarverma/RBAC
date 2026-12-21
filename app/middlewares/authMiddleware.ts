import jwt, { type JwtPayload } from "jsonwebtoken"
import type { Response, Request, NextFunction } from "express"

interface AuthPayload extends JwtPayload{
    id:string,
    role:"admin" | "manager" | "user"
}

declare global {
    namespace Express{
        interface Request{
            user?:AuthPayload
        }
    }
}


const verifyToken = async (req: Request, res: Response<{ message: string }>, next: NextFunction) => {
    let token: string
    let authHeader = req.headers.Authorization || req.headers.authorization
    console.log(authHeader)
    if (authHeader && authHeader.startsWith("Bearer")) {
        token = authHeader.split(" ")[1]

        if (!token) {
            return res.status(404).json({ message: "No token authorization denied" })
        }
        try {
            const decodedToken = jwt.verify(token, process.env.JWT_SECRET)
            if (!decodedToken) {
                return res.status(404).json({ message: "token Verification failed" })
            }

            req.user = decodedToken
            console.log("The decoded user is : ", req.user)
            next()

        }
        catch (error) {
            if (error instanceof Error) {
                console.error("JWT verification error:", error.message);
            }
            return res.status(401).json({ message: "Token verification failed" });
        }


    }
    else {
        return res.status(404).json({ message: "No token Authorization failed" })

    }
}

export default verifyToken
