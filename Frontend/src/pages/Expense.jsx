import { Plus,Download } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import AddModal from '../components/AddModal';
import useUserAuth from '../hooks/useUserAuth';
import Header from '../components/Header';


const Expense = () => {
// useUserAuth()

  const [isModalOpen,setIsModalOpen] = useState(false)
  return (
    <>
      <Header />
      <div className=" min-[1105px]:ml-64 contents-wrapper px-5 py-6 space-y-6">
        <div className="space-y-6 ">
          <div className="income px-6 py-6 rounded-2xl shadow border border-blue-50  flex justify-between items-center">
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
          <div className="recent-income px-6 py-6 rounded-2xl shadow border border-blue-50 flex justify-between items-start">
            <p className="text-lg">Expense Transaction Details</p>
            <button className="border border-blue-50 bg-purple-50 rounded-lg px-4 py-2 text-xs flex items-center justify gap-x-1 hover:text-purple-500 transition cursor-pointer">
              <Download size={15} />
              Download
            </button>
          </div>
          <AddModal
            isOpen={isModalOpen}
            close={() => setIsModalOpen(false)}
            type="Expense"
          />
        </div>
      </div>
    </>
  );
}

export default Expense