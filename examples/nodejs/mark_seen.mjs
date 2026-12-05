// Mark Everything as Seen – Node.js example (Node 18+, ES module)
// Usage: OHSPOTTED_API_KEY=your-key node mark_seen.mjs

const headers = { Authorization: `Bearer ${process.env.OHSPOTTED_API_KEY}`, "Content-Type": "application/json" };

const response = await fetch("https://www.ohspotted.com/api/v1/signals/seen", { method: "POST", headers });
if (!response.ok) {
  console.error(`HTTP ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
