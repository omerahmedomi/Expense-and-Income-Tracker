import React from "react";

const CustomBarChartTooltip = ({ active, payload }) => {
   
  if (active && payload && payload.length) {
    //  console.log("Payload",payload);
     const { _id, amount,category,source ,date} = payload[0].payload;
    return (
      <div className="bg-white shadow-md rounded-lg p-2 border border-gray-300">
        <p className="text-xs font-semibold text-purple-800 mb-1 capitalize">
          {category || source}
        </p>
        <p className="text-sm text-gray-600">
          Amount:{" "}
          <span className="text-sm font-medium text-gray-900">
            {amount}
          </span>
        </p>
      </div>
    );
  }
  return null;
};

export default CustomBarChartTooltip;
