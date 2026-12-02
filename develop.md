# Suger TypeScript SDK Development Guide

## Project Overview

The Suger TypeScript SDK is an auto-generated client library for the Suger API, built using OpenAPI Generator from a specification that is itself generated from [marketplace-service](https://github.com/sugerio/marketplace-service).

## How to generate the code

### Step1: Updates OpenAPI spec to latest

```bash
./update-openapi.sh
```

### Step2: Regenerates TypeScript SDK from OpenAPI spec
```bash
./regenerate.sh
```
Or, to use a different version
```bash
./regenerate.sh --version xxx
```

### Step3: Remove files the generator no longer produces
The generator does not delete files for operations or models that left the spec.
Delete every file listed in the previous `.openapi-generator/FILES` but not the new one.

Hand-written files are not generated; keep them: `test/`, `openapi-generator-ignore/`
(the `tsconfig.json` that CI copies over the generated one), `update-openapi.sh`,
`regenerate.sh`, `develop.md` and `.gitignore`.

## To run test

```bash
npm install -D vitest
cp openapi-generator-ignore/tsconfig.json .
npm install
npm test
```

`test/api_enum_values.test.ts` runs offline. The live tests (`test/offertest.test.ts`,
`test/producttest.test.ts`) call api.dev.suger.cloud and are skipped unless
`SUGER_API_KEY` is set (`SUGER_API_KEY="Key <api key>" npm test`).
