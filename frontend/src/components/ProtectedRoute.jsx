import { useContext, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { User } from '../context/userContext';

const ProtectedRoute = ({ children }) => {
  //const isAuthenticated = localStorage.getItem('authToken');

  const {authToken}=useContext(User);
  
    useEffect(()=>{
    },[authToken])
 
  
  if (authToken=="") {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

export default ProtectedRoute;