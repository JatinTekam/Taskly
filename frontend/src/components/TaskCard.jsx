import { useContext } from "react";
import rightpng from "../assets/right.png"
import wrongpng from "../assets/wrong.png"
import deletepng from "../assets/delete.png"
import { deleteTask, updateStatus } from "../axios/api";
import { User } from "../context/userContext";
import { ErrorMsg, SuccessMsg } from "../ToastNotification/toastNotification";
import { Await } from "react-router-dom";
import { ToastContainer } from "react-toastify";

function TaskCard({subject,message,status,date,taskId,handleGetUserPosts}){

    const{user,authToken}=useContext(User);
   
   async function handleTaskCompleted(id){
    const obj={status:"Completed"};
    try {
        const res=await updateStatus(id,obj,authToken);
        if(res.status==200){
            SuccessMsg("Task Updated");
            await handleGetUserPosts(user._id,authToken)
            return;
        }
    } catch (error) {
        ErrorMsg(`${error.response.data.message}`);
        return;
    }
    }

    async function handleTaskNotCompleted(id){
        const obj={status:"Not Completed"};
    try {
        const res=await updateStatus(id,obj,authToken);
        if(res.status==200){
            SuccessMsg("Task Updated");
            await handleGetUserPosts(user._id,authToken)
            return;
        }
    } catch (error) {
        ErrorMsg(`${error.response.data.message}`);
        return;
    }
    }


  async function handleDeleteTask(id){
    try {
        const res=await deleteTask(id,authToken);
        if(res.status==200){
            await handleGetUserPosts(user._id,authToken)
            return;
        }
    } catch (error) {
        ErrorMsg(`${error.response.data.message}`);
        return;
    }
    }

    return(
    <>
    <div className="w-100  p-2">
         <div className="bg-white w-full  rounded-lg shadow-sm border border-gray-200 p-5 flex items-start gap-4 hover:shadow-md transition-shadow">
        <div className="flex-1">
          <h3 className="font-bold text-gray-900">{subject}</h3>
          <p className="text-sm text-gray-600 mt-1">{message}</p>
          <div className="flex items-center gap-3 mt-3 text-xs">
            <span className="flex items-center text-gray-500">{date}</span>
          </div>
          <div className="flex  justify-between">
             {
                status=="Pending" && <p className="mt-3 p-1 bg-yellow-400 w-22 text-center rounded-lg text-white">{status}</p>
             }
            {
                status=="Completed" && <p className="mt-3 p-1 bg-green-400 w-22 rounded-lg text-white">Completed</p>
            }
            {
                status=="Not Completed" && <p className="mt-3 p-1 bg-red-400 w-30 rounded-lg text-white">Not Completed</p>
            }
            <div className="flex gap-2">
                <button className="rounded-xl hover:cursor-pointer" onClick={()=>handleTaskCompleted(taskId)}><img src={rightpng} alt="" className="w-8 h-8"/></button>
                <button className="rounded-xl hover:cursor-pointer" onClick={()=>handleTaskNotCompleted(taskId)}><img src={wrongpng} alt="" className="w-8 h-8"/></button>
                <button className="rounded-xl hover:cursor-pointer" onClick={()=>handleDeleteTask(taskId)}><img src={deletepng} alt="" className="w-8 h-8"/></button>
            </div>
          </div>
        </div>
      </div> 
    </div>

      <ToastContainer
              position="top-center"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick={true}
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="dark"
            />
    </>
    )
}

export default TaskCard;