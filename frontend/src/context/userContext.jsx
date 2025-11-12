import { createContext, useState } from "react";

export const User=createContext();

export const UserContext=({children})=>{

    const[user,setUser]=useState({});
    const[userTasks,setUserTasks]=useState([]);
    const[authToken,setAuthToken]=useState("");



    return <User.Provider value={{user,setUser,authToken,setAuthToken,userTasks,setUserTasks}}>{children}</User.Provider>
}
