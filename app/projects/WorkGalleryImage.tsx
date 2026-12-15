import Image from "next/image";
import { workAssetRoot, workGalleryImageSet } from "./work-image-assets";

export function WorkGalleryImage({ asset, alt, sizes }: { asset: string; alt: string; sizes: string }) {
  const srcSet = workGalleryImageSet(asset);
  return (
    <picture>
      {srcSet && <source type="image/avif" srcSet={srcSet} sizes={sizes} />}
      <Image src={`${workAssetRoot}/${asset}`} alt={alt} fill unoptimized loading="lazy" decoding="async" />
    </picture>
  );
}
