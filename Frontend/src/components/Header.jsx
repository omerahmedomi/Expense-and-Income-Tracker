import {
  HandCoins,
  LayoutDashboard,
  LogOut,
  MenuIcon,
  Wallet2,
  XIcon,
} from "lucide-react";
import React, { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Toaster from 'react-hot-toast'
import { UserContext } from "../context/UserContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
const navigate = useNavigate()
const {clearUser} = useContext(UserContext)
  const Tabs = [
    {
      text: "dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      text: "income",
      icon: <Wallet2 size={20} />,
    },
    {
      text: "expense",
      icon: <HandCoins size={20} />,
    },
  ];
  const [Tab, setTab] = useState(Tabs[0].text);

  const logOut = () =>{
    localStorage.clear();
    clearUser();
    navigate("/login");
  }
  return (
    <div className="flex z-50 py-4 px-6 gap-x-6 items-center border-b border-gray-200 sticky top-0 bg-white  ">
      {/* <Toaster/> */}

      <span
        className="min-[1105px]:hidden cursor-pointer"
        onClick={() => setIsMenuOpen((prev) => !prev)}
      >
        {isMenuOpen ? <XIcon /> : <MenuIcon />}
      </span>
      <h1 className="text-2xl text-purple-600 font-bold ">Expense Tracker</h1>

      <div
        className={`shadow  transition-all duration-800 ease-in-out flex flex-col items-center w-64 h-svh absolute gap-y-5 top-full left-0 min-[1105px]:translate-x-0  bg-white z-50  ${
          isMenuOpen ? " translate-x-0" : " -translate-x-full"
        }`}
      >
        <div className="size-20 bg-green-300 rounded-full mt-6 ">
          <img src="" alt="" className=" rounded-full h-full w-full" />
        </div>
        <h2 className="full-name font-semibold">Umer Ahmed</h2>

        <ul className="navs space-y-5 *:w-55 *:px-5 *:py-3 *:rounded-md">
          {Tabs.map((tab, index) => (
            <NavLink
              key={index}
              to={`/${tab.text}`}
              className={({ isActive }) =>
                `flex gap-x-4 cursor-pointer  items-center ${
                  isActive && "bg-purple-600 text-white"
                } `
              }
              // ${
              //   Tab == tab.text && "bg-purple-600 text-white"
              // } ${
              //   !(Tab == tab.text) &&
              //   "hover:bg-purple-100 transition-colors duration-300"
              // }
              // onClick={() => setTab(Tabs[index].text)}
            >
              <span>{tab.icon}</span>
              <p>{tab.text.split("")[0].toUpperCase() + tab.text.slice(1)}</p>
            </NavLink>
          ))}
          <li className="flex gap-x-4 items-center cursor-pointer hover:bg-purple-100 transition-colors duration-300" 
          onClick={logOut}
          >
            <span>
              <LogOut size={20} />
            </span>
            <p>Logout</p>
          </li>
          {/* <li className="flex gap-x-4 items-center">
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
           */}
        </ul>
      </div>
    </div>
  );
};

export default Header;
