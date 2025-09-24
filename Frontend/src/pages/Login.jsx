import React, { useContext, useState } from "react";
import Input from "../components/Input";
import SideCard from "../components/SideCard";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosInstance";
import { UserContext } from "../context/UserContext";
import axios from "axios";
import { API_PATHS } from "../utils/apiPaths";

const Login = () => {
  const [userInfo, setUserInfo] = useState(null);
  const { user, updateUser } = useContext(UserContext);
  const [loading,setLoading] = useState(false)
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const handleChange = (event) => {
   
    setError("");
    setUserInfo((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const loginUser = async () => {
    if (!userInfo?.email || !userInfo?.password) {
      setError("Please fill all the fields");
      return;
    }
    try {
      setLoading(true)
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email: userInfo.email,
        password: userInfo.password,
      });

    

      const { token, user } = response.data;

      if (token) {
        localStorage.setItem("token", token);
        updateUser(user);
        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error);
      if (error.response && error.response.data.error) {
        setError(error.response.data.error);
      } else {
        setError("Something went wrong. Please try again later.");
      }
    }finally{
      setLoading(false)
    }
  };
  return (
    <div className="flex min-h-svh">
      <div className="flex flex-col px-12 py-8 gap-y-5 w-full  md:w-270 lg:w-440">
        <h1 className="text-purple-600 text-2xl font-bold md:mb-10">
          Expense Tracker
        </h1>
        <div className="space-y-1 mb-2">
          <h2 className="font-semibold text-xl">
            Welcome to Your Expense Tracker
          </h2>
          <p className="text-xs">Please Enter Your Login Details</p>
        </div>
           <p className="text-xs text-red-600 h-1">{error}</p>
        <div className="space-y-6 md:max-w-115">
          <div className="space-y-3">
            <p className="text-sm">Email Address</p>
            <Input
              type="email"
              placeholder="jhon@example.com"
              name="email"
              onchange={handleChange}
            />
          </div>
          <div className="space-y-3 ">
            <p className="text-sm">Password</p>
            <Input
              type="password"
              placeholder="min 8 characters"
              name="password"
              onchange={handleChange}
            />
          </div>
          <button
            className="border w-full py-2.5 rounded-md bg-purple-500 text-white text-sm font-semibold cursor-pointer hover:bg-purple-400 transition-colors duration-300"
            onClick={() => loginUser()}
          >
           {loading ? 'LOGGING IN' : 'LOGIN'}
          </button>
          <p className="text-sm">
            Don't have an account?
            <Link
              to={"/signUp"}
              className="ml-1 underline text-purple-600 font-semibold cursor-pointer"
            >
              SignUp
            </Link>
          </p>
        </div>
      </div>

      <SideCard />
    </div>
  );
};

export default Login;
