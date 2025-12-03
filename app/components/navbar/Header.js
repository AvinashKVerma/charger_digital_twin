// import React from "react";
// export default function Header() {
//   return <div className="max-h-[42px]">Header</div>;
// }

import HomeIcon from "../icons/navbar/HomeIcon";
import ArrowIcon from "../icons/navbar/ArrowIcon";
import SearchIcon from "../icons/navbar/SearchIcon";
import NotificationBell from "../icons/navbar/NotificationBell";
import HelpIcon from "../icons/navbar/HelpIcon";
import { Exo_2 } from "next/font/google";
import FilterTextIcon from "../icons/navbar/FilterTextIcon";
import PlusIcon from "../icons/navbar/PlusIcon";

const exo2 = Exo_2({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // add what you need
  variable: "--font-exo2",
});

export default function Header() {
  return (
    <header className="w-full h-[42px] flex items-center justify-between bg-[#060A10]">
      {/* LEFT: Breadcrumbs */}
      <div className="flex items-center gap-3 text-[#F0F0F0] max-w-[212px] max-h-5">
        <HomeIcon className="w-5 h-5" />
        <div className="flex gap-0.5 items-center">
          <ArrowIcon className="w-4 h-4" />

          <span className="font-exo2 font-normal text-base leading-[1.11] tracking-normal">
            Charger Management
          </span>
        </div>
      </div>

      <div className="flex items-center gap-11">
        <div className="flex items-center gap-6 h-[42px]">
          {/* Search Box */}
          <div
            className="flex items-center rounded-sm p-[0.6px] h-full"
            style={{
              background:
                "linear-gradient(154.91deg, rgba(173, 183, 210, 0.4) 7.86%, rgba(255, 255, 255, 0.0001) 38.39%, rgba(255, 255, 255, 0.0001) 53.66%, rgba(173, 183, 210, 0.1) 84.19%)",
            }}
          >
            {/* Inner Content */}
            <div className="flex items-center gap-2.5 justify-center rounded-sm px-2 py-1 bg-[#060A10] h-full text-[#F0F0F0] font-exo2 font-normal text-base leading-[1.11]">
              Vendor
              <ArrowIcon rotate={90} className="w-6 h-6" color="#F0F0F0" />
            </div>
          </div>

          <div className="w-[352px] max-h-[42px] rounded-sm bg-[#23344D]/50 p-3.5 flex justify-between">
            <div className="flex items-center gap-2 border border-transparent focus:border-[#ADB7D2]">
              <SearchIcon className="w-4 h-4" />
              <input
                type="text"
                placeholder="Charger/Hub"
                className="text-[#F0F0F0] text-[12px] placeholder-[#F0F0F0] outline-none"
              />
            </div>
            <div className="flex items-center gap-1 text-[#F0F0F0] text-[12px] leading-[1.11]">
              All
              <ArrowIcon
                rotate={90}
                className="w-[18.92px] h-[18.92px]"
                color="#F0F0F0"
              />
            </div>
          </div>

          {/* Filter Button */}
          <button className="flex items-center bg-white/5 border h-full border-[#ADB7D2] px-2 py-1 rounded-sm hover:bg-white/10">
            <FilterTextIcon color="#F0F0F0" className="w-5 h-5" />
            <span className="text-[#F0F0F0] text-[14px] font-normal leading-[1.11]">
              Filter
            </span>
          </button>
        </div>

        {/* RIGHT: Help, Notifications, Profile */}
        <div className="flex items-center gap-6">
          <NotificationBell showDot={true} className="w-10 h-10" />
          <HelpIcon className="w-10 h-10" />
          <PlusIcon className="w-10 h-10" />
        </div>
      </div>
    </header>
  );
}
