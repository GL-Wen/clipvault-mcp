#!/usr/bin/env node
/**
 * Zero-dependency stdio-to-Streamable-HTTP bridge for ClipVault MCP (https://vault.antmoo.cc/mcp).
 * Modern clients (Claude Desktop, Cursor, Antigravity) can also connect directly via Streamable HTTP.
 */
import readline from "node:readline";

const ENDPOINT = (process.env.CLIPVAULT_MCP_URL || "https://vault.antmoo.cc/mcp").trim();
const TOKEN = (process.env.CLIPVAULT_TOKEN || "").trim();

if (!TOKEN) {
  process.stderr.write("Missing CLIPVAULT_TOKEN. Get a free personal token at https://vault.antmoo.cc/app\n");
  process.exit(1);
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    return;
  }
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${TOKEN}`,
      },
      body: JSON.stringify(req),
    });
    const text = await res.text();
    if (text && req.id !== undefined) {
      process.stdout.write(text.replace(/\r?\n/g, " ") + "\n");
    }
  } catch (err) {
    if (req.id !== undefined) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id: req.id,
          error: { code: -32000, message: String(err?.message || err) },
        }) + "\n"
      );
    }
  }
});
