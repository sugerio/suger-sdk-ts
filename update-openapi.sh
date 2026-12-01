#!/bin/bash

# Regenerate api/openapi.yaml from [marketplace-service].
#
# marketplace-service no longer commits a Swagger 2.0 spec (it publishes OAS 3.1),
# so this script builds one from its source with swag:
# 1. swag init (Swagger 2.0, public-tagged operations only) into a temp dir
# 2. Drop the "public" tag from each operation, so the generator does not emit a
#    PublicApi class that duplicates every other API class
# 3. Convert Swagger 2.0 to OpenAPI 3.0 with openapi-generator
#
# Swagger 2.0 is deliberate: body parameters keep their names (e.g. `data`) through
# x-codegen-request-body-name, so existing callers keep working.
#
# Needs: go, swag v2 (go install github.com/swaggo/swag/v2/cmd/swag@v2.0.0-rc5),
# python3, and docker (or OPENAPI_GENERATOR set to a local openapi-generator).

set -euo pipefail

GO_SERVER_PATH="${GO_SERVER_PATH:-../marketplace-service}"
TS_SDK_PATH="$(cd "$(dirname "$0")" && pwd)"
OPENAPI_TARGET="$TS_SDK_PATH/api/openapi.yaml"
SWAG="${SWAG:-$(go env GOPATH)/bin/swag}"
OPENAPI_GENERATOR_IMAGE="${OPENAPI_GENERATOR_IMAGE:-openapitools/openapi-generator-cli:v7.20.0}"

WORK_DIR="$(mktemp -d)"
trap 'rm -rf "$WORK_DIR"' EXIT

if [ ! -d "$GO_SERVER_PATH/services/marketplace" ]; then
    echo "Error: marketplace-service not found at $GO_SERVER_PATH (set GO_SERVER_PATH)"
    exit 1
fi

echo "Generating Swagger 2.0 spec (public operations) with swag..."
(
    cd "$GO_SERVER_PATH/services/marketplace"
    GOFLAGS=-mod=readonly "$SWAG" init \
        -g cmd/marketplace-service/main.go \
        --parseDependency --parseInternal --parseDepth 10 \
        --tags public \
        -o "$WORK_DIR/swag" \
        --outputTypes json
)

echo "Dropping the 'public' tag from operations..."
python3 - "$WORK_DIR/swag/swagger.json" "$WORK_DIR/swagger-sdk.json" <<'EOF'
import json, sys

spec = json.load(open(sys.argv[1]))
for path in spec["paths"].values():
    for op in path.values():
        if isinstance(op, dict) and "tags" in op:
            op["tags"] = [t for t in op["tags"] if t != "public"] or op["tags"]
json.dump(spec, open(sys.argv[2], "w"), indent=2)
EOF

echo "Converting Swagger 2.0 to OpenAPI 3.0..."
if [ -n "${OPENAPI_GENERATOR:-}" ]; then
    "$OPENAPI_GENERATOR" generate -i "$WORK_DIR/swagger-sdk.json" -g openapi-yaml \
        -o "$WORK_DIR/conversion" --skip-validate-spec
else
    docker run --rm --user "$(id -u):$(id -g)" -v "$WORK_DIR:/work" -w /work \
        "$OPENAPI_GENERATOR_IMAGE" generate -i swagger-sdk.json -g openapi-yaml \
        -o /work/conversion --skip-validate-spec
fi

cp "$WORK_DIR/conversion/openapi/openapi.yaml" "$OPENAPI_TARGET"
echo "Updated $OPENAPI_TARGET"
echo "Next: ./regenerate.sh --version <version>"
