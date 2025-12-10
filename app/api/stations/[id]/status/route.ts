import { connectDB } from "@/lib/db";
import { Station } from "@/lib/models/Station";

export async function PATCH(req, { params }) {
  await connectDB();

  const { status } = await req.json();

  const station = await Station.findByIdAndUpdate(
    params.id,
    { status, updatedAt: Date.now() },
    { new: true, includeResultMetadata: true, lean: true }
  );

  globalThis.wsServer?.broadcast({
    event: "STATUS_UPDATED",
    data: station,
  });

  return Response.json(station);
}
