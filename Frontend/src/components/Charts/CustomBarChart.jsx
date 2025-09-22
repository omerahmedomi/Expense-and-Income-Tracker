import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import CustomBarChartTooltip from "./CustomBarChartTooltip";


const CustomBarChart = ({ data }) => {
  console.log("Data from Bar", data);
  return (
    <ResponsiveContainer width={"100%"} height={"100%"}>
      <BarChart data={data}>
        <CartesianGrid stroke="none" />
        <XAxis
        key={data._id}
          // dataKey="month"
         
          tick={{ fontSize: 12, fill: "#555" }}
          stroke="none"
        />
        <YAxis tick={{ fontSize: 12, fill: "#555" }} stroke="none" />
        <Tooltip content={<CustomBarChartTooltip/>} />
        <Bar
          dataKey={"amount"}
          className="fill-purple-400 "
          radius={[10, 10, 0, 0]}
        ></Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default CustomBarChart;
