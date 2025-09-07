import { HandCoins, LayoutDashboard, LogOut, MenuIcon, Wallet, Wallet2, XIcon } from "lucide-react";
import React, { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div className="flex py-4 px-6 gap-x-6 items-center shadow relative">
      <span
        className="lg:hidden"
        onClick={() => setIsMenuOpen((prev) => !prev)}
      >
        {isMenuOpen ? <XIcon /> : <MenuIcon />}
      </span>
      <h1 className="text-2xl text-purple-600 font-bold ">Expense Tracker</h1>

      <div
        className={`shadow transition-all duration-1000 ease-in-out flex flex-col items-center w-70 h-svh absolute gap-y-5 top-full left-0 lg:translate-x-0 lg:opacity-100 ${
          isMenuOpen
            ? "opacity-100 translate-x-0"
            : "opacity-0 -translate-x-full"
        }`}
      >
        <div className="size-20 bg-green-300 rounded-full mt-6">
          <img src="" alt="" className=" rounded-full h-full w-full" />
        </div>
        <h2 className="full-name font-semibold">Umer Ahmed</h2>
        <ul className="navs space-y-5 *:w-55 *:px-5 *:py-3 *:rounded-md">
          <li className="flex gap-x-4 w bg-purple-600 text-white items-center">
            <span>
              <LayoutDashboard size={20} />
            </span>
            <p>Dashboard</p>
          </li>
          <li className="flex gap-x-4 items-center">
            <span>
              <Wallet2 size={20} />
            </span>
            <p>Income</p>
          </li>
          <li className="flex gap-x-4 items-center">
            <span>
              <HandCoins size={20} />
            </span>
            <p>Expense</p>
          </li>
          <li className="flex gap-x-4 items-center">
            <span>
              <LogOut size={20} />
            </span>
            <p>Logout</p>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
