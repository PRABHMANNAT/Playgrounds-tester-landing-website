import { pageMetadata } from "@/components/editorial/FieldGuide";
import SpecialistPage from "../../tech-solutions/SpecialistPage";

export const metadata = pageMetadata(
  "Headless CRM",
  "Use a shared customer API across a partner portal, mobile app and service desk while controlling who can change each field.",
  "https://tech.tryplayground.net/solutions/headless-crm",
);

export default function Page() {
  return (
    <SpecialistPage brief={{
      label: "Tech Solutions | Headless CRM",
      title: "One customer record, wherever the work happens",
      art: "/tech-solutions/policy-art/coastal-boats.webp",
      intro: "A headless CRM separates the customer record from the screens people use. A partner portal, a field app and an internal service desk can each ask for the part of that record they need.",
      example: "A customer changes their delivery address",
      steps: [
        [
          "Customer portal",
          "The customer signs in and updates the delivery address for one site. The portal sends that site’s ID and the version they opened."
        ],
        [
          "Customer API",
          "The service checks access, validates the address and records the change. A newer edit triggers a review before anything is overwritten."
        ],
        [
          "Dispatch",
          "Dispatch receives the update. A parcel already on the road stays on its original route until a coordinator confirms the change."
        ]
      ],
      sections: [
        [
          "Where the record lives",
          "Some teams need a new data model. Others already run a CRM that handles contacts, sales and reporting well.",
          "We check the existing API against the jobs each screen needs to do. A small integration service may be enough to keep the current system and give partners a purpose-built experience."
        ],
        [
          "What each person can change",
          "A reseller may look after several accounts. A customer should see only their own sites. Hiding a button still leaves the underlying request to consider.",
          "We apply access rules at the service boundary and test calls across organisations. The activity history tracks who changed a field, through which application and when."
        ],
        [
          "What happens during an outage",
          "A warehouse terminal goes offline after receiving an update. When it reconnects, it can receive the same change twice.",
          "Each change has a reference and a version. Receiving systems can ignore duplicates, flag gaps and ask for a fresh copy. Staff can see which updates are still waiting."
        ],
        [
          "When a standard CRM is simpler",
          "A headless setup adds an API and custom screens to maintain. For a single sales team working in one place, there may be little to gain.",
          "We scope one customer journey first. If a configured CRM view handles the work well, we keep it and reserve custom development for the parts people struggle with."
        ]
      ],
      handover: "Run the same account through every connected application. Simulate two simultaneous edits and a delayed delivery, then trace both in the activity history. Give the support team a way to replay a failed update safely."
    }} />
  );
}
