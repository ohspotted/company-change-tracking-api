<p align="center">
  <a href="https://www.ohspotted.com"><img src="images/banner.png" alt="Company Change Tracking API by OhSpotted" width="100%"></a>
</p>

# Company Change Tracking API

[![Get API key](https://img.shields.io/badge/OhSpotted-Get%20an%20API%20key-111827)](https://www.ohspotted.com/signup) [![API docs](https://img.shields.io/badge/Docs-API%20reference-0EA5E9)](https://www.ohspotted.com/docs) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

The **OhSpotted Company Change Tracking API** returns the signals found on the pages you follow, newest first: what changed, its value before and after, its importance and where to see it.

- **Read What Changed on All Your Pages** — The signals found on every page of the list since each was added, newest first: the same as The Tea in the app, your own news (keywords, quiet pages) and the new decision makers included.
- **Read What Changed on One Page** — The signals found on one page since the account added it, newest first.
- **Mark Everything as Seen** — Marks every signal found so far as seen, on every page of the list.

Use it to feed changes into Slack, a CRM or a newsletter, or to build a daily digest of what moved in your market.

| Endpoint | Request | Cost |
|---|---|---|
| [Read What Changed on All Your Pages](#read-what-changed-on-all-your-pages) | `GET /signals` | No credit |
| [Read What Changed on One Page](#read-what-changed-on-one-page) | `GET /targets/{id}/signals` | No credit |
| [Mark Everything as Seen](#mark-everything-as-seen) | `POST /signals/seen` | No credit |

## Table of contents

- [How it works](#how-it-works)
- [Read What Changed on All Your Pages](#read-what-changed-on-all-your-pages)
- [Read What Changed on One Page](#read-what-changed-on-one-page)
- [Mark Everything as Seen](#mark-everything-as-seen)
- [Code examples in other languages](#code-examples-in-other-languages)
- [Use cases](#use-cases)
- [Why OhSpotted?](#why-ohspotted)
- [FAQ](#faq)
- [Official SDKs](#official-sdks)
- [Related repositories](#related-repositories)
- [Support](#support)

## How it works

1. **[Create an OhSpotted account](https://www.ohspotted.com/signup)** and copy your API key from [your account](https://www.ohspotted.com/app#api).
2. **Call `https://www.ohspotted.com/api/v1`** with the header `Authorization: Bearer YOUR_API_KEY`.
3. **Use the result** in your app, or read the morning's changes in OhSpotted's daily email.

```bash
export OHSPOTTED_API_KEY="your-api-key"
pip install requests        # Python
# TypeScript: Node.js 18+ (native fetch), run with `npx tsx file.ts`
```

## Read What Changed on All Your Pages

The signals found on every page of the list since each was added, newest first: the same as The Tea in the app, your own news (keywords, quiet pages) and the new decision makers included. For a period, with the post radars' posts and who engaged too, use GET /signals/export.

`GET https://www.ohspotted.com/api/v1/signals` · **No credit** · [API reference](https://www.ohspotted.com/docs)

### Request parameters

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `limit` | query | integer | — | Signals returned, newest first |
| `unread` | query | integer (`0`, `1`) | — | 1 (or true) for the signals not seen yet only; 0 (the default) for all of them |

### Python example

```python
import os

import requests

API_KEY = os.environ["OHSPOTTED_API_KEY"]
HEADERS = {"Authorization": f"Bearer {API_KEY}"}

response = requests.get(
    "https://www.ohspotted.com/api/v1/signals",
    headers=HEADERS,
    params={
        "limit": "50",
        "unread": "1",
    },
    timeout=120,
)
response.raise_for_status()

data = response.json()
print(data)
```

### TypeScript example

```typescript
type ReadWhatChangedOnAllYourPages = {
  signals?: {
    id?: string;
    target_id?: string;
    target_name?: string;
    target_url?: string;
    kind?: string;
    importance?: number;
    before?: string;
    after?: string;
    link?: string;
    occurred_at?: string;
    unread?: boolean;
  }[];
  unread_total?: number;
  radar_unread_total?: number;
};

const headers = { Authorization: `Bearer ${process.env.OHSPOTTED_API_KEY!}`, "Content-Type": "application/json" };

const params = new URLSearchParams({
  "limit": "50",
  "unread": "1",
});

const response = await fetch(`https://www.ohspotted.com/api/v1/signals?${params}`, { headers });
if (!response.ok) throw new Error(`HTTP ${response.status}: ${await response.text()}`);

const data = (await response.json()) as ReadWhatChangedOnAllYourPages;
console.log(data);
```

### Output example

Example response from the API reference, abridged.

```json
{
  "signals": [
    {
      "id": "0b8f6a1e-3c1d-4f43-8f5e-7a9a2d6c4e10",
      "target_id": "5c1f2f7e-8f0b-4c7e-9a4d-0e51c1a6d2f1",
      "target_name": "Globex",
      "target_url": "https://www.linkedin.com/company/globex",
      "kind": "headcount_changed",
      "importance": 3,
      "before": "1,001-5,000 employees",
      "after": "5,001-10,000 employees",
      "link": "https://www.linkedin.com/company/globex",
      "occurred_at": "2026-12-01T07:12:00.000Z",
      "unread": true
    }
  ],
  "unread_total": 1,
  "radar_unread_total": 2
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `signals[]` | object[] |  |
| `signals[].id` | string |  |
| `signals[].target_id` | string | The target it was found on |
| `signals[].target_name` | string | That page's name; null before a read |
| `signals[].target_url` | string | That page's canonical address |
| `signals[].kind` | string | What changed. new_post: A new post (after: its start; link: the post). position_changed: A new position (before and after: the positions). headline_changed: A n |
| `signals[].importance` | integer | 1: small news. 2: worth a look. 3: the kind of change you want to hear about quickly. |
| `signals[].before` | string | The previous value, when there is one |
| `signals[].after` | string | The new value, or what is new (a post's start) |
| `signals[].link` | string | Where to see it |
| `signals[].occurred_at` | string | When it happened if the page says it, else when it was noticed |
| `signals[].unread` | boolean | Found after the account last looked at the target |
| `unread_total` | integer | Unread signals of what is read (the page, or the whole list), whatever limit and unread leave out |
| `radar_unread_total` | integer | Unread posts of the list's post radars (GET /radars/posts), so one call counts everything new |

## Read What Changed on One Page

The signals found on one page since the account added it, newest first. A signal is a change between two daily reads: nothing is found between them, and a change made and undone between two reads is never seen.

`GET https://www.ohspotted.com/api/v1/targets/{id}/signals` · **No credit** · [API reference](https://www.ohspotted.com/docs)

### Request parameters

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `id` | path | string | ✅ | id returned when the page was added |
| `limit` | query | integer | — | Signals returned, newest first |
| `unread` | query | integer (`0`, `1`) | — | 1 (or true) for the signals not seen yet only; 0 (the default) for all of them |

### Python example

```python
import os

import requests

API_KEY = os.environ["OHSPOTTED_API_KEY"]
HEADERS = {"Authorization": f"Bearer {API_KEY}"}

response = requests.get(
    "https://www.ohspotted.com/api/v1/targets/5c1f2f7e-8f0b-4c7e-9a4d-0e51c1a6d2f1/signals",
    headers=HEADERS,
    params={
        "limit": "50",
    },
    timeout=120,
)
response.raise_for_status()

data = response.json()
print(data)
```

### TypeScript example

```typescript
type ReadWhatChangedOnOnePage = {
  signals?: {
    id?: string;
    target_id?: string;
    target_name?: string;
    target_url?: string;
    kind?: string;
    importance?: number;
    before?: string;
    after?: string;
    link?: string;
    occurred_at?: string;
    unread?: boolean;
  }[];
  unread_total?: number;
  radar_unread_total?: number;
};

const headers = { Authorization: `Bearer ${process.env.OHSPOTTED_API_KEY!}`, "Content-Type": "application/json" };

const params = new URLSearchParams({
  "limit": "50",
});

const response = await fetch(`https://www.ohspotted.com/api/v1/targets/5c1f2f7e-8f0b-4c7e-9a4d-0e51c1a6d2f1/signals?${params}`, { headers });
if (!response.ok) throw new Error(`HTTP ${response.status}: ${await response.text()}`);

const data = (await response.json()) as ReadWhatChangedOnOnePage;
console.log(data);
```

### Output example

Example response from the API reference, abridged.

```json
{
  "signals": [
    {
      "id": "0b8f6a1e-3c1d-4f43-8f5e-7a9a2d6c4e10",
      "target_id": "5c1f2f7e-8f0b-4c7e-9a4d-0e51c1a6d2f1",
      "target_name": "Globex",
      "target_url": "https://www.linkedin.com/company/globex",
      "kind": "headcount_changed",
      "importance": 3,
      "before": "1,001-5,000 employees",
      "after": "5,001-10,000 employees",
      "link": "https://www.linkedin.com/company/globex",
      "occurred_at": "2026-12-01T07:12:00.000Z",
      "unread": true
    }
  ],
  "unread_total": 1,
  "radar_unread_total": 2
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `signals[]` | object[] |  |
| `signals[].id` | string |  |
| `signals[].target_id` | string | The target it was found on |
| `signals[].target_name` | string | That page's name; null before a read |
| `signals[].target_url` | string | That page's canonical address |
| `signals[].kind` | string | What changed. new_post: A new post (after: its start; link: the post). position_changed: A new position (before and after: the positions). headline_changed: A n |
| `signals[].importance` | integer | 1: small news. 2: worth a look. 3: the kind of change you want to hear about quickly. |
| `signals[].before` | string | The previous value, when there is one |
| `signals[].after` | string | The new value, or what is new (a post's start) |
| `signals[].link` | string | Where to see it |
| `signals[].occurred_at` | string | When it happened if the page says it, else when it was noticed |
| `signals[].unread` | boolean | Found after the account last looked at the target |
| `unread_total` | integer | Unread signals of what is read (the page, or the whole list), whatever limit and unread leave out |
| `radar_unread_total` | integer | Unread posts of the list's post radars (GET /radars/posts), so one call counts everything new |

## Mark Everything as Seen

Marks every signal found so far as seen, on every page of the list. No body is needed. For one page, send seen: true to PATCH /targets/{id}.

`POST https://www.ohspotted.com/api/v1/signals/seen` · **No credit** · [API reference](https://www.ohspotted.com/docs)

### Request parameters

_No parameter._

### Python example

```python
import os

import requests

API_KEY = os.environ["OHSPOTTED_API_KEY"]
HEADERS = {"Authorization": f"Bearer {API_KEY}"}

response = requests.post(
    "https://www.ohspotted.com/api/v1/signals/seen",
    headers=HEADERS,
    timeout=120,
)
response.raise_for_status()

data = response.json()
print(data)
```

### TypeScript example

```typescript
type MarkEverythingAsSeen = {
  seen?: boolean;
  unread_total?: number;
  radar_unread_total?: number;
};

const headers = { Authorization: `Bearer ${process.env.OHSPOTTED_API_KEY!}`, "Content-Type": "application/json" };

const response = await fetch("https://www.ohspotted.com/api/v1/signals/seen", { method: "POST", headers });
if (!response.ok) throw new Error(`HTTP ${response.status}: ${await response.text()}`);

const data = (await response.json()) as MarkEverythingAsSeen;
console.log(data);
```

### Output example

Example response from the API reference, abridged.

```json
{
  "seen": true,
  "unread_total": 0,
  "radar_unread_total": 2
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `seen` | boolean |  |
| `unread_total` | integer |  |
| `radar_unread_total` | integer | Unread posts of the post radars, which stay unread (POST /radars/seen) |

## Code examples in other languages

Ready-to-run examples live in [`examples/`](examples); each reads your key from `OHSPOTTED_API_KEY`.

| Language | `all-signals` | `page-signals` | `mark-seen` |
|---|---|---|---|
| cURL (Bash) | [all_signals.sh](examples/curl/all_signals.sh) | [page_signals.sh](examples/curl/page_signals.sh) | [mark_seen.sh](examples/curl/mark_seen.sh) |
| PHP | [all_signals.php](examples/php/all_signals.php) | [page_signals.php](examples/php/page_signals.php) | [mark_seen.php](examples/php/mark_seen.php) |
| C# | [AllSignals.cs](examples/csharp/AllSignals.cs) | [PageSignals.cs](examples/csharp/PageSignals.cs) | [MarkSeen.cs](examples/csharp/MarkSeen.cs) |
| Go | [all_signals.go](examples/go/all_signals.go) | [page_signals.go](examples/go/page_signals.go) | [mark_seen.go](examples/go/mark_seen.go) |
| Java | [AllSignalsExample.java](examples/java/AllSignalsExample.java) | [PageSignalsExample.java](examples/java/PageSignalsExample.java) | [MarkSeenExample.java](examples/java/MarkSeenExample.java) |
| Ruby | [all_signals.rb](examples/ruby/all_signals.rb) | [page_signals.rb](examples/ruby/page_signals.rb) | [mark_seen.rb](examples/ruby/mark_seen.rb) |
| Node.js | [all_signals.mjs](examples/nodejs/all_signals.mjs) | [page_signals.mjs](examples/nodejs/page_signals.mjs) | [mark_seen.mjs](examples/nodejs/mark_seen.mjs) |

## Use cases

- **Daily digest** — Read the unread signals every morning and send them where your team works.
- **Change history** — Keep every change of a company over time.
- **Alerting** — Act only on importance 3 signals, the ones worth hearing about quickly.

## Why OhSpotted?

- **Follow pages, not feeds** — add a company page or a job post once; OhSpotted reads it every day and keeps only what changed.
- **Signals you can act on** — hiring started or stopped, headcount changed, jobs opened or closed, new posts, a new tagline or description, each with the value before and after.
- **Ranked by importance** — every signal is rated 1 (small news), 2 (worth a look) or 3 (the kind of change you want to hear about quickly).
- **Unread tracking built in** — read only what's new with `unread=1`, then mark it as seen.
- **The API is free to call** — credits only pay for the daily reads: 3 a day for a company page, 1 for a job post. Requests are counted per month: 200 on the free plan, 5,000 with a credit pack, 50,000 on Spotter and 500,000 on Signals.
- **Copy-paste examples** — Python and TypeScript in each README, 7 more languages in `examples/`.

## FAQ

### How do I authenticate?

[Create an OhSpotted account](https://www.ohspotted.com/signup), copy your API key from [your account](https://www.ohspotted.com/app#api) and send it as `Authorization: Bearer YOUR_API_KEY` with every request to `https://www.ohspotted.com/api/v1`. Keys start with `spt_`.

### How much does it cost?

`GET /signals`: No credit, `GET /targets/{id}/signals`: No credit, `POST /signals/seen`: No credit. The API itself isn't billed: what uses credits is reading the pages you follow, once a day (3 credits a day for a company page, 1 for a job post). The free plan includes 120 credits a month and 2 pages; the Spotter plan follows up to 200. See [OhSpotted pricing](https://www.ohspotted.com/pricing).

### Which changes are detected?

New posts, hiring started or stopped, headcount changes, follower jumps, tagline and description changes, jobs opened or closed, keyword matches, and pages going quiet or back active.

### How do I read only what's new?

Send `unread=1`, then `POST /signals/seen` to mark everything as seen, or `seen: true` with `PATCH /targets/{id}` for one page.

### How often are pages read?

Once a day, never in real time. A signal is a change between two daily reads, so a change made and undone between two reads is never seen.

### What happens right after I follow a page?

The first read happens shortly after, usually within minutes, and only takes the starting picture. Signals are what changes after it.

### Which languages are supported?

Any language that can make an HTTP request. This README shows Python and TypeScript; the [`examples/`](examples) folder contains cURL, PHP, C#, Go, Java, Ruby and Node.js.

## Official SDKs

Use OhSpotted from your own language with a typed client:

| SDK | Package | Install |
| --- | --- | --- |
| Node.js | [`@ohspotted/sdk`](https://www.npmjs.com/package/@ohspotted/sdk) | `npm install @ohspotted/sdk` |
| Python | [`ohspotted`](https://pypi.org/project/ohspotted/) | `pip install ohspotted` |
| Go | [`ohspotted-go`](https://pkg.go.dev/github.com/ohspotted/ohspotted-go) | `go get github.com/ohspotted/ohspotted-go` |
| .NET | [`OhSpotted`](https://www.nuget.org/packages/OhSpotted) | `dotnet add package OhSpotted` |
| Ruby | [`ohspotted`](https://rubygems.org/gems/ohspotted) | `gem install ohspotted` |
| PHP | [`ohspotted/sdk`](https://packagist.org/packages/ohspotted/sdk) | `composer require ohspotted/sdk` |
| Java | [`ohspotted-java`](https://github.com/ohspotted/ohspotted-java) | build from source, see its README |
| CLI | [`@ohspotted/cli`](https://www.npmjs.com/package/@ohspotted/cli) | `npm install -g @ohspotted/cli` |
| MCP server | [`@ohspotted/mcp`](https://www.npmjs.com/package/@ohspotted/mcp) | `npx -y @ohspotted/mcp` |

## Related repositories

- [Company Monitoring API](https://github.com/ohspotted/company-monitoring-api)
- [Hiring Signals API](https://github.com/ohspotted/hiring-signals-api)
- [Sales Trigger Events API](https://github.com/ohspotted/sales-trigger-events-api)
- [All OhSpotted repositories](https://github.com/ohspotted)

## Support

- 📚 Read the [API reference](https://www.ohspotted.com/docs).
- ✉️ Write to [contact@ohspotted.com](mailto:contact@ohspotted.com).
- 🔑 [Get your API key](https://www.ohspotted.com/signup).

---

<p align="center">
  <a href="https://www.ohspotted.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="images/logo-dark.svg">
      <img src="images/logo.svg" alt="OhSpotted" height="28">
    </picture>
  </a>
  <br>
  <sub>Built by <a href="https://www.ohspotted.com">OhSpotted</a>. Examples are released under the MIT license.</sub>
</p>
