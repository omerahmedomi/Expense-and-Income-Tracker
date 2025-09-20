import { ForkKnife, Trash2, TrendingDown, TrendingUp } from "lucide-react";
import React from "react";
import moment from "moment";
import { Capitalize } from "../utils/helper";
import { API_PATHS } from "../utils/apiPaths";
import axiosInstance from "../utils/axiosInstance";
import toast from "react-hot-toast";

const Transacton = ({ type, where, data ,loadData}) => {
  const deleteTransaction = async (req, res, next) => {
    try {
      const response = await axiosInstance.delete(type == "Income" ?  API_PATHS.INCOME.DELETE_INCOME(data._id) : API_PATHS.EXPENSE.DELETE_EXPENSE(data._id))

      console.log(response)
      loadData()

      toast.success(`${type} deleted successfully`,{
        duration:3000
      })
      
    }catch(error){
      console.log(error);
      next(error);
    }
  };
  return (
    <div className=" flex justify-between hover:bg-gray-200 transition-colors duration-200 w-full p-3 rounded-md group gap-x-5">
      <div className="icon-and-source-wrapper flex items-center gap-x-4">
        <div className="icon rounded-full bg-blue-50 p-3 ">
          {
            <span className="text-xl">
              {data?.emoji || <ForkKnife size={20} className=" " />}
            </span>
          }
        </div>
        <div className="source text-sm font-semibold">
          {" "}
          {Capitalize(data?.source) || Capitalize(data?.category)}
        </div>
      </div>
      <div className="date-and-trend-wrapper flex items-center text-xs gap-x-5">
        <p className="date  text-gray-500">{moment(data?.date).format("ll")}</p>
        <button
          className={`delete-transaction invisible group-hover:visible text-gray-400 hover:text-red-500 cursor-pointer transition-colors duration-200 ${
            where == "dashboard" && "hidden"
          } `}
        >
          <Trash2 size={17} onClick={deleteTransaction} />
        </button>
        <div
          className={`trend flex items-center  rounded-md px-3 py-1.5 gap-x-2  ${
            type == "Income"
              ? "bg-green-50 text-green-600"
              : "bg-red-50 text-red-600"
          }`}
        >
          <div>
            <p className="font-semibold">
              {type == "Income" ? "+" : "-"} USD {(data.amount)?.toLocaleString('en',{useGrouping:true})}
            </p>
          </div>
          <span>
            {type == "Income" ? (
              <TrendingUp size={16} />
            ) : (
              <TrendingDown size={16} />
            )}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Transacton;
