/** Delivery settings for artwork photography on isabellabilliet.com. */
export const ARTWORK_QUALITY = 90;

/** Long-edge cap for generated WebP/AVIF delivery files. Never upscale past the original. */
export const ARTWORK_MAX_LONG_EDGE = 2400;

/**
 * srcset widths. 2400 sits between Next's default 2048 and 3840 so retina
 * artwork views get a sharp candidate without requesting a 3840px upsample.
 */
export const ARTWORK_DEVICE_SIZES = [640, 750, 828, 1080, 1200, 1600, 1920, 2048, 2400, 3840];

/** Work detail is max-w-6xl, 8/12 columns: ~800px CSS wide on desktop. */
export const WORK_DETAIL_SIZES = "(max-width: 1024px) 100vw, 800px";
export const WORK_CARD_SIZES = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw";
export const FEATURED_SIZES = "(max-width: 768px) 40vw, 40vw";
export const EXHIBITION_SIZES = "(max-width: 768px) 100vw, 25vw";
export const ABOUT_PORTRAIT_SIZES = "(max-width: 768px) 100vw, 40vw";
export const ABOUT_MEDIUM_SIZES = "(max-width: 768px) 100vw, 33vw";
