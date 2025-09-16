import Income from "../model/income.model.js";
import User from "../model/user.model.js";


export const addIncome = async (req, res, next) => {
  try {
    const {source,amount,emoji,date,user} = req.body.income

    console.log(source,amount,emoji,date,user)
    const income = await Income.create({source,amount,emoji,date,userId:user._id})

    res.status(201).send({message:"Income added successfully",income})
    

    // console.log(income)
  } catch (error) {
    next(error);
    console.log(error);
  }
};
export const getAllIncome = () => {};
export const deleteIncome = () => {};
