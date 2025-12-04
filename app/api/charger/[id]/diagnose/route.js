export async function POST(request, { params }) {
  const { id } = params;

  return Response.json({
    diagnosticsStarted: true,
    timestamp: "2025-02-01T10:00:00Z",
  });
}
