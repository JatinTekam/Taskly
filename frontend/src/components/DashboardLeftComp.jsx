import { useContext, useEffect, useState } from "react";
import AddTask from "./AddTask";
import { User } from "../context/userContext";

function DashboardLeftComp({handleGetUserPosts,mobileMenu}){

    const[addTask,setAddTask]=useState(false);

    const{user,userTasks}=useContext(User);

    function handleAddTask(){
        setAddTask(!addTask);
    }


    useEffect(()=>{
        console.log(mobileMenu)
    },[mobileMenu])

    return (
        <>
         <div className="w-1/4 mobile flex gap-10 flex-col px-4 md:px-5 items-center h-screen shadow-2xl">
        
            <div className="pt-10 flex flex-col text-center">
                <div className="w-full flex justify-center items-center mb-4">
                    <p className="bg-[#6366F1] lg:w-30 lg:h-30 md:w-20 md:h-20 text-white text-[60px] rounded-[50%] w-40 h-40 flex justify-center items-center">{user.name.charAt(0)}</p>
                </div>
                <p className="lg:text-xl md:text-md ">Hello,</p>
                <p className=" lg:text-xl md:text-md">{user.name}</p>
                <p className=" lg:text-xl md:text-md">{user.email}</p>
            </div>
            <div>
                <button class="flex items-center gap-2 px-4 py-2 bg-[#6366F1] text-white rounded-lg hover:cursor-pointer transition-colors"
                onClick={()=>handleAddTask()}
                >
                Add New Task
                </button>
            </div>
            <div>
                <p>Total Task:-{userTasks && userTasks.length>0 ? userTasks.length : 0}</p>
                <p>Total Task Completed:-0</p>
                <p>Total Task Pending:-0</p>
            </div>
             {addTask && <AddTask handleAddTask={handleAddTask} handleGetUserPosts={handleGetUserPosts}/>}
        </div>








         <div className={`w-1/4 mobile-screen  hidden flex gap-10 flex-col px-4 md:px-5 items-center h-screen shadow-2xl transition-all ${mobileMenu ? "translate-x-[0px]"  : "-translate-x-[300px]"}`}>
        
            <div className="pt-10 flex flex-col text-center">
                <div className="w-full  flex justify-center items-center mb-4">
                    <p className="bg-[#6366F1] w-[70px] h-[70px]  lg:w-30 lg:h-30 md:w-20 md:h-20 text-white text-[60px] rounded-[50%] w-40 h-40 flex justify-center items-center">{user.name.charAt(0)}</p>
                </div>
                <p className="lg:text-xl md:text-md text-[20px]">Hello,</p>
                <p className=" lg:text-xl md:text-md text-[15px]">{user.name}</p>
                <p className=" lg:text-xl md:text-md text-[12px]">{user.email}</p>
            </div>
            <div>
                <button class="flex items-center gap-2 px-4 py-2 bg-[#6366F1] text-white rounded-lg hover:cursor-pointer transition-colors text-[12px] mt-2"
                onClick={()=>handleAddTask()}
                >
                Add New Task
                </button>
            </div>
            <div className="mt-3">
                <p>Total Task:-{userTasks && userTasks.length>0 ? userTasks.length : 0}</p>
                <p> Completed:-0</p>
                <p> Pending:-0</p>
            </div>
             {addTask && <AddTask handleAddTask={handleAddTask} handleGetUserPosts={handleGetUserPosts}/>}
        </div>
        </>
    )
}

export default DashboardLeftComp;