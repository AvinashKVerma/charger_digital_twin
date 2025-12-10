import mongoose from "mongoose";

const StationSchema = new mongoose.Schema({
  stationId: String,
  status: String,
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

export const Station =
  mongoose.models.Station || mongoose.model("Station", StationSchema);
