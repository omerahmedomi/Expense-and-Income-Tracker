import React, { useContext, useEffect } from "react";
import Login from "./pages/Login";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import useUserAuth from "./hooks/useUserAuth";
import { UserContext } from "./context/UserContext";
// import SignUp from "./pages/SignUp"

function App() {
  
  const isAuthenticated = !!localStorage.getItem("token");

  return isAuthenticated ? (
    <Navigate to="/dashboard" />
  ) : (
    <Navigate to="/login" />
  );

//   const {user}= useContext(UserContext)

//  useEffect(()=>{
// if(!user) <Navigate to={'/login'}
//  },[])


  // return (
  //   <>
    
  //     <Header />
  //     <div className=" min-[1105px]:ml-64 contents-wrapper px-5 py-6 space-y-6">
  //       <Outlet />
  //     </div>
  //     {/* <Login/> */}
  //   </>
  // );
}

export default App;
