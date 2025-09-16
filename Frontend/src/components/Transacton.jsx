import { ForkKnife, Trash2, TrendingDown, TrendingUp } from "lucide-react";
import React from "react";
import moment from 'moment'

const Transacton = ({ type,where,data }) => {
  return (
    <div className=" flex justify-between hover:bg-gray-200 transition-colors duration-200 w-full p-3 rounded-md group">
      <div className="icon-and-source-wrapper flex items-center gap-x-4">
        <div className="icon rounded-full bg-blue-50 p-3 ">
          {data?.emoji || <ForkKnife size={20} className=" " />}
        </div>
        <div className="source text-sm font-semibold"> {data?.source || data?.category}</div>
      </div>
      <div className="date-and-trend-wrapper flex items-center text-xs gap-x-5">
        <p className="date  text-gray-500">{moment(data?.date).format("ll")}</p>
        <button
          className={`delete-transaction invisible group-hover:visible text-gray-400 hover:text-red-500 cursor-pointer transition-colors duration-200 ${
            where == "dashboard" && "hidden"
          } `}
        >
          <Trash2 size={17} />
        </button>
        <div
          className={`trend flex items-center  rounded-md px-3 py-1.5 gap-x-2  ${
            type == "Income"
              ? "bg-green-50 text-green-600"
              : "bg-red-50 text-red-600"
          }`}
        >
          <div>
            <p className="font-semibold">{type == "Income" ? '+':'-'} USD {data?.amount}</p>
          </div>
          <span>
            {type == "Income" ? <TrendingUp size={16} />:<TrendingDown size={16}/>}
           
          </span>
        </div>
      </div>
    </div>
  );
};

export default Transacton;
