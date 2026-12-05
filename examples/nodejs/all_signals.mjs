// Read What Changed on All Your Pages – Node.js example (Node 18+, ES module)
// Usage: OHSPOTTED_API_KEY=your-key node all_signals.mjs

const headers = { Authorization: `Bearer ${process.env.OHSPOTTED_API_KEY}`, "Content-Type": "application/json" };

const params = new URLSearchParams({
  "limit": "50",
  "unread": "1",
});
const response = await fetch(`https://www.ohspotted.com/api/v1/signals?${params}`, { headers });
if (!response.ok) {
  console.error(`HTTP ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
