import mongoose from "mongoose";

const taskScheme=new mongoose.Schema({
    subject:{
        type: String,
        required:true
    },
    message:{
        type: String,
        required:true
    },
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    status:{
        type: String,
    }
},{timestamps:true})

export const Task=mongoose.model("Task",taskScheme);
