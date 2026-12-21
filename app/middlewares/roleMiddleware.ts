import type {Request,Response,NextFunction} from "express"

const authorizeRole = (...allowedRoles)=>{
    return (req:Request<{user:string}>,res:Response<{message:string}>,next:NextFunction)=>{
        if(!allowedRoles.includes(req.user.role)){
            return res.status(403).json({message:"Access denied"})
        }
        next()
    }
}

export default authorizeRole