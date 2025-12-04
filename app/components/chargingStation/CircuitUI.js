import React from "react";
import ConnectionIcon from "../icons/chargingStation/ConnectionIcon";
import BrokenConnectionIcon from "../icons/chargingStation/BrokenConnectionIcon";

export default function CircuitUI() {
  return (
    <div className="absolute top-[332px] left-1/2 -translate-x-1/2 w-[211px] h-[136px] rounded-xl bg-[#141824] px-[7px] font-dm-sans">
      <div className="absolute h-5 top-7 border-b-0 border-[1.81px] left-1/2 w-[55%] -translate-x-1/2 border-[#3E4D6A]">
        <div className="absolute -top-1.5 left-[13.5%] rounded-xs w-[13px] h-2.5 bg-[#1B9BC9]">
          <span className="text-[#F0F0F0] text-[8px] absolute -top-3">FU1</span>
        </div>

        <div className="absolute -top-1.5 left-[77.5%] rounded-xs w-[13px] h-2.5 bg-[#1B9BC9]">
          <span className="text-[#F0F0F0] text-[8px] absolute -top-3">FU2</span>
        </div>
      </div>

      <div className="flex-col flex">
        <span className="absolute top-1.5 left-1/2 -translate-x-1/2 text-[#F0F0F0] text-[8px]">
          KM31
        </span>
        <ConnectionIcon className="absolute top-5 left-1/2 -translate-x-1/2 w-[39px] h-[17px]" />
      </div>

      <div className="flex gap-4">
        <ConnectionIcon
          rotate={90}
          className="absolute top-[46px] left-[23%] -translate-x-1/2 w-[39px] h-[17px]"
        />
        <span className="absolute top-[45px] left-[38%] -translate-x-1/2 w-[39px] h-[17px] text-[#F0F0F0] text-[8px]">
          KM11
        </span>
      </div>

      <div className="flex gap-4">
        <ConnectionIcon
          rotate={90}
          className="absolute top-[46px] left-[77%] -translate-x-1/2 w-[39px] h-[17px]"
        />

        <span className="absolute top-[45px] left-[92%] -translate-x-1/2 w-[39px] h-[17px] text-[#F0F0F0] text-[8px]">
          KM22
        </span>
      </div>

      <div className="absolute h-[34px] top-[74px] border-b-0 border-[1.81px] left-1/2 w-[37%] -translate-x-1/2 border-[#3E4D6A] z-0"></div>
      <div className="absolute top-[65.51px] left-1/2 -translate-x-1/2 w-5 h-[17px] z-10 bg-[#141824]"></div>
      <div className="flex flex-col">
        <span className="absolute top-[84px] left-1/2 -translate-x-1/2 text-[#F0F0F0] text-[8px]">
          KM32
        </span>
        <BrokenConnectionIcon className="z-20 absolute top-[65.51px] left-1/2 -translate-x-1/2 w-[39px] h-[17px]" />
      </div>
      <div className="absolute h-[34px] top-[107px] border-t-[1.81px] left-[18%] w-[28.2%] -translate-x-1/2 border-[#3E4D6A] z-0"></div>
      <div className="absolute h-[34px] top-[107px] border-t-[1.81px] left-[81.7%] w-[28.2%] -translate-x-1/2 border-[#3E4D6A] z-0"></div>
      <div className="flex flex-col">
        <span className="absolute top-[117px] left-1/6 -translate-x-1/2 text-[#F0F0F0] text-[8px]">
          KM12
        </span>
        <ConnectionIcon className="absolute top-25 left-1/6 -translate-x-1/2 w-[39px] h-[17px]" />
      </div>
      <div className="flex flex-col">
        <span className="absolute top-[117px] left-5/6 -translate-x-1/2 text-[#F0F0F0] text-[8px]">
          KM12
        </span>
        <ConnectionIcon className="absolute top-25 left-5/6 -translate-x-1/2 w-[39px] h-[17px]" />
      </div>
    </div>
  );
}
