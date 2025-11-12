import { Task } from "../model/task.scheme.js";

async function addTask(subject,message,userId){
    return await Task.create({
        subject:subject,
        message:message,
        userId:userId,
        status:"Pending"
    })
}

async function getTaskByUserId(userId){
    return await Task.find({userId:userId});
}

async function getTaskById(taskId){
    return await Task.findById(taskId);
}

async function deleteTaskById(taskId){
    return await Task.deleteOne({_id:taskId});
}


export const taskService={
   addTask,
   getTaskByUserId,
   getTaskById,
   deleteTaskById
}