// next/image loader for the static export: picks the pre-generated width from public/projets/_w/
// (made by scripts/resize-images.py). Widths must match images.deviceSizes / imageSizes in next.config.ts.
const generated = new Set([96, 384, 640, 960, 1280]);

export default function imageLoader({ src, width }: { src: string; width: number }) {
  const m = src.match(/^\/projets\/([^/]+)\.webp$/);
  if (m && generated.has(width)) return `/projets/_w/${m[1]}-${width}.webp`;
  return m ? src : `${src}?w=${width}`; // 1920 = original file
}
