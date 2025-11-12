import express from "express";
import {userService} from "../service/user.service.js";
import { comparePassword, generateToken, hashPassword } from "../config/config.js";


const routes=express.Router();


//// User SignUp
routes.route("/signup")
.post(async(req,res)=>{
    let{name,password,email}=req.body;

    if(!name || !password || !email){
        return res.status(400).json({"message":"All Field Are Required"});
    }

    if(name.trim()=="" || password.trim()=="" || email.trim()==""){
       return res.status(400).json({"message":"All Field Are Required"});
    }

   try {

    password= await hashPassword(password);
    await userService.saveUser(name,password,email);
    return res.status(201).json({"message":"User Signup Successfully"})
    
   } catch (error) {
      if (error.code === 11000) {
            return res.status(409).json({
                message: "Email Already Exists",
            });
        }
   }
})



// User Login
routes.route("/login").post(async(req,res)=>{
    const{email,password}=req.body;

     if(!email || !password){
        return res.status(400).json({"message":"All Field Are Required"});
    }

    if(email.trim()=="" || password.trim()==""){
       return res.status(400).json({"message":"All Field Are Required"});
    }

    try {
      
    const user=await userService.findUserByEmail(email);

    if(user==null){
        return res.status(404).json({"message":`User Not Found With ${email}`});
    }

   //Validate User Password 
   const isvalidPassword=await comparePassword(password,user.password);

    const token= await generateToken({
        id:user._id,
        name:user.name,
        email:user.email
    })

   if(!isvalidPassword) return res.status(400).json({"message":"Wrong Password"})

    return res.status(200).json({"message":"User Login Successfully","user":user,"accessToken":token})
        
    } catch (error) {
        return res.status(500).json({"message":`Not Login With ${email} Due To ${error}`});
    }

})



export const userRoute=routes;