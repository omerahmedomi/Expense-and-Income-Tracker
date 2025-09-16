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
export const getAllExpense =()=>{

}
export const deleteExpense =()=>{

    
}