# 4. Gift thumbnails are resized by Next's optimizer for any https host

Date: 2026-12-02
Status: Accepted

## Context

A gift's image URL is either typed by the owner or taken from the gift's link
(`og:image`), so it points at any shop. The card shows it in a 160px box, but
the browser downloaded the shop's full-size photo, often several MB.

## Decision

`GiftCard` loads images through Next's `/_next/image` (`getGiftThumbnail` in
`apps/web/src/utils/thumbnail.ts`), which resizes them to 384px (750px for
2x screens) and caches them. `next.config.js` therefore allows
`remotePatterns` for `https` with hostname `**`, which looks like an open
proxy but is intended: the hosts can't be listed in advance.

Limits that keep it narrow:

- https only; an http image is shown as is, unresized.
- Only the widths and quality the app uses are accepted (`qualities: [75]`,
  Next's default sizes), and SVGs are rejected (`dangerouslyAllowSVG` stays
  off).
- Next refuses private and local addresses (`dangerouslyAllowLocalIP` stays
  off) and doesn't forward headers; redirects are limited to 1
  (`maximumRedirects`).
- If the optimizer can't fetch an image, the card tries the original URL
  before falling back to the placeholder.

## Consequences

- Anyone can make the server fetch and resize an image from any public https
  URL via `/_next/image`. The cost is bandwidth and cache disk, which is
  bounded by `maximumDiskCacheSize`. Revisit if it's abused (e.g. a host
  allow-list or our own proxy route with a rate limit).
- Existing gifts get thumbnails too; no migration is needed.
