import React from "react";
import Logo from "../icons/Logo";
import DashboardIcon from "../icons/menuIcons/DashboardIcon";
import HubIcon from "../icons/menuIcons/HubIcon";
import FaultsIcon from "../icons/menuIcons/FaultsIcon";
import AlarmsIcon from "../icons/menuIcons/AlarmsIcon";
import UsersIcon from "../icons/menuIcons/UsersIcon";
import TicketsIcon from "../icons/menuIcons/TicketsIcon";
import ChargersIcon from "../icons/menuIcons/ChargersIcon";
import Footer from "./Footer";

const Sidebar = () => {
  return (
    <div className="bg-[#0D1829] w-[97px] h-screen border-r-[#383838] border-r-[0.5px] flex flex-col justify-between z-10">
      <div className="flex flex-col">
        <div className="flex justify-center h-[130px] items-center">
          <Logo />
        </div>

        {/* 🔥 Scrollable menu section */}
        <div className="overflow-y-auto h-[calc(100vh-130px-90px)] flex flex-col items-center gap-6 py-4">
          <div className="shrink-0">
            <DashboardIcon />
          </div>
          <div className="shrink-0">
            <HubIcon />
          </div>
          <div className="shrink-0">
            <ChargersIcon color="#87C445" />
          </div>
          <div className="shrink-0">
            <FaultsIcon />
          </div>
          <div className="shrink-0">
            <AlarmsIcon />
          </div>
          <div className="shrink-0">
            <UsersIcon />
          </div>
          <div className="shrink-0">
            <TicketsIcon />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <Footer />
      </div>
    </div>
  );
};

export default Sidebar;
