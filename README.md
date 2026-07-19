# TRMNL Kip Diagnostics

An open-source collection of [TRMNL](https://trmnl.com/) Liquid layouts, fixtures, and contract tests for a deliberately sparse home-infrastructure display.

It is a **front-end companion** to a polling JSON endpoint. This repository never collects diagnostics, stores credentials, calls a home network, or contains operational logs. The private endpoint implementation lives separately in [`kip-claw`](https://github.com/kip-claw/kip-claw).

## Use with Kip

1. Create a TRMNL **Polling** private plugin.
2. Import [`recipe/settings.yml`](recipe/settings.yml), or copy its values into the plugin form.
3. Paste [`recipe/markup.liquid`](recipe/markup.liquid) into the full-screen markup editor.
4. Preview the four fixture states before assigning the plugin to a device.

The default endpoint is `https://kip.computer/api/trmnl.json`, a credential-free public summary. Fork this repository and change the polling URL if you are building a compatible endpoint of your own.

## Layouts

- [`recipe/markup.liquid`](recipe/markup.liquid): balanced default for a full display.
- [`recipe/layouts/status-first.liquid`](recipe/layouts/status-first.liquid): bigger operational state and notices.
- [`recipe/layouts/compact.liquid`](recipe/layouts/compact.liquid): tighter fallback for smaller panels or mashups.

Each layout is presentation-only. It treats `unknown` as a first-class state; stale or missing data must never read as healthy.

## Contract

The v1 fields are documented in [`schema/diagnostics.schema.json`](schema/diagnostics.schema.json). Four representative payloads live in [`fixtures/`](fixtures/): healthy, warning, critical, and unknown.

```bash
npm test
npm run validate:fixtures
```

The tests validate every fixture and ensure every Liquid layout renders the status, freshness timestamp, and guarded metric blocks.

## Privacy and security

Only use this with an endpoint appropriate to expose to the device and its renderer. Do not put credentials, private network addresses, hostnames, job logs, transcripts, account identifiers, or personal records in a polling payload.

## License

MIT. See [LICENSE](LICENSE).
