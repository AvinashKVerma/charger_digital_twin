// export async function GET(request, { params }) {
//   const notifications = [
//     {
//       date: "13/06/2025",
//       time: "09:04:34",
//       code: "000004",
//       severity: "warning",
//       title: "OverCurrentFailure",
//     },
//     {
//       date: "13/06/2025",
//       time: "08:09:13",
//       code: "000013",
//       severity: "danger",
//       title: "The EVSE has no internet connectivity",
//     },
//     {
//       date: "13/06/2025",
//       time: "08:04:11",
//       code: "000015",
//       severity: "warning",
//       title: "PowerLoss",
//     },
//     {
//       date: "13/06/2025",
//       time: "07:32:46",
//       code: "001004",
//       severity: "warning",
//       title: "REMOTE_STOP",
//     },
//     {
//       date: "12/06/2025",
//       time: "22:04:34",
//       code: "000015",
//       severity: "danger",
//       title: "Power Loss",
//     },
//     {
//       date: "12/06/2025",
//       time: "22:01:42",
//       code: "001003",
//       severity: "warning",
//       title: "NFC_STOP",
//     },
//     {
//       date: "12/06/2025",
//       time: "20:48:14",
//       code: "002000",
//       severity: "warning",
//       title: "UNREGISTERED_THE_CARD",
//     },
//     {
//       date: "12/06/2025",
//       time: "20:12:52",
//       code: "001000",
//       severity: "warning",
//       title: "UNKNOW_STOP",
//     },
//     {
//       date: "12/06/2025",
//       time: "19:39:38",
//       code: "001004",
//       severity: "warning",
//       title: "REMOTE STOP",
//     },
//   ];

//   return Response.json(notifications);
// }

import { connectDB } from "@/lib/db";
import { Notification } from "@/lib/models/Notification";

export async function GET() {
  await connectDB();
  const notes = await Notification.find().sort({ createdAt: -1 });
  return Response.json(notes);
}

export async function POST(req) {
  await connectDB();
  const body = await req.json();

  const note = await Notification.create(body);

  globalThis.wsServer?.broadcast({
    event: "NEW_NOTIFICATION",
    data: note,
  });

  return Response.json(note);
}
