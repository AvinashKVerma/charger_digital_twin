import mongoose from "mongoose";

const NotificationSchema = new mongoose.Schema({
  message: String,
  type: { type: String },
  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export const Notification =
  mongoose.models.Notification ||
  mongoose.model("Notification", NotificationSchema);
