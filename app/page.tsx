"use client";
import React, { useEffect, useState } from "react";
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
import SwitchUI from "./components/chargingStation/SwitchUI";
import Status from "./components/chargingStation/Status";
import CloudIcon from "./components/icons/chargingStation/CloudIcon";
import HumidityIcon from "./components/icons/chargingStation/HumidityIcon";
import BackArrowIcon from "./components/icons/chargerHeader/BackArrowIcon";
import Details from "./components/chargingStation/Details";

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
  const [status, setStatus] = useState<any>({});
  useEffect(() => {
    async function fetchStatus() {
      try {
        const res = await fetch("/api/charger/123/status"); // change path if needed
        if (!res.ok) throw new Error("Failed to fetch notifications");

        const data = await res.json();
        setStatus(data);
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    }

    fetchStatus();
  }, []);

  return (
    <div className="flex my-5">
      <div className="flex flex-col h-full w-[464px]">
        <div className="relative max-w-[464px] aspect-464/711 flex justify-center">
          <div className="absolute top-60 -left-3">
            <ChargerGun color="#374670" />
          </div>
          <div className="absolute top-[357px] left-7 flex items-center">
            <TemperatureIcon />
            <span className="text-[#F0F0F0] text-[12px]">
              29°<span className="text-[#AEAEAE] text-[10px]">C</span>
            </span>
          </div>
          <div className="absolute top-60 left-[368px]">
            <ChargerGun color="#46EB4F" mirror={true} />
          </div>
          <div className="absolute top-[357px] left-[406px] flex items-center">
            <TemperatureIcon color="#FEC932" />
            <span className="text-[#FEC932] text-[12px]">
              39°<span className="text-[#AEAEAE] text-[10px]">C</span>
            </span>
          </div>
          <div className="max-w-[343px] aspect-343/709">
            <ChargingStation />

            <div className="absolute top-[517px] w-[74px] h-[125px] left-[17px] bg-[#141824] flex flex-col items-center justify-center rounded-[5px] gap-2 p-1.5">
              <div className="flex flex-col items-center">
                <CloudIcon />
                <span className="text-[12px] font-medium font-exo2 leading-[1.11] text-[#F0F0F0]">
                  {status.weather || "Clear"}
                </span>
              </div>
              <div className="w-[61px] h-px bg-linear-to-r from-transparent via-[#ADB7D2] to-transparent"></div>
              <div className="flex items-center">
                <TemperatureIcon width={17} height={17} color="#FFC933" />
                <span className="font-exo2 text-[10px] font-medium leading-[1.11] text-[#F0F0F0]">
                  {status.temperature}°
                  <span className="text-[#AEAEAE] text-[8px] font-normal">
                    C
                  </span>
                </span>
              </div>
              <div className="flex items-center">
                <HumidityIcon width={17} height={17} color="#F0F0F0" />
                <span className="font-exo2 text-[10px] font-medium leading-[1.11] text-[#F0F0F0]">
                  30
                  <span className="text-[#AEAEAE] text-[8px] font-normal">
                    {" "}
                    %
                  </span>
                </span>
              </div>
            </div>
            <div className="absolute left-1/2 -translate-x-1/2 w-[223.28px] h-[579px] top-[68px] rounded-[10px] bg-[#0F111D]"></div>
            <div className="absolute top-[82px] left-1/2 -translate-x-1/2 w-[210px] h-[65px] rounded-xl bg-[#141824] flex items-center gap-[19px] justify-center">
              <SimIcon active={status?.connectivity?.sim} variant="success" />
              <LanIcon active={status?.connectivity?.lan} variant="inactive" />
              <WifiIcon active={status?.connectivity?.wifi} variant="success" />
            </div>

            <div className="absolute top-[155px] left-1/2 -translate-x-1/2 w-[211px] h-[106px] rounded-xl bg-[#141824] grid grid-rows-[0.33fr_0.42fr] content-evenly">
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
                      <MemoryIcon className="" />
                      <span className="font-dm-sans font-medium text-[12px] leading-[1.11]">
                        UP1
                      </span>
                    </div>
                  </div>
                  <div
                    className={`w-[38.7%] h-[39.53px] bg-[#212637] border-[0.5px] border-[#434D6E] flex flex-col justify-center items-center gap-px  font-dm-sans font-medium text-xs rounded-[5.56px] ${statusClasses.success}`}
                  >
                    <MemoryIcon className="" />
                    <span className="font-dm-sans font-medium text-xs">
                      UP2
                    </span>
                  </div>
                </div>
                <StatusBox
                  label="PLC2"
                  variant="danger"
                  className="w-[50px] h-[45px]"
                />
              </div>
            </div>
            <div className="absolute top-[269px] left-1/2 -translate-x-1/2 w-[211px] h-[55px] rounded-xl bg-[#141824] flex items-center justify-between px-[7px]">
              <OutletIcon className="" />
              <div className="flex gap-[3px]">
                <ComponentIcon className="" />
                <ComponentIcon className="" />
                <ComponentIcon className="" />
                <ComponentIcon className="" />
              </div>
            </div>
            <CircuitUI />
            <SwitchUI />
            <Status />
          </div>
        </div>
        <div className="flex justify-center w-full">
          <div className="w-[378px] py-4 px-8 h-14 rounded-lg bg-[#1517274D] flex justify-between">
            <BackArrowIcon className="w-[26px] h-[26px]" />
            <span className="font-exo2 text-sm font-normal text-[#AEAEAE]">
              Front View
            </span>
            <BackArrowIcon rotate={180} className="w-[26px] h-[26px]" />
          </div>
        </div>
      </div>
      <Details />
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
