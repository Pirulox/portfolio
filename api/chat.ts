// Función serverless para Vercel: POST /api/chat. Si despliegas en otro hosting, reutiliza
// handleChat() de src/server/chat-handler.ts con el formato de función que pida ese hosting.
import { handleChat } from "../src/server/chat-handler.js";

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("allow", "POST");
    return res.status(405).json({ error: "Método no permitido." });
  }
  const forwarded = String(req.headers["x-forwarded-for"] ?? "").split(",")[0].trim();
  const ip = forwarded || req.socket?.remoteAddress || "unknown";
  const out = await handleChat(req.body, process.env, ip);
  res.status(out.status).json(out.json);
}
