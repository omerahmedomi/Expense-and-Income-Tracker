import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import {
  CreditCard,
  CreditCardIcon,
  LucideCreditCard,
  IdCard,
  Wallet2,
  HandCoins,
  DollarSign,
  ShoppingCart,
  ArrowRight,
  Loader,
} from "lucide-react";
import useUserAuth from "../hooks/useUserAuth";
import Transacton from "../components/Transacton";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import { Capitalize } from "../utils/helper";
import { NavLink } from "react-router-dom";
import CustomPieChart from "../components/Charts/CustomPieChart";
import CustomBarChart from "../components/Charts/CustomBarChart";
import moment from "moment";

const Dashboard = () => {
  // useUserAuth()
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const fetchDashboardData = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.DASHBOARD.GET_DATA);
      console.log(response);
      setData(response.data.data);
      console.log(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchDashboardData();
    console.log(data);
  }, []);
  // if(loading){
  //   return <div><Loader/></div>
  // }

  // if(loading){
  //   return <div className="min-[1105px]:ml-64"><Loader/></div>
  // }
  return (
    <>
      <Header />
      <div className=" min-[1105px]:ml-64 contents-wrapper px-5 py-6 space-y-6">
        {loading ? (
          <Loader className="mx-auto" />
        ) : (
          <>
            <div className="amounts flex flex-col md:flex-row space-y-6 md:space-y-0 md:gap-x-6 *:md:flex-1">
              <div className="total-balance flex items-center gap-x-6 px-6 py-6 rounded-2xl shadow border border-blue-50">
                <span className="rounded-full bg-purple-500 p-4">
                  <CreditCardIcon className="text-white" size={25} />
                </span>
                <div className="space-y-1">
                  <h3 className=" text-sm text-gray-500">Total Balance</h3>
                  <p className=" text-[22px] ">
                    USD{" "}
                    {(data?.totalIncome - data?.totalExpense).toLocaleString(
                      "en",
                      { useGrouping: true }
                    )}
                  </p>
                </div>
              </div>
              <div className="total-balance flex items-center gap-x-6 px-6 py-6 rounded-2xl shadow border border-blue-50">
                <span className="rounded-full bg-orange-500 p-4">
                  <Wallet2 className="text-white" size={25} />
                </span>
                <div className="space-y-1">
                  <h3 className=" text-sm text-gray-500">Total Income</h3>
                  <p className=" text-[22px]">
                    USD{" "}
                    {data?.totalIncome.toLocaleString("en", {
                      useGrouping: true,
                    })}
                  </p>
                </div>
              </div>
              <div className="total-balance flex items-center gap-x-6 px-6 py-6 rounded-2xl shadow border border-blue-50">
                <span className="rounded-full bg-red-500 p-4">
                  <HandCoins className="text-white" size={25} />
                </span>
                <div className="space-y-1">
                  <h3 className=" text-sm text-gray-500">Total Expense</h3>
                  <p className=" text-[22px]">
                    USD{" "}
                    {data?.totalExpense.toLocaleString("en", {
                      useGrouping: true,
                    })}
                  </p>
                </div>
              </div>
            </div>
            <div className="extra-info space-y-6 md:grid grid-cols-2 gap-x-6 *:md:h-100">
              <div className="recent-transactions px-6 py-6 rounded-2xl shadow border border-blue-50 space-y-7">
                <div className="flex justify-between">
                  <p className="text-lg">Recent Transactions</p>
                  <div className="space-x-2 flex items-center">
                    <NavLink
                      to={"/income"}
                      className=" border border-blue-50 bg-purple-50 rounded-lg px-2  min-[400px]:px-4 py-1 text-xs hover:text-purple-500 transition flex items-center gap-x-1 cursor-pointer "
                    >
                      Income
                      <DollarSign size={15} />
                    </NavLink>
                    <NavLink
                      to={"/expense"}
                      className="border border-blue-50 bg-purple-50 rounded-lg px-2 min-[400px]:px-4 py-1 text-xs flex items-center justify gap-x-1 hover:text-purple-500 transition cursor-pointer"
                    >
                      Expense
                      <ShoppingCart size={15} />
                    </NavLink>
                  </div>
                </div>
                <div className="space-y-2 mt-2">
                  {data.recentTransactions.map((transaction) => (
                    <Transacton
                      where={"dashboard"}
                      data={transaction}
                      type={Capitalize(transaction.type)}
                    />
                  ))}
                </div>
              </div>
              <div className="finance-overview h-100 px-6 py-6 rounded-2xl shadow border border-blue-50">
                <p className="text-lg">Finance Overview</p>
                <CustomPieChart
                  colors={["purple", "orange", "red"]}
                  data={[
                    {
                      name: "Total Balance",
                      amount: data.totalIncome - data.totalExpense,
                    },
                    {
                      name: "Total Income",
                      amount: data.totalIncome,
                    },
                    {
                      name: "Total Expense",
                      amount: data.totalExpense,
                    },
                  ]}
                />
              </div>
              <div className="expense-transactions px-6 py-6 rounded-2xl shadow border border-blue-50 space-y-7 ">
                <div className="flex justify-between items-start">
                  <p className="text-lg">Expense Transactions</p>
                  <button className="border border-blue-50 bg-purple-50 rounded-lg px-2 min-[400px]:px-4 py-1 text-xs flex items-center justify gap-x-1 hover:text-purple-500 transition cursor-pointer">
                    See More
                    <ArrowRight size={15} />
                  </button>
                </div>
                <div className="space-y-2 mt-2">
                  {data.recentExpenses.map((transaction) => (
                    <Transacton
                      where={"dashboard"}
                      data={transaction}
                      type="Expense"
                    />
                  ))}
                </div>
              </div>
              <div className="last-30-expense px-6 py-6 h-100 rounded-2xl shadow border border-blue-50">
                <p className="text-lg">Last 30 Days Expenses </p>
                <CustomBarChart  data={data.last30DaysExpense.map((expense,index)=>({
                  ...expense,month:moment().month(expense.date).format('MMM')
                }))}/>
              </div>
              <div className="recent-income px-6 py-6 rounded-2xl shadow border border-blue-50 space-y-7">
                <div className="flex justify-between items-start">
                  <p className="text-lg">Recent Income </p>
                  <button className="border border-blue-50 bg-purple-50 rounded-lg px-2 min-[400px]:px-4 py-1 text-xs flex items-center justify gap-x-1 hover:text-purple-500 transition cursor-pointer">
                    See More
                    <ArrowRight size={15} />
                  </button>
                </div>
                <div className="space-y-2 mt-2">
                  {/* <Transacton where={"dashboard"} />
                  <Transacton where={"dashboard"} /> */}

                  {data.recentIncomes.map((transaction) => (
                    <Transacton
                      where={"dashboard"}
                      data={transaction}
                      type="Income"
                    />
                  ))}
                </div>
              </div>
              <div className="last-60-income px-6 py-6 h-100 rounded-2xl shadow border border-blue-50 ">
                <p className="text-lg">Last 60 Days Income </p>
                <CustomPieChart
                 colors={["green", "orange", "red"]}
                  data={(data.last60DaysIncome || []).map((i) => ({
                    name: i.source,
                    amount: i.amount,
                  }))}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};


export default Dashboard;
