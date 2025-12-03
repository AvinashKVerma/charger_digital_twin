import React from "react";
import BackArrowIcon from "../icons/chargerHeader/BackArrowIcon";
import EvStationIcon from "../icons/chargerHeader/EvStationIcon";
import AddIcon from "../icons/chargerHeader/AddIcon";
import DownArrowIcon from "../icons/chargerHeader/DownArrowIcon";

export default function ChargerHeader() {
  return (
    <div className="h-[65px] rounded-t-[25px] bg-[#15172780] w-full flex justify-between items-center px-8">
      <div className="flex items-center gap-[11px]">
        <BackArrowIcon className="w-[26px] h-[26px]" />
        <div className="flex gap-[7px]">
          <EvStationIcon className="w-[26px] h-[26px]" />
          <div className="flex flex-col h-[26px] gap-3.5">
            <span className="font-semibold text-sm leading-[0.28] tracking-[0px] align-middle text-[#F0F0F0]">
              ZYNIND001
            </span>
            <span className="font-normal text-[12px] leading-none tracking-[0px] align-middle text-[#ADB7D2]">
              80 kW-Dual Gun
            </span>
          </div>
        </div>
      </div>
      <div className="flex gap-3 w-[185px] h-[42px] items-center">
        <button className="w-[133px] h-full bg-[#FFFFFF0A] rounded-sm font-normal text-[12px] leading-[1.11] text-[#ADB7D2] shadow-[0px_2px_4px_0px_#01051133] border-[0.6px] border-[#ADB7D24D] flex items-center gap-2 p-2">
          <AddIcon className={"w-[17px] h-[17px]"} color="#ADB7D2" /> Add
          Charger
        </button>
        <DownArrowIcon className="w-10 h-10" />
      </div>
    </div>
  );
}
