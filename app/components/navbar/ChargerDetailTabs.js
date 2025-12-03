"use client";
import React, { useState } from "react";
import InfoIcon from "../icons/chargerDetailTabs/InfoIcon";
import EvStationIcon from "../icons/chargerHeader/EvStationIcon";
import NotificationBellIcon from "../icons/chargerDetailTabs/NotificationBellIcon";
import ConfigurationIcon from "../icons/chargerDetailTabs/ConfigurationIcon";
import MaintenanceIcon from "../icons/chargerDetailTabs/MaintenanceIcon";

export default function ChargerDetailTabs() {
  const [activeTab, setActiveTab] = useState(1); // start from 0
  const tabs = [
    { icon: InfoIcon, label: "Info" },
    { icon: EvStationIcon, label: "Digital Twin" },
    { icon: NotificationBellIcon, label: "Fault" },
    { icon: InfoIcon, label: "Alarm", rotate: 180 },
    { icon: ConfigurationIcon, label: "Configuration" },
    { icon: MaintenanceIcon, label: "Maintenance" },
  ];

  return (
    <div className="flex flex-col gap-3.5 px-12">
      <div className="flex h-[18px] justify-between px-10">
        {tabs.map((tab, i) => {
          const IconComponent = tab.icon;
          const isActive = activeTab === i;
          return (
            <div key={i} className="flex flex-col relative px-5 items-center">
              <div
                className="flex gap-2 items-center cursor-pointer"
                onClick={() => setActiveTab(i)}
              >
                <IconComponent
                  color={isActive ? "#87C445" : "#ADB7D2"}
                  className={`w-[18px] h-[18px]`}
                  {...(tab.rotate
                    ? { style: { transform: `rotate(${tab.rotate}deg)` } }
                    : {})}
                />
                <span
                  className={`font-medium text-base leading-[0.24] tracking-[0px] text-center align-bottom ${
                    isActive ? "text-[#87C445]" : "text-[#ADB7D2]"
                  }`}
                >
                  {tab.label}
                </span>
              </div>
              {isActive ? (
                <div className="absolute w-full top-full mt-3 h-[3px] rounded-t-[10px] bg-[#87C445]"></div>
              ) : null}
            </div>
          );
        })}
      </div>
      <hr className="bg-[#ADB7D2] h-[1.3px]" />
    </div>
  );
}
