# build-manifest

An open, vendor-neutral JSON format for describing a physical build: what to make (`items`), where it goes
(`destination`) and how to pick suppliers (`optimize`). One manifest can mix 3D printing, laser cutting, CNC, sheet
metal, PCBs, books, wall art, merch and packaging. Any tool can emit or accept it.

- Spec: [SPEC.md](SPEC.md) (also at https://mekrix.com/docs/spec)
- JSON Schema: [schema/build-manifest-v1.json](schema/build-manifest-v1.json) (`$id` https://mekrix.com/schema/build-manifest/v1.json)
- Examples: [examples/](examples/)

## Check a manifest offline

```js
import { checkManifest } from './dist/checker.mjs';
const result = checkManifest(JSON.parse(text));
// { valid, orderable, items: [{ capabilities, issues: [{ code, severity, message, remediation }] }] }
```

The checker runs the schema check, design checks that need no file (sizes against build envelopes, minimum
quantities, required fields per process) and capability matching. It makes no network calls. To check files too
(mesh watertightness, print DPI, Gerber layers) and get landed prices, send the manifest to a service that accepts
it, e.g. `POST https://mekrix.com/api/v1/quotes` or the hosted no-key checker `POST https://mekrix.com/api/v1/manifest/check`.

## Licence

Spec, schema and examples: CC BY 4.0. Checker code: MIT (bundles [Zod](https://zod.dev), MIT).
