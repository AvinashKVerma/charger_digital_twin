import React from "react";
import ChargerGun from "./components/icons/chargingStation/ChargerGun";
import ChargingStation from "./components/icons/chargingStation/ChargingStation";
import LanIcon from "./components/icons/chargingStation/LanIcon";
import MemoryIcon from "./components/icons/chargingStation/MemoryIcon";
import SimIcon from "./components/icons/chargingStation/SimIcon";
import TemperatureIcon from "./components/icons/chargingStation/TemperatureIcon";
import WifiIcon from "./components/icons/chargingStation/WifiIcon";
import OutletIcon from "./components/icons/chargingStation/OutletIcon";
import ComponentIcon from "./components/icons/chargingStation/ComponentIcon";
import CircuitUI from "./components/chargingStation/CircuitUI";

const statusClasses = {
  success: `
    bg-[radial-gradient(879.41%_98.61%_at_49.12%_1.33%,rgba(62,255,77,0)_0%,#1ABB22_100%)]
    border-[0.5px] border-[#18871E] text-[#EFEFEF]
  `,
  danger: `
      bg-[radial-gradient(865.93%_97.1%_at_49.18%_2.85%,rgba(231,71,57,0)_0%,#E74739_100%)]
      border-[0.5px] border-[#E74739] text-[#EFEFEF]
    `,
  warning: `
    bg-[radial-gradient(865.93%_97.1%_at_49.18%_2.85%,rgba(255,201,50,0)_0%,#FFC933_100%)]
    border-[0.5px] border-[#FFC933] text-[#EFEFEF]
  `,
  inactive: `
    bg-[#212637]
    border-[0.5px] border-[#434D6E] text-[#3E4D6A]
  `,
};

export default function Home() {
  return (
    <div className="flex items-center relative">
      <div className="absolute top-60 left-0.5">
        <ChargerGun color="#374670" />
      </div>
      <div className="absolute top-[357px] left-7 flex items-center">
        <TemperatureIcon />
        <span className="text-[#F0F0F0] text-[12px]">
          29°<span className="text-[#AEAEAE] text-[10px]">C</span>
        </span>
      </div>
      <div className="absolute left-[70.25px] top-[0.84px] h-[708.910888671875px] w-[342.99px]">
        <ChargingStation />
      </div>
      <div className="absolute top-60 left-[374px]">
        <ChargerGun color="#46EB4F" mirror={true} />
      </div>
      <div className="absolute top-[357px] left-[410px] flex items-center">
        <TemperatureIcon color="#FEC932" />
        <span className="text-[#FEC932] text-[12px]">
          39°<span className="text-[#AEAEAE] text-[10px]">C</span>
        </span>
      </div>
      <div className="absolute top-[72.42px] left-[132.28px] w-[223.57px] h-[575.95px] rounded-[10px] bg-[#0F111D]"></div>
      <div className="absolute top-[82px] left-[139px] w-[210px] h-[65px] rounded-xl bg-[#141824] flex items-center gap-[19px] justify-center">
        <SimIcon active={false} variant="success" />
        <LanIcon active={false} variant="" />
        <WifiIcon active={true} variant="success" />
      </div>

      <div className="absolute top-[155px] left-[139px] w-[211px] h-[106px] rounded-xl bg-[#141824] grid grid-rows-[0.33fr_0.42fr] content-evenly">
        {/* Row 1 */}
        <div className="grid grid-cols-3 place-items-center">
          <StatusBox
            label="CCU1"
            variant="warning"
            className="w-[63px] h-[35px]"
          />
          <StatusBox
            label="TCU"
            variant="danger"
            className="w-[63px] h-[35px]"
          />
          <StatusBox
            label="CCU2"
            variant="success"
            className="w-[63px] h-[35px]"
          />
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-[50px_89px_50px] justify-around place-items-center">
          <StatusBox
            label="PLC1"
            variant="inactive"
            className="w-[50px] h-[45px]"
          />
          <div className="flex w-full h-full justify-evenly items-center bg-[#0B0E18]">
            <div
              className={`w-[38.7%] h-[39.53px] bg-[#212637] border-[0.5px] border-[#434D6E] flex flex-col justify-center items-center gap-px  font-dm-sans font-medium text-xs rounded-[5.56px] ${statusClasses.success}`}
            >
              <div>
                <MemoryIcon />
                <span className="font-dm-sans font-medium text-[12px] leading-[1.11]">
                  UP1
                </span>
              </div>
            </div>
            <div
              className={`w-[38.7%] h-[39.53px] bg-[#212637] border-[0.5px] border-[#434D6E] flex flex-col justify-center items-center gap-px  font-dm-sans font-medium text-xs rounded-[5.56px] ${statusClasses.success}`}
            >
              <MemoryIcon />
              <span className="font-dm-sans font-medium text-xs">UP2</span>
            </div>
          </div>
          <StatusBox
            label="PLC2"
            variant="danger"
            className="w-[50px] h-[45px]"
          />
        </div>
      </div>
      <div className="absolute top-[269px] left-[139px] w-[211px] h-[55px] rounded-xl bg-[#141824] flex items-center justify-between px-[7px]">
        <OutletIcon />
        <div className="flex gap-[3px]">
          <ComponentIcon />
          <ComponentIcon />
          <ComponentIcon />
          <ComponentIcon />
        </div>
      </div>
      <CircuitUI />
    </div>
  );
}

function StatusBox({ label, variant = "inactive", className = "" }) {
  return (
    <div
      className={`
        font-dm-sans font-medium text-xs rounded-[5.56px]
        flex items-center justify-center
        ${statusClasses[variant]}
        ${className}
      `}
    >
      {label}
    </div>
  );
}
