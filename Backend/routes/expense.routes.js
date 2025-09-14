import { Router } from "express";
import { addExpense, deleteExpense, getAllExpense } from "../controllers/expense.controller.js";

const expenseRoutes = Router()

expenseRoutes.post('/add',addExpense)
expenseRoutes.get('/get',getAllExpense)
expenseRoutes.delete("/:id",deleteExpense)

export default expenseRoutes