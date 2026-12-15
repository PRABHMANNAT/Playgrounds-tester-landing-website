import widths from "./work-image-widths.json";

export const workAssetRoot = "/tech-solutions/webstell";
export const optimizedWorkAssetRoot = `${workAssetRoot}/work/optimized/v1`;

function avifSet(stem: string, sizes: number[]) {
  return sizes.map(width => `${optimizedWorkAssetRoot}/${stem}-${width}.avif ${width}w`).join(", ");
}

export const workHeroImages = {
  desktop: avifSet("field-at-dusk", widths.desktop),
  mobile: avifSet("field-at-dusk-mobile", widths.mobile),
  mobileFallback: `${optimizedWorkAssetRoot}/field-at-dusk-mobile.webp`,
};

export function workGalleryImageSet(asset: string) {
  const sizeMap: Record<string, number[]> = widths.gallery;
  const sizes = sizeMap[asset];
  const stem = asset.split("/").at(-1)?.replace(/\.webp$/, "");
  return stem && sizes ? avifSet(stem, sizes) : undefined;
}
