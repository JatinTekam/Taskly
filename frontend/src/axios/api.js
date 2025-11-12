import axios from "axios";

const api=axios.create({
    baseURL:"http://localhost:3000"
})

export async function signUp(data){
    try {
        const res=api.post("/signup",data,{
            headers:{
                "Content-Type":"application/json"
            }
        });
        return res;
    } catch (error) {
        throw error;
    }
}

export async function logIn(data){
    try {
        const res=api.post("/login",data,{
            headers:{
                "Content-Type":"application/json"
            }
        });
        return res;
    } catch (error) {
        throw error;
    }
}


export async function getUserPosts(userId,token){
    try {
        const res=api.get(`/getTask/${userId}`,{
            headers:{
                "Content-Type":"application/json",
                "Authorization": `Bearer ${token}`
            },
            
        });
        return res;
    } catch (error) {
        throw error;
    }
}


export async function addTask(data,userId,token){
    try {
        const res=api.post(`/addTask/${userId}`,data,{
            headers:{
                "Content-Type":"application/json",
                "Authorization": `Bearer ${token}`
            },
            
        });
        return res;
    } catch (error) {
        throw error;
    }
}

export async function updateStatus(taskId,data,token){
    try {
        const res=api.put(`/updateStatus/${taskId}`,data,{
            headers:{
                "Content-Type":"application/json",
                "Authorization": `Bearer ${token}`
            },
            
        });
        return res;
    } catch (error) {
        throw error;
    }
}


export async function deleteTask(taskId,token){
    try {
        const res=api.delete(`/deleteTask/${taskId}`,{
            headers:{
                "Content-Type":"application/json",
                "Authorization": `Bearer ${token}`
            },
            
        });
        return res;
    } catch (error) {
        throw error;
    }
}



