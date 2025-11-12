import { useState } from "react";
import { signUp } from "../axios/api";
 import { ToastContainer } from 'react-toastify';
import { ErrorMsg, SuccessMsg } from "../ToastNotification/toastNotification";
import loadingGif from "../assets/loading.gif"

function Signup({handleShowSignup}){
  const[formSubmit,setFormSubmit]=useState(false);

    const [formData, setFormData] = useState({
    name: '',
    email: '',
    password:''
  });

  const handleInput=(e)=>{
    const{name,value}=e.target;

    setFormData(prev=>({
        ...prev,
        [name]:value
    }))
  }

  const handleFormSubmit=async(e)=>{
    e.preventDefault();
    setFormSubmit(true);
    if(formData.name.trim()=="" || formData.password.trim()=="" || formData.email.trim()==""){
        ErrorMsg("All Fields Are Required");
        return;
    }
    try {
      const res=await signUp(formData);
      if(res.status==201){
        SuccessMsg(res.data.message);
        setFormSubmit(false)
        setTimeout(()=>{
          handleShowSignup();
        },5000)
        return;
      }
    } catch (error) {
      if(error.status==409){
        ErrorMsg(`${error.response.data.message}`);
        setFormSubmit(false)
        return;
      }
      ErrorMsg(`${error.response.data.message}`);
      setFormSubmit(false)
      return;
      
    }

    
  }

    return (
    <>
    <form method="post" onSubmit={handleFormSubmit}>
     <div className="z-10 w-screen absolute min-h-screen left-0 bg-[rgb(0,0,0,0.40)] flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <div className="flex justify-end">
            <button className="hover:cursor-pointer" type="button" onClick={()=>handleShowSignup()}>X</button>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Sign up</h2>
          <div>
            <div className="mb-4">
              <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter Your Name"
                value={formData.name}
                onChange={handleInput}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                required
              />
            </div>
             <div className="mb-4">
              <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter Your Email"
                value={formData.email}
                onChange={handleInput}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="password" className="block text-gray-700 font-medium mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter Your Password"
                value={formData.password}
                onChange={handleInput}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                required
              />
            </div>

            <div className="mb-6">
              <button className='w-full flex justify-center gap-2 items-center bg-[#645bff] shadow-lg text-white px-2 py-2 rounded-lg hover:cursor-pointer transition-all'
              type="submit">Sign up { formSubmit && <img src={loadingGif} alt="" className="bg-[#645bff] w-4 h-5"/> }</button>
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

    </>)
}

export default Signup;