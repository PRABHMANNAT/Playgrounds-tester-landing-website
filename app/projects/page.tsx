import { pageMetadata } from "@/components/editorial/FieldGuide";
import WorkGallery from "./WorkGallery";
import "./webstell-projects.css";
import "./international-projects.css";
import "./work.css";

export const metadata = pageMetadata(
  "Work",
  "Explore 46 Webstell Studio design concepts and credited international project contributions.",
  "https://tech.tryplayground.net/projects",
);

export default function WorkPage() {
  return <WorkGallery />;
}
