# TRMNL Kip Diagnostics

An open-source collection of [TRMNL](https://trmnl.com/) Liquid layouts, fixtures, and contract tests for a deliberately sparse home-infrastructure display.

It is a **front-end companion** to a polling JSON endpoint. This repository never collects diagnostics, stores credentials, calls a home network, or contains operational logs. The private endpoint implementation lives separately in [`kip-claw`](https://github.com/kip-claw/kip-claw).

## Use with Kip

1. Create a TRMNL **Polling** private plugin.
2. Import [`recipe/settings.yml`](recipe/settings.yml), or copy its values into the plugin form.
3. Set **Diagnostics endpoint** to your HTTPS endpoint. It must return the v1 schema; the default is intentionally non-personal demo data.
4. Paste [`recipe/markup.liquid`](recipe/markup.liquid) into the full-screen markup editor.
5. Preview the four fixture states before assigning the plugin to a device.

The project includes no endpoint implementation. Fork it or connect it to a compatible endpoint of your own. The original private implementation remains in [`kip-claw`](https://github.com/kip-claw/kip-claw), but it is not the public recipe default.

## Layouts

- [`recipe/markup.liquid`](recipe/markup.liquid): balanced default for a full display.
- [`recipe/layouts/status-first.liquid`](recipe/layouts/status-first.liquid): bigger operational state and notices.
- [`recipe/layouts/compact.liquid`](recipe/layouts/compact.liquid): tighter fallback for smaller panels or mashups.

Each layout is presentation-only. It treats `unknown` as a first-class state; stale or missing data must never read as healthy.

The default markup uses TRMNL Framework `flex` and `grid` primitives (not browser-side JavaScript). If you installed an earlier revision, replace the complete markup with the current [`recipe/markup.liquid`](recipe/markup.liquid); its previous row/space-distribution classes can leave an otherwise valid preview largely blank in the current editor.

## Contract

The v1 fields are documented in [`schema/diagnostics.schema.json`](schema/diagnostics.schema.json). Four representative payloads live in [`fixtures/`](fixtures/): healthy, warning, critical, and unknown.

```bash
npm test
npm run validate:fixtures
```

The tests validate every fixture and ensure every Liquid layout renders the status, freshness timestamp, and guarded metric blocks.

## Publishing a TRMNL Recipe

Before submitting, follow the repository's [publication checklist](recipe/PUBLISHING.md). It covers the required author bio and categories, safe demo data, form-field tests, supported devices, and the TRMNL review items for polling and Liquid markup.

## Privacy and security

Only use this with an endpoint appropriate to expose to the device and its renderer. Do not put credentials, private network addresses, hostnames, job logs, transcripts, account identifiers, or personal records in a polling payload.

## License

MIT. See [LICENSE](LICENSE).
