import Income from "../model/income.model.js";

export const addIncome = async (req, res, next) => {
  try {
    const { source, amount, emoji, date, user } = req.body.data;

    console.log(source, amount, emoji, date, user);
    const income = await Income.create({
      source,
      amount,
      emoji,
      date,
      userId: user._id,
    });

    res.status(201).send({ message: "Income added successfully", income });

    // console.log(income)
  } catch (error) {
    next(error);
    console.log(error);
  }
};
export const getAllIncome = async (req, res, next) => {
  try {
    console.log(req.user);
    const userIncomes = await Income.find({ userId: req.user._id }).sort({
      date: 1,
    });

    res
      .status(200)
      .send({ message: "User incomes fetched successfully", userIncomes });
  } catch (error) {
    next(error);
    console.log();
  }
};
export const deleteIncome = async (req, res, next) => {
  try {
    const { id } = req.params;
    console.log(req.params);
    const deletedIncome = await Income.findByIdAndDelete(id, { new: true });
    res
      .status(200)
      .send({ message: "Income deleted successfully", deletedIncome });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

export const downloadIncomeExcel = async () =>{

}
