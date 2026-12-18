/**
 * Regiondo product photos the site must not show, even while they are still
 * attached to a product in Regiondo. Each entry is the image's Regiondo key,
 * the part of the CDN filename shared by every crop of it
 * (`big-ticket-image-<key>-cropped600-400….jpeg`, `…-thumbnail-360x240.jpeg`).
 *
 * Remove an entry only once the photo is gone from Regiondo too.
 */
const WITHDRAWN_IMAGE_KEYS: readonly string[] = [
  // 2026-12-18: Dolomites group photo, permission to use it withdrawn.
  // Was on the Cortina/Misurina, Lake Braies/Tre Cime and p-348519 tours.
  "6a035b0dbb9e9776032147",
];

/** True when the URL is a crop of a withdrawn Regiondo photo. */
export function isWithdrawnImage(url: string | null | undefined): boolean {
  if (!url) return false;
  return WITHDRAWN_IMAGE_KEYS.some((key) => url.includes(`big-ticket-image-${key}`));
}
