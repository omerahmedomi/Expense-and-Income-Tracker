import React from 'react'
import { TrendingUpDown } from "lucide-react";


const SideCard = () => {
  return (
    <div className="bg-purple-50 hidden  w-full  md:flex flex-col justify-between relative">
      <div className="bg-purple-600 size-40 rounded-4xl  rounded-tl-none rounded-tr-2xl rounded-bl-2xl" />
      <div className="bg-violet-700 w-40 h-60 self-end flex justify-end items-center rounded-l-[45px]">
        <div className="w-35 h-50 rounded-l-[25px] bg-purple-50 "></div>
      </div>
      <div className="bg-purple-600 size-40 rounded-4xl  rounded-bl-none rounded-br-2xl rounded-tl-2xl " />

      <div className="absolute top-10 flex gap-x-7 p-4 rounded-xl items-center bg-white right-1/2 translate-x-1/2 w-9/10 drop-shadow">
        <span className="rounded-full size-12 bg-purple-600  flex justify-center items-center">
          {" "}
          <TrendingUpDown  className=" text-white " size={28} />
        </span>

        <div className="space-y-1 ">
          <h3 className="text-xs text-gray-600">
            Track Your Income & Expenses Easily
          </h3>
          <p className="text-xl ">USD 430,000</p>
        </div>
      </div>

      <div className="absolute bottom-10 flex gap-x-7  rounded-xl items-center  right-1/2 translate-x-1/2 w-9/10 drop-shadow h-70 ">
        <img src="./authcard.png" alt="data-card" />
      </div>
    </div>
  );
}

export default SideCard