#!/usr/bin/env bash
# Mark Everything as Seen – cURL example
# Usage: OHSPOTTED_API_KEY=your-key bash mark_seen.sh
set -euo pipefail

curl -sS --fail-with-body -X POST -G "https://www.ohspotted.com/api/v1/signals/seen" \
  -H "Authorization: Bearer ${OHSPOTTED_API_KEY}"
