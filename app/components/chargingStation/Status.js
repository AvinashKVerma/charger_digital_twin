import React from "react";
import TemperatureIcon from "../icons/chargingStation/TemperatureIcon";
import HumidityIcon from "../icons/chargingStation/HumidityIcon";

export default function Status() {
  return (
    <div className="absolute top-[593px] left-1/2 -translate-x-1/2 w-[211px] h-[47px] rounded-xl bg-[#141824] px-1.5 py-[11px] font-dm-sans flex justify-evenly items-center">
      <div className="flex items-center">
        <TemperatureIcon width={17} height={17} color="#D64336" />
        <span className="font-exo2 text-[10px] font-medium leading-[1.11] text-[#F0F0F0]">
          45°<span className="text-[#AEAEAE] text-[8px] font-normal">C</span>
        </span>
      </div>
      <div className="flex items-center">
        <HumidityIcon width={17} height={17} color="#F0F0F0" />
        <span className="font-exo2 text-[10px] font-medium leading-[1.11] text-[#F0F0F0]">
          30<span className="text-[#AEAEAE] text-[8px] font-normal"> %</span>
        </span>
      </div>
      <div className="flex items-center">
        <TemperatureIcon width={17} height={17} color="#D64336" />
        <span className="font-exo2 text-[10px] font-medium leading-[1.11] text-[#F0F0F0]">
          45°<span className="text-[#AEAEAE] text-[8px] font-normal">C</span>
        </span>
      </div>
    </div>
  );
}
