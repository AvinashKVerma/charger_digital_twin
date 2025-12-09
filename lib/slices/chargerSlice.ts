import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

// Async thunks
export const fetchStatus = createAsyncThunk("charger/fetchStatus", async () => {
  const res = await fetch("/api/charger/123/status");
  if (!res.ok) throw new Error("Failed to fetch status");
  return res.json();
});

export const fetchNotifications = createAsyncThunk(
  "charger/fetchNotifications",
  async () => {
    const res = await fetch("/api/charger/123/notifications");
    if (!res.ok) throw new Error("Failed to fetch notifications");
    return res.json();
  }
);

// Slice
interface ChargerState {
  status: any;
  notifications: any[];
  loading: boolean;
  error: string | null;
}

const initialState: ChargerState = {
  status: {},
  notifications: [],
  loading: false,
  error: null,
};

const chargerSlice = createSlice({
  name: "charger",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStatus.fulfilled, (state, action: PayloadAction<any>) => {
        state.status = action.payload;
        state.loading = false;
      })
      .addCase(fetchStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Error fetching status";
      })
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchNotifications.fulfilled,
        (state, action: PayloadAction<any[]>) => {
          state.notifications = action.payload;
          state.loading = false;
        }
      )
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Error fetching notifications";
      });
  },
});

export default chargerSlice.reducer;
