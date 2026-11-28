#!/usr/bin/env bash
set -euo pipefail

host="127.0.0.1"
port="3000"
response_file="$(mktemp)"
log_file="$(mktemp)"

npm run start -- --hostname "$host" --port "$port" >"$log_file" 2>&1 &
server_pid=$!
cleanup() {
  kill "$server_pid" 2>/dev/null || true
  rm -f "$response_file" "$log_file"
}
trap cleanup EXIT

if ! curl --silent --fail --retry 30 --retry-connrefused --retry-delay 1 \
  "http://${host}:${port}/" --output "$response_file"; then
  cat "$log_file"
  exit 1
fi

if ! grep --fixed-strings --quiet "Hotwire for Frontend Developers" "$response_file"; then
  echo "The landing page response did not contain its expected heading."
  exit 1
fi
