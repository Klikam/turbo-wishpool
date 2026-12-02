// Widths must be in Next's image sizes (`imageSizes` / `deviceSizes`), or
// /_next/image answers 400. The card is at most ~380px wide, so these are its
// 1x and 2x sizes.
const THUMBNAIL_WIDTH = 384;
const THUMBNAIL_WIDTH_2X = 750;
const THUMBNAIL_QUALITY = 75;

function optimizedUrl(imageUrl: string, width: number) {
  const params = new URLSearchParams({
    url: imageUrl,
    w: String(width),
    q: String(THUMBNAIL_QUALITY),
  });
  return `/_next/image?${params.toString()}`;
}

/**
 * Points a gift's image at Next's image optimizer, which resizes it to
 * thumbnail size. Only https images are allowed through (see `remotePatterns`
 * in next.config.mjs), so others get no thumbnail and show the original.
 */
export function getGiftThumbnail(imageUrl: string) {
  if (!imageUrl.startsWith("https://")) return undefined;
  return {
    src: optimizedUrl(imageUrl, THUMBNAIL_WIDTH),
    srcSet: `${optimizedUrl(imageUrl, THUMBNAIL_WIDTH)} 1x, ${optimizedUrl(imageUrl, THUMBNAIL_WIDTH_2X)} 2x`,
  };
}
