"use client";
import { useEffect } from "react";
import Details from "./components/chargingStation/Details";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../lib/store";
import { fetchStatus } from "../lib/slices/statusSlice";
import ChargerView from "./components/chargingStation/ChargerView";

export default function Home() {
  const dispatch = useDispatch<AppDispatch>();
  const status = useSelector((state: RootState) => state.status);

  useEffect(() => {
    dispatch(fetchStatus());
  }, [dispatch]);

  return (
    <div className="flex my-5">
      <ChargerView status={status} />
      <Details />
    </div>
  );
}
