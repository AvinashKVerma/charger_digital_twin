import React from "react";
import TopActionBar from "./TopActionBar";
import ChargerHeader from "./ChargerHeader";
import ChargerDetailTabs from "./ChargerDetailTabs";

export default function Navbar() {
  return (
    <div className="flex flex-col gap-5 z-10">
      <TopActionBar />
      <ChargerHeader />
      <ChargerDetailTabs />
    </div>
  );
}
