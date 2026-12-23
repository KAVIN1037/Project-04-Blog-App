import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import app from "../server.js";

let server;
let baseUrl;

before(async () => {
  server = app.listen(0, "127.0.0.1");
  await new Promise(resolve => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) =>
    server.close(error => error ? reject(error) : resolve())
  );
});

test("GET /metrics returns HTTP 200", async () => {
  const response = await fetch(`${baseUrl}/metrics`);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /process_cpu/);
});

test("POST /api/posts rejects missing title and content", async () => {
  const response = await fetch(`${baseUrl}/api/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({})
  });

  assert.equal(response.status, 400);
  const body = await response.json();
  assert.equal(body.error, "Title and content are required");
});
