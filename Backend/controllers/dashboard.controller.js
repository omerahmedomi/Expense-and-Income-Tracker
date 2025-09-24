import Expense from "../model/expense.model.js";
import Income from "../model/income.model.js";

export const getDashboardData = async (req, res, next) => {
  try {
    let totalIncome = 0;
    let totalExpense = 0;
    // let recentIncomes ;
    // let recentExpensess ;
    // let recentTransactions;
    // Total Income Calculation
    const incomes = await Income.find({ userId: req.user.id }).select("amount");

    incomes.map((income) => {
      totalIncome = totalIncome + income.amount;
    });
    console.log(incomes);
    console.log(totalIncome);
    // Total Expense Calculation
    const expenses = await Expense.find({ userId: req.user.id }).select(
      "amount"
    );

    expenses.map((expense) => {
      totalExpense = totalExpense + expense.amount;
    });
    console.log(totalExpense);

    // Recent Income Calculation.

    const recentIncomes = await Income.find({ userId: req.user.id })
      .sort({ date: -1 })
      .limit(4);

    // Recent Expense calculations.

    const recentExpenses = await Expense.find({ userId: req.user.id })
      .sort({
        date: -1,
      })
      .limit(4);

    // Recent transaction calculation .

    const recentTransactions = [
      ...recentIncomes.map((i) => ({ ...i.toObject(), type: "income" })),
      ...recentExpenses.map((e) => ({ ...e.toObject(), type: "expense" })),
    ]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 4);

    // Last 60 Days Income

    const sixtyDaysAgo = new Date();
    sixtyDaysAgo.setDate(sixtyDaysAgo.getDate() - 60);

    const last60DaysIncome = await Income.find({userId:req.user.id,
      date: { $gte: sixtyDaysAgo },
    }).sort({date:-1});

    //Last 30 Days Expense
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const last30DaysExpense = await Expense.find({
      userId: req.user.id,
      date: { $gte: thirtyDaysAgo },
    }).sort({ date: -1 });

    res.status(200).send({
      message: "Dashboard data fetched successfully",
      data: {
        totalIncome,
        totalExpense,
        recentIncomes,
        recentExpenses,
        recentTransactions,
        last60DaysIncome,
        last30DaysExpense
      },
    });
  } catch (error) {
    next(error);
    console.log(error);
  }
};
