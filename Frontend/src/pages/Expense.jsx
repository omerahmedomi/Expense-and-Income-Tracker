import { Plus, Download, Loader } from "lucide-react";
import React, { useEffect, useState } from "react";
import AddModal from "../components/AddModal";
import useUserAuth from "../hooks/useUserAuth";
import Header from "../components/Header";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import Transacton from "../components/Transacton";
import CustomLineChart from "../components/Charts/CustomLineChart";
import toast from "react-hot-toast";

const Expense = () => {
  useUserAuth()

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [expenses, setExpenses] = useState([]);
  const fetchExpense = async () => {
    try {
      setIsLoading(true);
      const response = await axiosInstance.get(API_PATHS.EXPENSE.GET_ALL_EXPENSE);
      console.log(response);
      setExpenses(response.data.userExpenses);
      console.log(expenses);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

async function downloadExpenseData() {
  try {
    const response = await axiosInstance.get(API_PATHS.EXPENSE.DOWNLOAD_EXPENSE, {
      responseType: "blob", 
    });

   
    const url = window.URL.createObjectURL(
      new Blob([response.data], { type: response.data.type })
    );

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "expense_details.xlsx");
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);

    toast.success("Expense details downloaded successfully.");
  } catch (error) {
    console.log(error);
    toast.error("Failed to download file.");
  }
}


  useEffect(() => {
    fetchExpense()
  }, []);
  return (
    <>
      <Header />
      <div className=" min-[1105px]:ml-64 contents-wrapper px-5 py-6 space-y-6">
        <div className="space-y-6 ">
          <div className="income px-6 py-6 rounded-2xl shadow border border-blue-50 ">
            <div className=" flex justify-between items-center">
              <div className="space-y-2">
                <h3 className="text-lg leading-5">ExpenseOverview </h3>
                <p className="text-xs">
                  {" "}
                  Track your expenses and manage your budget with ease
                </p>
              </div>
              <button
                className="border border-blue-200 bg-purple-50 rounded-lg px-4 py-2 text-xs flex items-center text-nowrap gap-x-2 text-purple-800 hover:text-purple-950 duration-300 transition cursor-pointer font-semibold hover:bg-purple-100 "
                onClick={() => {
                  setIsModalOpen(true);
                }}
              >
                <Plus size={15} />
                <p className="">Add Expense</p>
              </button>
            </div>
            <div className="h-fit mt-5">
              <CustomLineChart data={expenses} />
            </div>
          </div>
          <div className="recent-income px-6 py-6 rounded-2xl shadow border border-blue-50 ">
            <div className="flex justify-between items-start">
              <p className="text-lg">Expense Transaction Details</p>
              <button className="border border-blue-50 bg-purple-50 rounded-lg px-4 py-2 text-xs flex items-center justify gap-x-1 hover:text-purple-500 transition cursor-pointer"
              onClick={downloadExpenseData}
              >
                <Download size={15} />
                Download
              </button>
            </div>

            <div className="expense-trasactions mt-2 space-y-2 ">
              {isLoading ? (
                <Loader className="mx-auto" />
              ) : (
                <div className="md:grid grid-cols-2 gap-3">
                  {expenses?.map((expense, index) => (
                    <Transacton
                      key={index}
                      type={"Expense"}
                      data={expense}
                      loadData={fetchExpense}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          <AddModal
            isOpen={isModalOpen}
            close={() => setIsModalOpen(false)}
            type="Expense"
            loadData={fetchExpense}
          />
        </div>
      </div>
    </>
  );
};

export default Expense;
