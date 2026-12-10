#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
rm -rf "$ROOT/cmd/nsgo-shadcn/registry"
mkdir -p "$ROOT/cmd/nsgo-shadcn/registry/lib" \
         "$ROOT/cmd/nsgo-shadcn/registry/theme" \
         "$ROOT/cmd/nsgo-shadcn/registry/ui"
cp "$ROOT"/lib/*.ts "$ROOT"/lib/*.tsx "$ROOT/cmd/nsgo-shadcn/registry/lib/"
cp "$ROOT"/theme/*.ts "$ROOT/cmd/nsgo-shadcn/registry/theme/"
cp "$ROOT"/ui/*.tsx "$ROOT"/ui/*.ts "$ROOT/cmd/nsgo-shadcn/registry/ui/"
echo "Synced registry files to cmd/nsgo-shadcn/registry/"
