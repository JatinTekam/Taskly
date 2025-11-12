import { useCallback, useContext, useEffect, useState } from "react";
import DashboardLeftComp from "./DashboardLeftComp";
import TaskCard from "./TaskCard";
import AddTask from "./AddTask";
import { User } from "../context/userContext";
import { useNavigate } from "react-router-dom";
import { getUserPosts } from "../axios/api";
import NoTask from "./NoTask";
import { ErrorMsg } from "../ToastNotification/toastNotification";
import menu from "../assets/menu-svgrepo-com.svg"


function Dashboard(){
    const[mobileMenu,setMobileMenu]=useState(false);
    const{authToken,user,userTasks,setUserTasks}=useContext(User);

    const navigate=useNavigate();

    const handleGetUserPosts=useCallback(async(id,token)=>{
        
        try {
            const res=await getUserPosts(id,token);
            if(res.status==200){
                if(res.data.UserTasks.length>0){
                    setUserTasks([...res.data.UserTasks]);
                }
            }
        } catch (error) {
            ErrorMsg(`${error.response.data.message}`);
            return;
        }
    })

    useEffect(()=>{
        if(authToken=="") navigate("/");
        handleGetUserPosts(user._id,authToken)
    },[authToken,userTasks])

    return(<div className=" relative">
    <div className="w-screen relative bg-black">
        <h1 className="text-white text-shadow text-center p-3 text-3xl">Taskly</h1>
        <div className="md:hidden hover:cursor-pointer bg-white absolute w-7 top-3 left-3" onClick={()=>setMobileMenu(!mobileMenu)}><img src={menu} alt=""/></div>
    </div>
    <div className="w-screen h-screen flex">
            <DashboardLeftComp handleGetUserPosts={handleGetUserPosts} mobileMenu={mobileMenu}/>
           <div className="w-screen sm:w-screen h-full overflow-scroll flex flex-wrap gap-3">
           {
            userTasks && userTasks.length > 0 ?
            userTasks.map((task)=>{
                return <div key={task._id}>
                        <TaskCard subject={task.subject}  message={task.message} status={task.status} date={task.createdAt} taskId={task._id} handleGetUserPosts={handleGetUserPosts}/>
                    </div>
                    
            })
            : <NoTask/>
           }
           </div>
    </div>
      
    </div>
    )
}

export default Dashboard;