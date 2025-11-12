import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

//cors config
export const corsConfig={
    origin:"http://localhost:5173",
    method:["GET","POST","PUT","PATCH","DELETE"],
    credential: true
}


// hash password
export async function hashPassword(password){
    return await bcrypt.hash(password,8);
}

// comapare plain password with hash password
export async function comparePassword(password,hashPassword){
     return await bcrypt.compare(password,hashPassword);
}


// generate Jwt Token
export async function generateToken({id,name,email}){
    return await jwt.sign({id,name,email},process.env.JWT_SECRET_KEY,{
        expiresIn:"30d"
    });
}


// verify Jwt Token
export async function verifyJwtToken(req,res,next){

    const token=req.headers.authorization?.split(" ")[1];
                           
    if(!token) return res.status(401).json({"message":"No Token Found"})

    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET_KEY);
        req.user=decoded;
        next();
    }catch(err){
        res.status(403).json({"message":"Invalid Token"});
    }
}


