import Image from "next/image";
import type { Preview } from "./studies";
import styles from "./studies.module.css";

type Props = {
  item: Pick<Preview, "slug" | "name">;
  sizes: string;
  featured?: boolean;
  full?: boolean;
};

export function Screen({ item, sizes, featured = false, full = false }: Props) {
  const src = `/tech-solutions/studies/${item.slug}`;
  return (
    <picture className={styles.screen}>
      {!full && <source srcSet={`${src}-thumb.webp 768w, ${src}.webp 1536w`} sizes={sizes} />}
      <Image src={`${src}.webp`} alt={full ? `${item.name} interface illustration` : ""}
        width={1536} height={1024} unoptimized loading={featured ? "eager" : "lazy"}
        fetchPriority={featured ? "high" : "auto"} />
    </picture>
  );
}
