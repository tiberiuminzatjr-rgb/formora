// Local integration test only. Start FORMORA with NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:59999,
// a dummy SERVICE_ROLE key, empty RESEND_API_KEY, and no production credentials.
import http from "node:http";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
const base = process.env.FORMORA_TEST_URL || "http://127.0.0.1:3100";
if (new URL(base).hostname !== "127.0.0.1") throw new Error("Local test only");
const records = [],
  checks = [];
const server = http.createServer(async (req, res) => {
  let raw = "";
  for await (const part of req) raw += part;
  res.setHeader("Content-Type", "application/json");
  const url = new URL(req.url, "http://127.0.0.1:59999");
  if (req.method === "POST" && url.pathname === "/rest/v1/project_requests") {
    records.push(JSON.parse(raw));
    res.statusCode = 201;
    res.end(JSON.stringify({ id: "00000000-0000-4000-8000-000000000001" }));
    return;
  }
  if (
    req.method === "POST" &&
    url.pathname.startsWith("/storage/v1/object/project-files/")
  ) {
    res.statusCode = 200;
    res.end(JSON.stringify({ Key: "project-files/local-test" }));
    return;
  }
  if (
    req.method === "POST" &&
    url.pathname === "/rest/v1/project_request_files"
  ) {
    res.statusCode = 201;
    res.end(JSON.stringify({}));
    return;
  }
  res.statusCode = 401;
  res.end(JSON.stringify({ message: "Local fixture only" }));
});
await new Promise((resolve) => server.listen(59999, "127.0.0.1", resolve));
const form = (overrides = {}) => {
  const f = new FormData();
  for (const [key, value] of Object.entries({
    service: "IT Subcontracting",
    name: "Local fixture",
    email: "test@example.invalid",
    company: "",
    phone: "",
    website_url: "",
    project_details: "Local test only",
    language: "nb",
    market: "Norway",
    budget: "3000 EUR",
    timeline: "4 weeks",
    ...overrides,
  }))
    f.set(key, value);
  return f;
};
async function run(name, body, expected, headers = {}) {
  const r = await fetch(base + "/api/quote", { method: "POST", body, headers });
  const data = await r.json();
  const ok =
    r.status === expected &&
    (expected === 201 ? data.success === true : data.success === false);
  checks.push({ name, expected, actual: r.status, ok });
  console.log(ok ? "PASS" : "FAIL", name, r.status);
  if (!ok) console.log(data);
}
try {
  for (const service of [
    "New Website",
    "Website Redesign",
    "3D Scanning",
    "3D Printing",
    "Scan & Reproduce",
    "Custom Software",
    "E-commerce",
    "Automation & Integrations",
    "IT Subcontracting",
  ])
    await run("accepts " + service, form({ service }), 201);
  const record = records.at(-1);
  assert.equal(record.service, "IT Subcontracting");
  assert.match(record.project_details, /Market: Norway/);
  assert.match(record.project_details, /Budget: 3000 EUR/);
  assert.match(record.project_details, /Timeline: 4 weeks/);
  checks.push({
    name: "New fields persisted in the existing project_details column",
    ok: true,
  });
  const legacy = form({ service: "New Website", package: "Business" });
  for (const field of ["market", "budget", "timeline"]) legacy.delete(field);
  await run("legacy quote payload", legacy, 201);
  assert.match(records.at(-1).project_details, /Pachet: Business/);
  await run("invalid service", form({ service: "invalid" }), 400);
  await run("invalid email", form({ email: "not-email" }), 400);
  await run("oversized market", form({ market: "a".repeat(161) }), 400);
  await run(
    "invalid URL",
    form({ website_url: "javascript://example.com" }),
    400,
  );
  await run("foreign origin", form(), 403, {
    Origin: "https://example.invalid",
  });
  await run(
    "JSON not accepted",
    JSON.stringify({ service: "IT Subcontracting" }),
    415,
    { "content-type": "application/json" },
  );
  const bad = form();
  bad.append("files", new Blob(["test"]), "invalid.exe");
  await run("unsafe attachment extension", bad, 400);
  const big = form();
  big.append(
    "files",
    new Blob([new Uint8Array(3 * 1024 * 1024 + 1)]),
    "large.png",
  );
  await run("attachment exceeds 3MB", big, 413);
  const valid = form({ service: "3D Printing" });
  valid.append("files", new Blob(["solid test\nendsolid test"]), "local.stl");
  await run("valid 3D attachment through local storage fixture", valid, 201);
  await fs.writeFile(
    process.env.FORMORA_API_RESULTS || "api-test-results.json",
    JSON.stringify(
      {
        checks,
        recordCount: records.length,
        fixture: "Local mock only; no real database or email.",
      },
      null,
      2,
    ),
  );
  if (checks.some((c) => !c.ok)) process.exitCode = 1;
} finally {
  await new Promise((resolve) => server.close(resolve));
}
