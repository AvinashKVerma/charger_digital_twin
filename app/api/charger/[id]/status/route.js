export async function GET(request, { params }) {
  return Response.json({
    status: "offline",
    temperature: 36,
    weather: "Cloudy",
    location: "Dubai",
    health: "Good",
    power: { l1: 12.3, l2: 11.7, l3: 13.0 },
    connectivity: {
      wifi: true,
      lan: false,
      sim: true,
    },
  });
}
