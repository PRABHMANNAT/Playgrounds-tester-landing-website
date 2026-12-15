import { pageMetadata } from "@/components/editorial/FieldGuide";
import WorkGallery from "./WorkGallery";
import "./webstell-projects.css";
import "./international-projects.css";
import "./work.css";

export const metadata = pageMetadata(
  "Work",
  "Explore our design portfolio and see how Playground approaches POS, CRM and custom software for complex operations.",
  "https://tech.tryplayground.net/projects",
);

export default function WorkPage() {
  return <WorkGallery />;
}
