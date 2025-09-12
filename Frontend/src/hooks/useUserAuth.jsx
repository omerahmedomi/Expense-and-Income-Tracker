import React, { useContext, useEffect, useState } from 'react'
import { UserContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
import axiosInstance from '../utils/axiosInstance';

const useUserAuth = () => {

     const { user, updateUser, clearUser } = useContext(UserContext);
     const navigate = useNavigate();

     useEffect(() => {
       let isMounted = true;
      //  if (user) return;

       const fetchUserInfo = async () => {
         try {
           const response = await axiosInstance.get('/api/v1/auth/getUser'
           );

           if (isMounted && response.data) {
             updateUser(response.data);
           }
         } catch (error) {
           console.error("Failed to fetch user info", error);

           if (isMounted) {
             clearUser();
             navigate("/login");
           }
         }
       };

       fetchUserInfo();

       return () => {
         isMounted = false;
       };
     }, [updateUser, clearUser, navigate, user]);
}

export default useUserAuth