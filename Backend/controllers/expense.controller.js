import Expense from "../model/expense.model.js"

export const addExpense = async (req, res, next) => {
  try {
    const { category, amount, emoji, date, user } = req.body.data;

    console.log(category, amount, emoji, date, user);
    const expense = await Expense.create({
     category,
      amount,
      emoji,
      date,
      userId: user._id,
    });

    res.status(201).send({ message: "Expense added successfully", expense });

    // console.log(income)
  } catch (error) {
    next(error);
    console.log(error);
  }
};
export const getAllExpense = async (req, res, next) => {
  try {
    console.log(req.user);
    const userExpenses = await Expense.find({ userId: req.user._id }).sort({
      date: 1,
    });

    res
      .status(200)
      .send({ message: "User Expenses fetched successfully", userExpenses });
  } catch (error) {
    next(error);
    console.log();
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

export const downloadExpenseExcel = async() =>{

}