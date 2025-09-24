import { Download, Loader, Plus } from "lucide-react";
import React, { useState } from "react";
import AddModal from "../components/AddModal";
import useUserAuth from "../hooks/useUserAuth";
import Header from "../components/Header";
import Transacton from "../components/Transacton";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import { useEffect } from "react";
import CustomBarChart from "../components/Charts/CustomBarChart";
import moment from "moment";
import toast from "react-hot-toast";

const Income = () => {
  useUserAuth();

  const [incomes, setIncomes] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const fetchIncome = async () => {
    try {
      setIsLoading(true);
      const response = await axiosInstance.get(API_PATHS.INCOME.GET_ALL_INCOME);
      console.log(response);
      setIncomes(response.data.userIncomes);
      console.log(incomes);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

 async function downloadIncomeData() {
   try {
     const response = await axiosInstance.get(
       API_PATHS.INCOME.DOWNLOAD_INCOME,
       {
         responseType: "blob", // IMPORTANT: ensures binary data is handled correctly
       }
     );

     // create a URL for the blob
     const url = window.URL.createObjectURL(
       new Blob([response.data], { type: response.data.type })
     );

     const link = document.createElement("a");
     link.href = url;
     link.setAttribute("download", "income_details.xlsx");
     document.body.appendChild(link);
     link.click();
     link.parentNode.removeChild(link);
     window.URL.revokeObjectURL(url);

     toast.success("Income details downloaded successfully.");
   } catch (error) {
     console.log(error);
     toast.error("Failed to download file.");
   }
 }


  useEffect(() => {
    fetchIncome();
  }, []);

  return (
    <>
      <Header />
      <div className=" min-[1105px]:ml-64 contents-wrapper px-5 py-6 space-y-6">
        <div className="space-y-6">
          <div className="income px-6 py-6 rounded-2xl shadow border border-blue-50 ">
            <div className="flex justify-between items-center">
              <div className="space-y-2">
                <h3 className="text-lg leading-5">Income Overview </h3>
                <p className="text-xs">
                  {" "}
                  Track your earnings overtime and analyze your incomes with
                  ease.{" "}
                </p>
              </div>
              <button
                className="border border-blue-200 bg-purple-50 rounded-lg px-4 py-2 text-xs flex items-center text-nowrap gap-x-2 text-purple-800 hover:text-purple-950 duration-300 transition cursor-pointer font-semibold hover:bg-purple-100"
                onClick={() => setIsModalOpen(true)}
              >
                <Plus size={15} />
                <p className="">Add Income</p>
              </button>
            </div>

            <div className="h-80 mt-5">
              <CustomBarChart
                data={incomes.map((i) => ({
                  ...i,
                  month: moment().month(i.date).format("MMM"),
                }))}
              />
            </div>
          </div>
          <div className="recent-income px-6 py-6 rounded-2xl shadow border border-blue-50 ">
            <div className="flex justify-between items-start">
              <p className="text-lg">Income Transaction Details</p>
              <button className="border border-blue-50 bg-purple-50 rounded-lg px-4 py-2 text-xs flex items-center justify gap-x-1 hover:text-purple-500 transition cursor-pointer"
              onClick={downloadIncomeData}
              >
                <Download size={15} />
                Download
              </button>
            </div>
            <div className="income-trasactions mt-2 space-y-2 ">
              {isLoading ? (
                <Loader className="mx-auto" />
              ) : (
                <div className="md:grid grid-cols-2 gap-3">
                  {incomes?.map((income, index) => (
                    <Transacton
                      key={index}
                      type={"Income"}
                      data={income}
                      loadData={fetchIncome}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
          <AddModal
            isOpen={isModalOpen}
            close={() => setIsModalOpen(false)}
            type="Income"
            loadData={fetchIncome}
          />
        </div>
      </div>
    </>
  );
};

export default Income;
