import { connectDB } from "@/lib/db";
import { Station } from "@/lib/models/Station";

export async function GET() {
  await connectDB();
  const stations = await Station.find();
  return Response.json(stations);
}
