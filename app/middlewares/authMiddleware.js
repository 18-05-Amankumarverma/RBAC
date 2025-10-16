const jwt = require("jsonwebtoken")

const verifyToken= async (req,res,next)=>{
    let token
    let authHeader = req.headers.Authorization || req.headers.authorization
    console.log(authHeader)
    if(authHeader && authHeader.startsWith("Bearer")){
        token = authHeader.split(" ")[1]

        if(!token){
            return res.status(404).json({message:"No token authorization denied"})
        }
        try{
            const decodedToken = jwt.verify(token,process.env.JWT_SECRET)
            if(!decodedToken){
                return res.status(404).json({message:"token Verification failed"})
            }

            req.user = decodedToken
            console.log("The decoded user is : ",req.user)
            next()

        }
        catch(error){
            console.log(error.message)
            return res.status(404).json({message:"token Verification failed"})
        }
       

    }
    else{
        return res.status(404).json({message:"No token Authorization failed"})

    }
}


module.exports = verifyToken