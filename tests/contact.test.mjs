import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { setTimeout as delay } from "node:timers/promises";

let server;
let baseUrl;
const inquiry = {
  name: "Test Sender",
  email: "sender@example.com",
  organization: "",
  scope: "Full-Stack Web Engineering",
  message: "I would like to discuss a project.",
};

before(async () => {
  const listener = createServer();
  await new Promise((resolve, reject) => {
    listener.once("error", reject);
    listener.listen(0, "127.0.0.1", resolve);
  });
  const { port } = listener.address();
  await new Promise((resolve, reject) => listener.close((error) => error ? reject(error) : resolve()));
  baseUrl = `http://127.0.0.1:${port}`;
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], {
    env: { ...process.env, GMAIL_USER: "", GMAIL_CLIENT_ID: "", GMAIL_CLIENT_SECRET: "", GMAIL_REFRESH_TOKEN: "" },
    stdio: "ignore",
  });
  for (let attempt = 0; attempt < 100; attempt++) {
    if (server.exitCode !== null) throw new Error("Contact test server exited before starting.");
    try {
      if ((await fetch(baseUrl)).ok) return;
    } catch {
      // The server is still starting.
    }
    await delay(200);
  }
  throw new Error("Contact test server did not start.");
});

after(() => { server?.kill(); });

function post(body, contentType = "application/json") {
  return fetch(`${baseUrl}/api/contact`, { method: "POST", headers: { "Content-Type": contentType }, body });
}

test("rejects malformed or invalid inquiries", async () => {
  assert.equal((await post("{")).status, 400);
  assert.equal((await post(JSON.stringify({ ...inquiry, email: "invalid" }))).status, 400);
  assert.equal((await post(JSON.stringify({ ...inquiry, scope: "Unexpected scope" }))).status, 400);
  assert.equal((await post(JSON.stringify({ ...inquiry, name: "  " }))).status, 400);
});

test("rejects unsupported content and oversized requests", async () => {
  assert.equal((await post("message", "text/plain")).status, 415);
  assert.equal((await post(JSON.stringify({ ...inquiry, message: "x".repeat(33_000) }))).status, 413);
});

test("reports missing Gmail credentials without claiming success", async () => {
  const response = await post(JSON.stringify(inquiry));
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /unavailable/i);
});
