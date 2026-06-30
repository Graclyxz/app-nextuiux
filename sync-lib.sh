#!/usr/bin/env bash
# Rebuilds @nextui-ux/react and reinstalls the fresh build into this app.
# Run this whenever you change the library and want to see it here.
# The app consumes a packed tarball (not the source), so a rebuild+repack+
# reinstall is required for any library change to show up.
set -euo pipefail

LIB="../nextUI-UX"

echo "→ Building @nextui-ux/react..."
(cd "$LIB" && pnpm build && pnpm pack >/dev/null)

echo "→ Reinstalling into app-nextuiux..."
npm uninstall @nextui-ux/react >/dev/null 2>&1 || true
npm install "$LIB/nextui-ux-react-0.0.0.tgz"

echo "✓ Synced. Restart 'npm run dev' if it was running."
