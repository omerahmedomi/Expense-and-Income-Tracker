import { Router } from "express";
import { getUserInfo, loginUser, registerUser } from "../controllers/auth.controller.js";
import protect from "../middlewares/auth.middleware.js";

const authRoutes = Router()

authRoutes.post('/login', loginUser)
authRoutes.post('/register', registerUser)
authRoutes.get('/getUser',protect,getUserInfo)



export default authRoutes