import React from "react";

export default function SwitchUI() {
  return (
    <div className="absolute top-[476px] left-1/2 -translate-x-1/2 w-[211px] h-[109px] rounded-xl bg-[#141824] px-1.5 py-[11px] font-dm-sans flex justify-between items-center">
      <div className="relative h-[62px] flex justify-center items-center">
        <div className="w-[42px] h-10 flex justify-center items-center text-[#141824] text-xs font-medium leading-[1.11] bg-[radial-gradient(865.93%_97.1%_at_49.18%_2.85%,#FFC932_0%,#FFC933_100%)] border-[#FFC933] border-[0.5px] rounded-[5.56px] z-10">
          AC
        </div>
        <div className="absolute h-full top-1/2 -translate-y-1/2 left-1/2 -translate-1/2 flex justify-evenly w-full z-0">
          <div className="h-full border border-[#FF5546] rounded-full"></div>
          <div className="h-full border border-[#99A7CF] rounded-full"></div>
          <div className="h-full border border-[#3377FF] rounded-full"></div>
        </div>
      </div>
      <div className="flex flex-col items-center justify-between h-full">
        <div className="flex flex-col justify-center items-center">
          <div className="w-[22.12px] aspect-square rounded-full bg-[#FFD2CE33] flex justify-center items-center">
            <div className="w-[14.13px] aspect-square rounded-full bg-[#FF5546]"></div>
          </div>
          <span className="text-[8px] font-medium leading[1.11] text-[#EFEFEF] w-min text-center">
            Emergency Stop
          </span>
        </div>

        <div className="w-[34px] h-[23px] rounded-[5.56px] bg-[#212637] border-[#555E7B00] border-[0.5px] flex justify-center items-center text-[#3E4D6A] text-xs font-medium leading-[1.11]">
          SPD
        </div>
      </div>
      <div className="relative h-[62px] flex justify-center items-center">
        <div className="w-[42px] h-10 flex justify-center items-center text-[#141824] text-xs font-medium leading-[1.11] bg-[#3E4D6A] border-[#434D6E] border-[0.5px] rounded-[5.56px] z-10">
          MCB
        </div>
        <div className="absolute h-full top-1/2 -translate-y-1/2 left-1/2 -translate-1/2 flex justify-evenly w-full z-0">
          <div className="h-full border border-[#FF5546] rounded-full"></div>
          <div className="h-full border border-[#99A7CF] rounded-full"></div>
          <div className="h-full border border-[#3377FF] rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
