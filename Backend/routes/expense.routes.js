import { Router } from "express";
import {
  addExpense,
  deleteExpense,
  downloadExpenseExcel,
  getAllExpense,
} from "../controllers/expense.controller.js";
import protect from "../middlewares/auth.middleware.js";

const expenseRoutes = Router();

expenseRoutes.post("/add", protect, addExpense);
expenseRoutes.get("/get", protect, getAllExpense);
expenseRoutes.delete("/:id", protect, deleteExpense);
expenseRoutes.get("/downloadExcel", protect, downloadExpenseExcel);

export default expenseRoutes;
