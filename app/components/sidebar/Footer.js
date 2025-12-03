import React from "react";
import Image from "next/image";
import userImg from "@/public/userImg.jpg"; // adjust path if needed

export default function Footer() {
  return (
    <footer className="h-[75px] border-t-[0.5px] border-t-[#383838] flex items-center justify-end px-6">
      <div className="w-10 h-10 rounded-full overflow-hidden border-4 border-[#162C4D]">
        <Image
          src={userImg}
          alt="User Avatar"
          width={40}
          height={40}
          className="rounded-full object-cover"
        />
      </div>
    </footer>
  );
}
