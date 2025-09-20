import React from "react";
import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell,Legend } from "recharts";
import CustomTooltip from "./CustomTooltip";
import CustomLegend from "./CustomLegend";

const CustomPieChart = ({ data,colors }) => {
  return (
    <ResponsiveContainer width={"100%"} height={350}>
      <PieChart className={" "}>
        <Pie
          
          data={data}
          dataKey={"amount"}
          nameKey={"name"}
          innerRadius={100}
          outerRadius={130}
          labelLine={false}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index]} />
          ))}
        </Pie>
        <Tooltip content={CustomTooltip} />
        <Legend content={CustomLegend}/>
      </PieChart>
    </ResponsiveContainer>
  );
};

export default CustomPieChart;
