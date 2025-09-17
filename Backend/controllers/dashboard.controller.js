import Expense from "../model/expense.model.js";
import Income from "../model/income.model.js";

export const getDashboardData = async (req, res, next) => {
  try {
    let totalIncome = 0;
    let totalExpense = 0;

    const incomes = await Income.find({ userId: req.user.id }).select("amount");

    incomes.map((income) => {
      totalIncome = totalIncome + income.amount;
    });
    console.log(incomes);
    console.log(totalIncome);

    const expenses = await Expense.find({ userId: req.user.id }).select(
      "amount"
    );

    expenses.map((expense) => {
      totalExpense = totalExpense + expense.amount;
    });
    console.log(totalExpense);

    res.status(200).send({message:"Dashboard data fetched successfully",data:{
        totalIncome,
        totalExpense
    }});
  } catch (error) {
    next(error);
    console.log(error);
  }
};
