#!/bin/bash

# Regenerate the TypeScript SDK from api/openapi.yaml (see update-openapi.sh).
#
# Usage: ./regenerate.sh [--version X.Y.Z]
# Needs docker (or OPENAPI_GENERATOR set to a local openapi-generator) and jq.

set -euo pipefail

DEFAULT_VERSION="3.129.0"
OPENAPI_GENERATOR_IMAGE="${OPENAPI_GENERATOR_IMAGE:-openapitools/openapi-generator-cli:v7.20.0}"

while [[ $# -gt 0 ]]; do
  case $1 in
    --version)
      VERSION="$2"
      shift 2
      ;;
    *)
      echo "Unknown option: $1"
      echo "Usage: $0 [--version X.Y.Z]"
      exit 1
      ;;
  esac
done

# npm needs plain semver: drop a leading "v".
VERSION=${VERSION:-$DEFAULT_VERSION}
VERSION=${VERSION#v}

cd "$(dirname "$0")"

GENERATE_ARGS=(
  generate
  -i api/openapi.yaml
  -g typescript
  --git-repo-id suger-sdk-ts
  --git-user-id sugerio
  --additional-properties=npmName=suger-sdk-ts
  --additional-properties=npmVersion="$VERSION"
  --additional-properties=supportsES6=true
)

echo "Generating TypeScript SDK $VERSION..."
if [ -n "${OPENAPI_GENERATOR:-}" ]; then
  "$OPENAPI_GENERATOR" "${GENERATE_ARGS[@]}" -o ./
else
  docker run --rm --user "$(id -u):$(id -g)" -v "$PWD:/local" -w /local \
    "$OPENAPI_GENERATOR_IMAGE" "${GENERATE_ARGS[@]}" -o /local
fi

# The generator writes package.json without a test script; the tests run with vitest.
jq '.scripts.test = "vitest run"' package.json > package.tmp.json && mv package.tmp.json package.json

echo "Code regeneration complete! Next: remove files the generator no longer produces (develop.md Step3)."
