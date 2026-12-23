// Cloudinary links, resized and compressed by Cloudinary itself. Nothing is downloaded or copied.
//
// Paste the plain link in the CMS. These helpers add the settings when the page is built:
//   .../image/upload/v123/photo.png  ->  .../image/upload/c_limit,w_900/f_auto/q_auto/v123/photo.png
//
//   w_900    at most 900px wide (c_limit: never enlarged)
//   f_auto   the best format the visitor's browser supports (AVIF, WebP...)
//   q_auto   the smallest file that still looks the same
//
// Any other link or path is returned as it is.
const isCloudinary = (src: string) => src.includes('res.cloudinary.com/') && src.includes('/upload/')

export const cloudinaryImg = (src: string, width: number, quality = 'auto') => isCloudinary(src)
  ? src.replace('/upload/', `/upload/c_limit,w_${width}/f_auto/q_${quality}/`)
  : src

export const cloudinaryVideo = (src: string) => isCloudinary(src)
  ? src.replace('/upload/', '/upload/f_auto/q_auto/')
  : src

/** The same photo in several widths, so phones download a smaller one than desktops. */
export const cloudinarySet = (src: string) => isCloudinary(src)
  ? [600, 900, 1400, 1920].map(w => `${cloudinaryImg(src, w)} ${w}w`).join(', ')
  : undefined
