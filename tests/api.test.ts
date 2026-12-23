import assert from "node:assert/strict";
import { execSync } from "node:child_process";
import type { AddressInfo } from "node:net";
import type { Server } from "node:http";
import { after, before, test } from "node:test";

process.env.DATABASE_URL = "file:./test.db";

let server: Server;
let base: string;

before(async () => {
  execSync("npx prisma db push --skip-generate", { stdio: "inherit" });
  const { createApp } = await import("../src/app");
  server = createApp().listen(0);
  base = `http://localhost:${(server.address() as AddressInfo).port}`;
});

after(() => {
  server.close();
});

test("GET /api/health returns ok", async () => {
  const res = await fetch(`${base}/api/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
});

test("test case CRUD flow", async () => {
  // create
  const created = await fetch(`${base}/api/test-cases`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      title: "Sample case",
      description: "desc",
      priority: "HIGH",
    }),
  });
  assert.equal(created.status, 201);
  const item = await created.json();
  assert.equal(item.title, "Sample case");
  assert.equal(item.status, "UNTESTED");

  // list + filter
  const list = await fetch(`${base}/api/test-cases?q=Sample`);
  const items = await list.json();
  assert.ok(items.some((t: { id: string }) => t.id === item.id));

  // update status
  const updated = await fetch(`${base}/api/test-cases/${item.id}`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ status: "PASSED" }),
  });
  assert.equal(updated.status, 200);
  assert.equal((await updated.json()).status, "PASSED");

  // stats reflect the update
  const stats = await (await fetch(`${base}/api/stats`)).json();
  assert.ok(stats.byStatus.PASSED >= 1);

  // delete
  const del = await fetch(`${base}/api/test-cases/${item.id}`, {
    method: "DELETE",
  });
  assert.equal(del.status, 204);
});

test("POST /api/test-cases rejects invalid body", async () => {
  const res = await fetch(`${base}/api/test-cases`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: "" }),
  });
  assert.equal(res.status, 400);
});
