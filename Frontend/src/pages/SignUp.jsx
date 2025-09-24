import React, { useContext, useState } from "react";
import Input from "../components/Input";
import SideCard from "../components/SideCard";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import { UserContext } from "../context/UserContext";

const SignUp = () => {
  const [userInfo, setUserInfo] = useState(null);
  const [error, setError] = useState("");
  const {  updateUser } = useContext(UserContext);
  const [loading,setLoading] = useState(false)

  const navigate = useNavigate();

  const handleChange = (event) => {
    setError('')
    console.log(userInfo)
    setUserInfo((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  async function signUpUser() {
    if (
      !userInfo?.fullName ||
      !userInfo?.email ||
      !userInfo?.password ||
      !userInfo.confirmPassword
    ) {
      setError("Please fill all the fields");
      return;
    }
    console.log(userInfo?.password,userInfo?.confirmPassword)
    if(userInfo?.password !== userInfo?.confirmPassword)
    {
      setError(`Password confirmation doesn't match`)
      return
    }

    try {
      setLoading(true)
      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        fullName: userInfo.fullName,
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
    } finally{
      setLoading(false)
    }
  }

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
          <p className="text-xs  text-red-600 h-2">{error}</p>
        </div>

        <div className="space-y-6  md:grid grid-cols-2 gap-4">
          <div className="space-y-3">
            <p className="text-sm">Full Name</p>
            <Input
              type="text"
              placeholder="Jhon Doe"
              name="fullName"
              onchange={handleChange}
            />
          </div>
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
          <div className="space-y-3 ">
            <p className="text-sm">Confirm Password</p>
            <Input
              type="password"
              placeholder="Repeat password"
              name="confirmPassword"
              onchange={handleChange}
            />
          </div>
        </div>
        <button
          className="border w-full py-2.5 rounded-md bg-purple-500 text-white text-sm font-semibold cursor-pointer hover:bg-purple-400 transition-colors duration-300"
          onClick={signUpUser}
        >
          {loading ? "SIGNING UP" : "SIGN UP"}
        </button>
        <p className="text-sm">
          Already have an account?
          <Link
            to={"/login"}
            className="ml-1 underline text-purple-600 font-semibold cursor-pointer"
          >
            Login
          </Link>
        </p>
      </div>

      <SideCard />
    </div>
  );
};

export default SignUp;
