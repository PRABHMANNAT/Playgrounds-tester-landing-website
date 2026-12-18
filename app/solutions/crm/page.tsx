import { pageMetadata } from "@/components/editorial/FieldGuide";
import SpecialistPage from "../../tech-solutions/SpecialistPage";

export const metadata = pageMetadata(
  "Custom CRM systems",
  "Design a CRM around accounts, quotes and service handovers, with a practical plan for migration and reporting.",
  "https://tech.tryplayground.net/solutions/crm",
);

export default function Page() {
  return (
    <SpecialistPage brief={{
      label: "Tech Solutions | Custom CRM",
      title: "A CRM that remembers the whole conversation",
      art: "/tech-solutions/prints/coast.webp",
      intro: "The first enquiry came through the website. The price changed over the phone. The customer has just emailed someone else to say yes. A useful CRM puts those three moments together.",
      example: "From the first call to a booked job",
      steps: [
        [
          "Find the account",
          "A new enquiry matches an existing business. Sales can see the branch, billing contact and earlier quotes before calling back."
        ],
        [
          "Agree the scope",
          "A revision records the new price and expiry date. The customer sees the current offer while the team keeps earlier versions."
        ],
        [
          "Pass it on",
          "Acceptance opens a job for operations. The job carries the agreed scope and site notes, and finance gets the billing reference."
        ]
      ],
      sections: [
        [
          "Start with a week of real enquiries",
          "A sales dashboard might say a deal is open. The person looking after it knows the client is waiting on a site visit.",
          "We sit down with the team and sort through examples. Each stage gets a clear meaning, a next action and an owner. We remove fields nobody uses to make a decision."
        ],
        [
          "Keep the history worth keeping",
          "One company can trade under several names, share a phone number or have different contacts for each site.",
          "Before migration we run a sample import, show likely duplicates side by side and leave uncertain matches for the account owner. Old IDs stay attached so reports can be checked against the original export."
        ],
        [
          "Connect accounts and service",
          "There’s little value in a sales system that needs someone to copy every win into the job scheduler.",
          "We decide which system owns each detail. The CRM can read invoice status from accounting and show job progress from scheduling, with a visible queue for updates that need a second look."
        ],
        [
          "When to choose a headless CRM",
          "Sometimes the team already has a good dispatch screen or a partner portal. Another login would get in the way.",
          "A headless CRM makes customer records available through an API. Your team can keep the screens that work and add account history exactly where they need it."
        ]
      ],
      handover: "Reconcile open deals by value and owner, then follow a sample quote through to a paid invoice. We agree a cutover window, a way back and a named person to handle exceptions on day one."
    }} />
  );
}
