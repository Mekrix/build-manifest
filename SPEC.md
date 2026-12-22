# Build manifest specification v1.0.0

> An open, vendor-neutral JSON format for describing a physical build: the parts to make, where to ship them and how to pick suppliers. Any CAD tool, agent or marketplace may emit or accept it. The text and schema are licensed CC BY 4.0.

## Why
Every manufacturing service has its own order form. A design tool that wants a "make this" button has to integrate each one. A shared manifest lets a tool describe the build once and send it to any service that accepts the format, including Mekrix.

## Schema
- JSON Schema (draft 2020-12): https://mekrix.com/schema/build-manifest/v1.json
- Check a manifest without an API key: POST https://mekrix.com/api/v1/manifest/check with the manifest as the body. It returns schema errors, file-free manufacturability issues and the capabilities that can make each item. Nothing is stored.
- Documents may carry "$schema": "https://mekrix.com/schema/build-manifest/v1.json" so tools can recognise them. Unknown top-level fields are ignored.

## Structure
| Field | Required | Meaning |
|---|---|---|
| items[] | yes | 1–25 parts. Each is one line of the build, made by one supplier. |
| destination | yes | Delivery address. country is an ISO 3166-1 alpha-2 code. |
| optimize | no | cheapest, fastest, local_region, highest_tolerance or balanced (default). |
| region_policy | no | global, uk_only, uk_eu_only or us_only: where parts may be made. |
| title | no | A human label for the build. |

## Items
| Field | Meaning |
|---|---|
| domain | additive, subtractive_metal, electronics, print_and_publishing, soft_goods_and_merch or packaging_and_kitting. Required. |
| quantity | Whole number, 1–100000. Required. |
| process / product | What to make, e.g. fdm, sla, laser_cut, pcb, pcba, paperback, poster, mug, mailer_box, kitting. The schema's x-vocabulary lists the values in use. |
| file_url / file_id | The design file: an HTTPS URL any service can fetch, or an id from the receiving service's upload API. |
| cover_file_url / cover_file_id | Book covers. |
| material, finish, color, size | Free text with conventional values (petg, aluminium_5052, hasl, A4, 6x9in). |
| dimensions_mm | Bounding box [x, y, z] in millimetres; z is thickness for flat parts. |
| pages, layers, components, bends | Process-specific counts. |
| tolerance_mm | Tightest tolerance needed. |
| provider, provider_sku | Escape hatches: pin a supplier, or name its exact SKU. Receivers may ignore them. |
| note | Free text for the maker, up to 1000 characters. |

## Kitting
An item with domain packaging_and_kitting and process kitting means: send every other part to one hub, pack them together and ship one parcel to the destination.

## Versioning
The version follows semantic versioning. Minor versions only add optional fields, so a v1.x document is always a valid v1 document. Breaking changes get a new schema URL (v2.json).

## Example
```json
{
  "$schema": "https://mekrix.com/schema/build-manifest/v1.json",
  "title": "Bracket, 5 off",
  "destination": {
    "name": "Ada Lovelace",
    "line1": "1 High Street",
    "city": "London",
    "postal_code": "SW1A 1AA",
    "country": "GB"
  },
  "items": [
    {
      "domain": "additive",
      "process": "fdm",
      "material": "petg",
      "quantity": 5,
      "file_url": "https://mekrix.com/samples/bracket.stl",
      "dimensions_mm": [
        60,
        40,
        20
      ]
    }
  ]
}
```
