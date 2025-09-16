import { Router } from "express";
import { addExpense, deleteExpense, getAllExpense } from "../controllers/expense.controller.js";
import protect from "../middlewares/auth.middleware.js";

const expenseRoutes = Router()

expenseRoutes.post('/add',protect,addExpense)
expenseRoutes.get('/get',protect,getAllExpense)
expenseRoutes.delete("/:id",deleteExpense)

export default expenseRoutes