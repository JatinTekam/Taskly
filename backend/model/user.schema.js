import mongoose from "mongoose";

const UserScheme=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name Is Required"],
    },
    password:{
        type:String,
        required:[true,"Password Is Required"]
    },
    email:{
        type:String,
        required:[true,"Email Is Required"],
        unique:true
    },
    tasks:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Task",

        }
    ]

},{timestamps:true})

export const User=mongoose.model("User",UserScheme);