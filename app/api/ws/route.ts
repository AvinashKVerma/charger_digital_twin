export const runtime = "edge";

export function GET(req: Request) {
  // Must request WebSocket upgrade
  if (req.headers.get("upgrade") !== "websocket") {
    return new Response("Expected WebSocket", { status: 426 });
  }

  // @ts-ignore - WebSocketPair exists in Edge runtime
  const pair = new WebSocketPair();

  // Correct way to access pair sockets
  const client = pair[0] as unknown as WebSocket;
  const server = pair[1] as unknown as WebSocket;

  // Accept server websocket
  (server as any).accept(); // fix TS complaining

  // Events
  server.addEventListener("open", () => {
    console.log("WS connected");
    server.send(JSON.stringify({ event: "CONNECTED" }));
  });

  server.addEventListener("message", (event: any) => {
    console.log("Message from client:", event.data);
  });

  server.addEventListener("close", () => {
    console.log("WS closed");
  });

  // Global WS broadcast
  if (!globalThis.wsServer) {
    globalThis.wsServer = {
      clients: new Set<WebSocket>(),
      broadcast(message: any) {
        const payload = JSON.stringify(message);
        this.clients.forEach((ws) => ws.send(payload));
      },
    };
  }

  globalThis.wsServer.clients.add(server);

  // Return upgrade response (must cast to any)
  return new Response(null, {
    status: 101,
    ...({ webSocket: client } as any),
  });
}
