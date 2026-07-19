# TRMNL Recipe publication checklist

This repository is a source-controlled starting point for a community Recipe. The final Recipe is configured in the TRMNL dashboard, so complete these dashboard settings before submitting it for review.

## Dashboard setup

- Set the strategy to **Polling**, use the Liquid polling URL from [`settings.yml`](settings.yml), and leave headers empty. The endpoint must be HTTPS and credential-free.
- Keep the 30-minute refresh interval unless the data source needs a slower cadence. Do not add cache-busting or randomized query parameters merely to force fresh data.
- Import the **Diagnostics endpoint** form field. Confirm its default remains the repository's non-personal fixture and its placeholder is an example URL.
- In the Recipe's `author_bio`, include a contact link: `<a href="https://github.com/kip-claw/trmnl-kip-diagnostics">GitHub support and source</a>`.
- Select only accurate, family-friendly categories. This Recipe contains operational-status text only; do not add categories that imply monitoring services it does not supply.
- Add no credentials, private IPs, hostnames, account identifiers, logs, or personal records to the form, endpoint, preview, or screenshots.

## Test before submission

- Set the endpoint field to each of the four fixtures in [`../fixtures/`](../fixtures/): healthy, warning, critical, and unknown. Edit/save each field value and confirm the preview changes.
- Confirm the safe default fixture renders without an external account or a private endpoint.
- Check the full layout on TRMNL OG and TRMNL X landscape, plus TRMNL X portrait. Verify content is not clipped and the screen is mostly content rather than whitespace.
- Check status-first and compact layouts if offering them as alternate views; use the appropriate display size rather than shrinking text until it becomes illegible.
- Confirm missing metrics display `unavailable` or `—`, and that stale or unknown data cannot appear healthy.
- Capture a non-personal preview for the submission. Never use a screenshot of a real home system.

## Markup guardrails

- Prefer TRMNL Framework classes and Liquid over custom CSS or JavaScript.
- Do not add asynchronous browser API calls, custom fonts, inline `opacity`, or page-load JavaScript handlers. Use `DOMContentLoaded` if JavaScript ever becomes necessary.
- Use Liquid truncation, data clamping, or Framework overflow utilities for future long strings; test any new chart with a unique class identifier.
- Keep shared markup DRY when multiple views gain common content.

The checklist follows TRMNL's [Recipe publishing tips](https://trmnl.com/blog/plugin-recipe-publishing-tips) (accessed July 19, 2026).
