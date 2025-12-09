"use client";

import ChargerGun from "../icons/chargingStation/ChargerGun";
import ChargingStation from "../icons/chargingStation/ChargingStation";
import LanIcon from "../icons/chargingStation/LanIcon";
import SimIcon from "../icons/chargingStation/SimIcon";
import WifiIcon from "../icons/chargingStation/WifiIcon";
import TemperatureIcon from "../icons/chargingStation/TemperatureIcon";
import CloudIcon from "../icons/chargingStation/CloudIcon";
import HumidityIcon from "../icons/chargingStation/HumidityIcon";
import OutletIcon from "../icons/chargingStation/OutletIcon";
import ComponentIcon from "../icons/chargingStation/ComponentIcon";
import CircuitUI from "./CircuitUI";
import SwitchUI from "./SwitchUI";
import Status from "./Status";
import BackArrowIcon from "../icons/chargerHeader/BackArrowIcon";
import MemoryIcon from "../icons/chargingStation/MemoryIcon";
import StatusBox from "./StatusBox";
import { statusClasses } from "../../utils/utils";

export default function ChargerView({ status }: any) {
  return (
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
                <span className="text-[#AEAEAE] text-[8px] font-normal">C</span>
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
  );
}
