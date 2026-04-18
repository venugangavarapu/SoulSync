#!/bin/bash

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"

echo ""
echo "  Starting Soul Sync..."

# Kill any existing process on port 3000
lsof -ti:3000 | xargs kill -9 2>/dev/null

# Start the dev server in background
npm run dev &
SERVER_PID=$!

# Wait for server to be ready
for i in {1..20}; do
  sleep 1
  if curl -s http://localhost:3000 > /dev/null 2>&1; then
    break
  fi
done

open http://localhost:3000
echo "  ✓ Opened http://localhost:3000"
echo ""
echo "  Close this window to stop the server."

wait $SERVER_PID
