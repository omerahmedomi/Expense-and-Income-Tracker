import Expense from "../model/expense.model.js"
import xlsx from 'xlsx'

export const addExpense = async (req, res, next) => {
  try {
    const { category, amount, emoji, date, user } = req.body.data;

   
    const expense = await Expense.create({
     category,
      amount,
      emoji,
      date,
      userId: user._id,
    });

    res.status(201).send({ message: "Expense added successfully", expense });

    
  } catch (error) {
    next(error);
    console.log(error);
  }
};
export const getAllExpense = async (req, res, next) => {
  try {
   
    const userExpenses = await Expense.find({ userId: req.user._id }).sort({
      date: 1,
    });

    res
      .status(200)
      .send({ message: "User Expenses fetched successfully", userExpenses });
  } catch (error) {
    next(error);
    console.log(error);
  }
};
export const deleteExpense = async (req,res,next)=>{

 try {
   const { id } = req.params;
   const deletedExpense = await Expense.findByIdAndDelete(id,{new:true})
   res
     .status(200)
     .send({ message: "Expense deleted successfully", deletedExpense });
 } catch (error) {
   console.log(error);
   next(error);
 }

 

    
}

export const downloadExpenseExcel = async(req,res,next) =>{

   try {
     
      const Expenses = await Expense.find({ userId: req.user.id }).sort({
        date: -1,
      });
      
      
      const data = Expenses.map((Expense) => ({
        category: Expense.category,
        amount: Expense.amount,
        date: Expense.date,
      }));
      
      const wb = xlsx.utils.book_new();
      const ws = xlsx.utils.json_to_sheet(data);
      xlsx.utils.book_append_sheet(wb, ws, "Expense");
      xlsx.writeFile(wb, "expense_details.xlsx");
      res.download("expense_details.xlsx");
  
       
  
    } catch (error) {
      next(error);
      console.log(error);
    }
}