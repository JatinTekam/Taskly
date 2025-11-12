import express, { json } from "express";
import {userService} from "../service/user.service.js"; 
import { taskService } from "../service/task.service.js";
import { User } from "../model/user.schema.js";
import { verifyJwtToken } from "../config/config.js";
import { Task } from "../model/task.scheme.js";

const router=express.Router();


router.route("/addTask/:userId").post(verifyJwtToken,async(req,res)=>{
    const{subject,message}=req.body;
    const userId=req.params.userId;
    if(!subject || !message || !userId){
        return res.status(400).body({"message":"All Field Are Required"})
    }

    if(subject.trim()=="" || message.trim()=="" || userId.trim()==""){
       return res.status(400).json({"message":"All Field Are Required"});
    }


  try {

    const user=await userService.findUserById(userId);

   if(user==null){
        return res.status(404).json({"message":`User Not Found`});
   }

   const task=await taskService.addTask(subject,message,userId);

   if(!task) return res.status(400).json({"message":`Task Not Created For ${user.email}`})

    await User.findByIdAndUpdate(
        userId,
        {$push:{tasks: task._id}}
    )
   
   return res.status(200).json({"tasks":task})
    
  } catch (error) {
    return res.status(500).json({"message":`Task Not Created Due To Error`})
  }

})


router.route("/getTask/:userId").get(verifyJwtToken,async(req,res)=>{

    const id=req.params.userId;
    try {
    if(id==undefined) return res.status(404).json({"message":`User Not Found`})

    const allUserTasks=await taskService.getTaskByUserId(id);

    return res.status(200).json({"UserTasks":allUserTasks})
    } catch (error) {
        res.status(404).status(404).json({"message":`User Not Found`});
    }
    
})

router.route("/updateStatus/:taskId").put(verifyJwtToken,async(req,res)=>{

    const {status}=req.body;
    const taskId=req.params.taskId;

    const task=await taskService.getTaskById(taskId);

    if(!task) return res.status(404).json({"message":`Task Not Found`})

    try {
        await Task.findByIdAndUpdate(
            taskId,
            {$set:{status:status}}
        )
        return res.status(200).json();
    } catch (error) {
        return res.status(400).json({"message":`Something Went Wrong Try Again`});
    }

})


router.route("/deleteTask/:taskId").delete(verifyJwtToken,async(req,res)=>{

    const taskId=req.params.taskId;
    try {
        await taskService.deleteTaskById(taskId);
        return res.status(200).json();
    } catch (error) {
        return res.status(400).json({"message":"Task Not Delete Due To Error"});
    }
})

export const taskRoute=router;