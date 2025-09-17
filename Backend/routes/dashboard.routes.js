import { Router } from "express";
import { getDashboardData } from "../controllers/dashboard.controller.js";
import protect from "../middlewares/auth.middleware.js";

const dashboardRoutes = Router();
dashboardRoutes.get("/",protect, getDashboardData);

export default dashboardRoutes;
