import React,{useEffect} from "react";
import Login from "./pages/Login";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
// import SignUp from "./pages/SignUp"

function App() {
  const navigate = useNavigate()
  useEffect(() => {
    
    navigate('/dashboard')
  }, []);
  return (
    <>
      <Header />
      <div className=" min-[1105px]:ml-64 contents-wrapper px-5 py-6 space-y-6">

        <Outlet/>
      </div>
      {/* <Login/> */}
    </>
  );
}

export default App;
