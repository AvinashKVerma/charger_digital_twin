import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

export interface StatusState {
  weather: string;
  temperature: number;
  connectivity: {
    sim: boolean;
    lan: boolean;
    wifi: boolean;
  };
}

const initialState: StatusState = {
  weather: "Clear",
  temperature: 29,
  connectivity: { sim: true, lan: false, wifi: true },
};

// Async thunk to fetch status
export const fetchStatus = createAsyncThunk("status/fetchStatus", async () => {
  const res = await fetch("/api/charger/123/status");
  if (!res.ok) throw new Error("Failed to fetch status");
  return res.json();
});

export const statusSlice = createSlice({
  name: "status",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(
      fetchStatus.fulfilled,
      (state, action: PayloadAction<any>) => {
        return { ...state, ...action.payload };
      }
    );
  },
});

export default statusSlice.reducer;
