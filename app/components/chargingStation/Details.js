import React from "react";
import DoorIcon from "../icons/DoorIcon";
import SwitchIcon from "../icons/SwitchIcon";
import BrokenSwitchIcon from "../icons/BrokenSwitchIcon";
import TemperatureIcon from "../icons/chargingStation/TemperatureIcon";
import HumidityIcon from "../icons/chargingStation/HumidityIcon";
import ChargerIcon from "../icons/ChargerIcon";
import ChargingCardIcon from "../icons/ChargingCardIcon";
import NotificationIcon from "../icons/NotificationIcon";
import ArrowIcon from "../icons/navbar/ArrowIcon";
import FaultsIcon from "../icons/menuIcons/FaultsIcon";
import AlarmsIcon from "../icons/menuIcons/AlarmsIcon";
import BackArrowIcon from "../icons/chargerHeader/BackArrowIcon";

export default function Details() {
  const notifications = [
    {
      date: "13/06/2025",
      time: "09:04:34",
      code: "000004",
      severity: "warning",
      title: "OverCurrentFailure",
    },
    {
      date: "13/06/2025",
      time: "08:09:13",
      code: "000013",
      severity: "danger",
      title: "The EVSE has no internet connectivity",
    },
    {
      date: "13/06/2025",
      time: "08:04:11",
      code: "000015",
      severity: "warning",
      title: "PowerLoss",
    },
    {
      date: "13/06/2025",
      time: "07:32:46",
      code: "001004",
      severity: "warning",
      title: "REMOTE_STOP",
    },
    {
      date: "12/06/2025",
      time: "22:04:34",
      code: "000015",
      severity: "danger",
      title: "Power Loss",
    },
    {
      date: "12/06/2025",
      time: "22:01:42",
      code: "001003",
      severity: "warning",
      title: "NFC_STOP",
    },
    {
      date: "12/06/2025",
      time: "20:48:14",
      code: "002000",
      severity: "warning",
      title: "UNREGISTERED_THE_CARD",
    },
    {
      date: "12/06/2025",
      time: "20:12:52",
      code: "001000",
      severity: "warning",
      title: "UNKNOW_STOP",
    },
    {
      date: "12/06/2025",
      time: "19:39:38",
      code: "001004",
      severity: "warning",
      title: "REMOTE STOP",
    },
  ];

  return (
    <div className="flex-1 aspect-1170/747 flex gap-5 font-exo2">
      <div className="w-2/3 flex flex-col gap-5">
        {/* Row 1 */}
        <div className="flex flex-col md:flex-row gap-5">
          <div className="w-full md:w-1/3 h-40 md:h-48 rounded-lg bg-[#0D111D] flex flex-col p-5 justify-between">
            <div className="">
              <p className="text-base font-medium text-[#F0F0F0]">
                Diagnose Charger
              </p>
              <p className="text-xs font-normal text-[#AEAEAE]">
                Scan to Start Diagnosis
              </p>
            </div>
            <button className="bg-[#87C445] text-sm font-medium text-[#060A10] aspect-169/48 rounded-sm">
              Scan
            </button>
          </div>
          <div className="w-full md:w-2/3 h-40 md:h-48 rounded-lg bg-[#0D111D] p-4 flex flex-col justify-between">
            <div>
              <p className="text-base font-medium text-[#F0F0F0] flex gap-2 items-center">
                Door Status{" "}
                <span className="w-[11px] h-[11px] rounded-full bg-[#87C445] opacity-100 block"></span>
              </p>
              <p className="text-xs font-normal text-[#AEAEAE]">
                Scan to Start Diagnosis
              </p>
            </div>
            <div className="flex">
              <div className="w-1/3 flex justify-center flex-col items-center relative">
                <p className="text-[14.5px] font-normal text-[#AEAEAE]">
                  Front Door
                </p>
                <div className="flex items-center gap-2">
                  <DoorIcon className="w-[25px] h-[25px]" />
                  <span className="text-base font-medium text-[#F0F0F0]">
                    Closed
                  </span>
                </div>
                <div className="absolute left-full h-[61px] w-px bg-linear-to-b from-transparent via-[#ADB7D2] to-transparent"></div>
              </div>
              <div className="w-1/3 flex justify-center flex-col items-center relative">
                <p className="text-[14.5px] font-normal text-[#AEAEAE]">
                  Left Door
                </p>
                <div className="flex items-center gap-2">
                  <DoorIcon className="w-[25px] h-[25px]" />
                  <span className="text-base font-medium text-[#F0F0F0]">
                    Closed
                  </span>
                </div>
                <div className="absolute left-full h-[61px] w-px bg-linear-to-b from-transparent via-[#ADB7D2] to-transparent"></div>
              </div>
              <div className="w-1/3 flex justify-center flex-col items-center">
                <p className="text-[14.5px] font-normal text-[#AEAEAE]">
                  Right Door
                </p>
                <div className="flex items-center gap-2">
                  <DoorIcon className="w-[25px] h-[25px]" color="#FFC932" />
                  <span className="text-base font-medium text-[#FFC932]">
                    Closed
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className="flex flex-col md:flex-row gap-5">
          <div className="w-full md:w-1/2 h-48 md:h-60 rounded-lg bg-[#0D111D] flex p-4">
            <div className="w-3/5 flex flex-col justify-between">
              <p className="text-base font-medium text-[#F0F0F0] flex gap-2 items-center">
                MCB{" "}
                <span className="w-[11px] h-[11px] rounded-full bg-[#87C445] opacity-100 block"></span>
              </p>
              <div className="grid grid-cols-2">
                <div className="text-[14px] font-normal text-[#AEAEAE]">
                  kWh
                </div>
                <div className="text-[14px] font-normal text-[#F0F0F0]">
                  62 kWh
                </div>
                <div className="text-[14px] font-normal text-[#AEAEAE]">hz</div>
                <div className="text-[14px] font-normal text-[#F0F0F0]">
                  60 hz
                </div>
                <div className="text-[14px] font-normal text-[#AEAEAE]">PF</div>
                <div className="text-[14px] font-normal text-[#F0F0F0]">
                  0.8 PF
                </div>
                <div className="text-[14px] font-normal text-[#AEAEAE]">
                  Earthing
                </div>
                <div className="text-[14px] font-normal text-[#F0F0F0]">
                  Earthing
                </div>
              </div>
            </div>
            <div className="w-2/5 flex justify-evenly items-center">
              <div className="flex flex-col items-center gap-1">
                <span className="text-[8px] text-[#F0F0F0]">L1</span>
                <SwitchIcon />
                <span className="text-[8px] text-[#F0F0F0] text-center">
                  <p>1000v</p>
                  <p>60A</p>
                </span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="text-[8px] text-[#F0F0F0]">L2</span>
                <BrokenSwitchIcon />
                <span className="text-[8px] text-[#F0F0F0] text-center">
                  <p>1000v</p>
                  <p>60A</p>
                </span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="text-[8px] text-[#F0F0F0]">L3</span>
                <SwitchIcon fillColor="#007AFF" rectColor="#184187" />
                <span className="text-[8px] text-[#F0F0F0] text-center">
                  <p>1000v</p>
                  <p>60A</p>
                </span>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 h-48 md:h-60 rounded-lg bg-[#0D111D] flex flex-col justify-between p-4">
            <div className="flex flex-col">
              <p className="text-base font-medium text-[#F0F0F0]">
                Emergency Stop
              </p>
              <p className="text-xs font-normal text-[#AEAEAE]">
                Emergency Stop Status
              </p>
            </div>
            <div className="flex gap-1 justify-end w-full">
              <span className="w-[15px] h-[15px] rounded-full bg-[#AEAEAE] opacity-100 flex justify-center items-center mt-0.5">
                <span className="w-[11px] h-[11px] rounded-full bg-[#F0F0F0] opacity-100 block"></span>
              </span>
              <div className="flex flex-col">
                <p className="text-xs font-normal text-[#AEAEAE] flex items-center">
                  Stop Button
                </p>
                <p className="text-base font-medium text-[#F0F0F0]">
                  Not Engaged
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Row 3 */}
        <div className="flex flex-col md:flex-row gap-5">
          <div className="w-full md:w-2/3 h-56 md:h-72 rounded-lg bg-[#0D111D] p-4 flex flex-col justify-between">
            <div className="flex flex-col">
              <p className="text-base font-medium text-[#F0F0F0]">
                Temperature
              </p>
              <p className="text-xs font-normal text-[#AEAEAE]">
                Temperature and Humidity in and around Charger
              </p>
            </div>
            <div className="flex justify-between">
              <div className="flex flex-col gap-10 justify-between items-center relative w-1/3">
                <div className="flex items-start">
                  <TemperatureIcon className="w-6 h-6" />
                  <div className="flex flex-col">
                    <span className="text-[12px] text-[#AEAEAE]">EXTERNAL</span>
                    <span className="font-exo2 text-[16px] font-medium leading-[1.11] text-[#F0F0F0]">
                      37°
                      <span className="text-[#AEAEAE] text-[12px] font-normal">
                        C
                      </span>
                    </span>
                  </div>
                </div>
                <div className="flex items-start">
                  <HumidityIcon className="w-6 h-6" />
                  <div className="flex flex-col">
                    <span className="text-[12px] text-[#AEAEAE]">HUMIDITY</span>
                    <span className="font-exo2 text-[16px] font-medium leading-[1.11] text-[#F0F0F0]">
                      30
                      <span className="text-[#AEAEAE] text-[12px] font-normal">
                        %
                      </span>
                    </span>
                  </div>
                </div>
                <div className="absolute left-full h-full w-px bg-linear-to-b from-transparent via-[#ADB7D2] to-transparent"></div>
              </div>
              <div className="flex flex-col gap-10 justify-between items-center relative w-1/3">
                <div className="flex items-start">
                  <HumidityIcon className="w-6 h-6" />
                  <div className="flex flex-col">
                    <span className="text-[12px] text-[#AEAEAE]">CHARGER</span>
                    <span className="font-exo2 text-[16px] font-medium leading-[1.11] text-[#F0F0F0]">
                      42°
                      <span className="text-[#AEAEAE] text-[12px] font-normal">
                        C
                      </span>
                    </span>
                  </div>
                </div>
                <div className="flex items-start">
                  <HumidityIcon className="w-6 h-6" />
                  <div className="flex flex-col">
                    <span className="text-[12px] text-[#AEAEAE]">HUMIDITY</span>
                    <span className="font-exo2 text-[16px] font-medium leading-[1.11] text-[#F0F0F0]">
                      34
                      <span className="text-[#AEAEAE] text-[12px] font-normal">
                        %
                      </span>
                    </span>
                  </div>
                </div>
                <div className="absolute left-full h-full w-px bg-linear-to-b from-transparent via-[#ADB7D2] to-transparent"></div>
              </div>
              <div className="flex flex-col items-center w-1/3 gap-10 justify-between">
                <div className="flex items-start">
                  <ChargerIcon className="w-6 h-6" />
                  <div className="flex flex-col">
                    <span className="text-[12px] text-[#AEAEAE]">GUN1</span>
                    <span className="font-exo2 text-[16px] font-medium leading-[1.11] text-[#F0F0F0]">
                      29°
                      <span className="text-[#AEAEAE] text-[12px] font-normal">
                        C
                      </span>
                    </span>
                  </div>
                </div>
                <div className="flex items-start">
                  <ChargerIcon className="w-6 h-6" />
                  <div className="flex flex-col">
                    <span className="text-[12px] text-[#AEAEAE]">HUMIDITY</span>
                    <span className="font-exo2 text-[16px] font-medium leading-[1.11] text-[#F0F0F0]">
                      39°
                      <span className="text-[#AEAEAE] text-[12px] font-normal">
                        C
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/3 h-56 p-4 md:h-72 rounded-lg bg-[#0D111D] flex flex-col justify-between gap-8">
            <div className="flex flex-col">
              <p className="text-base font-medium text-[#F0F0F0]">Gun Status</p>
              <p className="text-xs font-normal text-[#AEAEAE]">
                Gun Armed/Charging Status
              </p>
            </div>
            <div className="flex flex-col justify-between flex-1">
              <div className="flex gap-5">
                <ChargingCardIcon />
                <div className="flex flex-col justify-center">
                  <span className="text-[14px] font-normal text-[#AEAEAE]">
                    Gun 1
                  </span>
                  <span className="font-exo2 text-[16px] font-medium leading-[1.11] text-[#F0F0F0]">
                    Armed
                  </span>
                </div>
              </div>
              <div className="flex gap-5">
                <ChargingCardIcon />
                <div className="flex flex-col justify-center">
                  <span className="text-[14px] font-normal text-[#AEAEAE]">
                    Gun 1
                  </span>
                  <span className="font-exo2 text-[16px] font-medium leading-[1.11] text-[#46EB4F]">
                    Charging
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/*  */}
      <div className="w-1/3 bg-[#0D111D] rounded-lg p-5 flex flex-col gap-4">
        <div className="flex justify-between">
          <span className="text-[14px] text-[#F0F0F0] flex gap-2">
            <NotificationIcon />
            Live Notifications
          </span>
          <span className="text-[14px] text-[#4C8AF0] flex">
            More <ArrowIcon className="w-4 h-4" color="#4C8AF0" />
          </span>
        </div>
        <div className="flex flex-col gap-2 overflow-y-scroll">
          {notifications.map((item, index) => (
            <div
              key={index}
              className="bg-[#101625] rounded-xl p-4 border border-[#1C253C] flex justify-between items-start flex-col w-full"
            >
              <div className="flex justify-between w-full">
                <span className="text-[12px] text-[#8F99B2]">
                  {item.date} | {item.time}
                </span>

                <div
                  className={`flex items-center gap-1 px-1 py-0.5 rounded-md text-[10px] ${
                    item.severity === "danger"
                      ? "bg-[#3A1F25] text-[#FF4C52]"
                      : "bg-[#2A2F1F] text-[#EAC74E]"
                  }`}
                >
                  {item.severity === "danger" ? (
                    <FaultsIcon color="#FF4C52" />
                  ) : (
                    <AlarmsIcon color="#FF9500" />
                  )}

                  <span>{item.code}</span>
                </div>
              </div>

              <div className="flex justify-between w-full">
                <span className="text-[16px] text-[#EAEAEA] font-medium">
                  {item.title}
                </span>
                <BackArrowIcon rotate={180} className="w-[26px] h-[26px]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
