import { pageMetadata } from "@/components/editorial/FieldGuide";
import SpecialistPage from "../../tech-solutions/SpecialistPage";

export const metadata = pageMetadata(
  "Headless CMS",
  "Plan content models, editorial previews and migration for a headless CMS powering websites, apps and portals.",
  "https://tech.tryplayground.net/solutions/headless-cms",
);

export default function Page() {
  return (
    <SpecialistPage brief={{
      label: "Tech Solutions | Headless CMS",
      title: "Publish once, wherever your readers are",
      art: "/tech-solutions/policy-art/mountain-rowboat.webp",
      intro: "A headless content management system gives editors a place to write and organise content. Websites, apps and portals request that content through an API and choose how to present it.",
      example: "Change the opening hours for one location",
      steps: [
        [
          "Edit one entry",
          "An editor adds a holiday closure to the branch record. Other locations keep their usual trading hours."
        ],
        [
          "Check the previews",
          "The editor checks the branch page, store finder and mobile layout together. A colleague approves the change."
        ],
        [
          "Publish on time",
          "The update refreshes the affected pages. Once the holiday ends, each channel returns to the regular hours."
        ]
      ],
      sections: [
        [
          "Who benefits from going headless?",
          "A brochure site with one editor might be easiest to run with a traditional page builder. The calculation changes when the same details appear in several places.",
          "We look for repeated work. Product specifications, practitioner profiles and venue listings are good candidates because one correction can reach every place that uses the record."
        ],
        [
          "Can we keep our existing content?",
          "Older sites often mix copy, formatting and links in one field. Moving everything as a block can leave editors with the same problem in a new tool.",
          "We inventory pages and media, map each field and migrate a representative sample. Editors review real drafts before the full import. We keep a list of old URLs and check every redirect."
        ],
        [
          "Choosing the right editor",
          "A feature list rarely tells you whether an editor can publish a correction from a phone or preview two languages side by side.",
          "We try the same task in shortlisted systems such as Sanity and Payload. We compare hosting, permissions, version history, ongoing costs and the work involved in exporting your content later."
        ],
        [
          "Who looks after publishing?",
          "A successful save in the CMS doesn’t guarantee that a visitor has seen the latest version. A cached page could still show the previous copy.",
          "We show publication status, flag failed updates and give editors a route back to the previous version. We also agree who maintains the website and the CMS after launch."
        ]
      ],
      handover: "Ask an editor to create a page, request a review, schedule it and roll it back without a developer present. Check navigation, search results, image descriptions and old bookmarks on the published site."
    }} />
  );
}
