import { useContext, useState } from "react";
import { addTask } from "../axios/api";
import { User } from "../context/userContext";
import { ToastContainer } from "react-toastify";
import loadingGif from "../assets/loading.gif"
import { ErrorMsg, SuccessMsg } from "../ToastNotification/toastNotification";

function AddTesk({handleAddTask,handleGetUserPosts}){
     const[formSubmit,setFormSubmit]=useState(false);
     const [formData, setFormData] = useState({
        subject: '',
        message:''
      });

      const{user,authToken}=useContext(User);

      function handleAddTaskForm(e){
        const{name,value}=e.target;

        setFormData(prev=>({
            ...prev,
            [name]:value
        }))
      }

    async function handleFormSubmit(e){
        e.preventDefault();
       try {
          const res=await addTask(formData,user._id,authToken);
          if(res.status==200){
            SuccessMsg("Task Added Successfully");
            await handleGetUserPosts(user._id,authToken)
          }
       } catch (error) {
        ErrorMsg(`${error.response.data.message}`);
        return;
       }


        
    }

    return(
    <>
    <form method="post" onSubmit={handleFormSubmit}>
     <div className="z-10 w-screen absolute min-h-screen left-0 top-0 bg-[rgb(0,0,0,0.40)] flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <div className="flex justify-end">
            <button className="hover:cursor-pointer" type="button" onClick={()=>handleAddTask()}>X</button>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Add Task</h2>
          <div>
            <div className="mb-4">
              <label htmlFor="subject" className="block text-gray-700 font-medium mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="Enter Your Subject"
                value={formData.subject}
               onChange={handleAddTaskForm}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                required
              />
            </div>


            <div className="mb-6">
              <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleAddTaskForm}
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition resize-none"
                required
              />
            </div>

            <div className="mb-6">
              <button className='w-full bg-[#645bff] shadow-lg text-white px-2 py-2 rounded-lg hover:cursor-pointer transition-all'
              type="submit">Add Task { formSubmit && <img src={loadingGif} alt="" className="bg-[#645bff] w-4 h-5"/> }</button>
            </div>
            </div>
            </div>
            </div>
            </form>

             <ToastContainer
              position="top-center"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick={false}
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="dark"
            />
    </>
    )
}

export default AddTesk;