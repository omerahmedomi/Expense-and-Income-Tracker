import React from 'react'

const Navs = () => {
  return (
    <div>
      <div className="size-20 bg-green-300 rounded-full mt-6 ">
        <img src="" alt="" className=" rounded-full h-full w-full" />
      </div>
      <h2 className="full-name font-semibold">Umer Ahmed</h2>
      <ul className="navs space-y-5 *:w-55 *:px-5 *:py-3 *:rounded-md">
        {Tabs.map((tab, index) => (
          <li
            key={index}
            className={`flex gap-x-4 cursor-pointer  items-center ${
              Tab == tab.text && "bg-purple-600 text-white"
            } ${
              !(Tab == tab.text) &&
              "hover:bg-purple-100 transition-colors duration-300"
            }`}
            onClick={() => setTab(Tabs[index].text)}
          >
            <span>{tab.icon}</span>
            <p>{tab.text.split("")[0].toUpperCase() + tab.text.slice(1)}</p>
          </li>
        ))}
        <li className="flex gap-x-4 items-center cursor-pointer hover:bg-purple-100 transition-colors duration-300">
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
  );
}

export default Navs