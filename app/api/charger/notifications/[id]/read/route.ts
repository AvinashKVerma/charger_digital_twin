import { connectDB } from "@/lib/db";
import { Notification } from "@/lib/models/Notification";

export async function PATCH(req, { params }) {
  await connectDB();

  const updated = await Notification.findByIdAndUpdate(
    params.id,
    { read: true },
    { new: true, includeResultMetadata: true, lean: true }
  );

  return Response.json(updated);
}
