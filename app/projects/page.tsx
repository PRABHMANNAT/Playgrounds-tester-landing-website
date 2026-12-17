import { pageMetadata } from "@/components/editorial/FieldGuide";
import WorkGallery from "./WorkGallery";

export const metadata = pageMetadata(
  "Our work",
  "Browse Playground’s illustrated software portfolio. Search by company or explore projects in commerce, creative tools, field service and customer management.",
  "https://tech.tryplayground.net/projects",
);

export default function WorkPage() {
  return <WorkGallery />;
}
