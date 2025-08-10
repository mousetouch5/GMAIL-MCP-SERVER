// src/serverCore.ts
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
// ⬅ keep your existing imports here (gmail helpers, zod, etc.)

export function createGmailServer() {
  const server = new McpServer({ name: "gmail-autoauth", version: "1.0.0" });

  // ⬇️ PASTE all your current tool registrations here ⬇️
  // server.registerTool("send_email", {...}, handler)
  // server.registerTool("search_emails", {...}, handler)
  // ...everything you currently add to the server

  return server;
}
