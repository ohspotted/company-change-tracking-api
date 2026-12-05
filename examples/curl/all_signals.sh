#!/usr/bin/env bash
# Read What Changed on All Your Pages – cURL example
# Usage: OHSPOTTED_API_KEY=your-key bash all_signals.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://www.ohspotted.com/api/v1/signals" \
  -H "Authorization: Bearer ${OHSPOTTED_API_KEY}" \
  --data-urlencode limit=50 \
  --data-urlencode unread=1
