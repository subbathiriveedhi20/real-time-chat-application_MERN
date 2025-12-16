import React from "react";
import { LuTrendingUpDown } from "react-icons/lu";

import { CARD_2 } from "../../assets/images";
import StatsInfoCard from "../StatsInfoCard";

const AuthLayout = ({ children }) => {
  return (
    <div className="flex">
      <div className="w-screen h-screen md:w-[60vw] px-60 pt-40 pb-12">
        <h2 className="text-lg font-medium text-black">Expense Tracker</h2>
        {children}
      </div>

      <div className="hidden md:block w-[40vw] h-screen bg-violet-50 bg-auth-bg-img bg-cover bg-no-repeat bg-center overflow-hidden p-8 ">
        <div className="w-48 h-48 rounded-[40px] bg-purple-600 absolute -top-7 -left-5" />
        <div className="w-48 h-56 rounded-[40px] border-20 border-fuchsia-600 absolute top-[30%] -right-10" />
        <div className="w-48 h-48 rounded-[40px] bg-violet-500 absolute -bottom-7 -left-5" />

        <div className="grid grid-cols-1 z-20">
          <StatsInfoCard
            info={<LuTrendingUpDown />}
            label="Track your Income & Expenses"
            values="430,000"
            color="bg-primary"
          />
        </div>

        <img src={CARD_2} alt="card" className="w-64 lg:w-[30%] absolute bottom-10 shadow-lg shadow-blue-400/15" />
      </div>
    </div>
  ); 
};

export default AuthLayout;
