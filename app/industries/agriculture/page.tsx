import { pageMetadata } from "@/components/editorial/FieldGuide";
import SpecialistPage from "../../tech-solutions/SpecialistPage";

export const metadata = pageMetadata(
  "Agricultural software",
  "Offline field records, crop planning and farm business tools built for work across properties.",
  "https://tech.tryplayground.net/industries/agriculture",
);

export default function Page() {
  return (
    <SpecialistPage brief={{
      label: "Industries | Agriculture",
      title: "From the paddock to the farm office",
      art: "/tech-solutions/prints/fields.webp",
      intro: "By the time the ute is back in range, a day’s work can be scattered across a notebook, a camera roll and a handful of texts. A good field record starts where the job happens.",
      example: "One inspection, even without reception",
      steps: [
        [
          "Before the drive",
          "The supervisor assigns a fencing run. The phone saves the route, gate locations and last inspection while it still has a connection."
        ],
        [
          "At the gate",
          "A worker marks a broken hinge on the map, takes a photo and saves the entry. The screen shows it’s stored on this phone."
        ],
        [
          "Back in range",
          "The entry reaches the farm office. The maintenance list links the photo to the right gate and names the person responsible for the repair."
        ]
      ],
      sections: [
        [
          "When two people work offline",
          "Two crews can record the same incident from opposite ends of a property. The second phone to reconnect might hold the earlier observation.",
          "We give each entry its own reference and record when it happened separately from when it arrived. Supervisors can reconcile two reports while keeping both photos."
        ],
        [
          "A screen you can read in the sun",
          "A thirty-field desktop form is hard to use with dusty hands. The same question can also mean different things to a contractor and a permanent employee.",
          "We take a prototype into the field, borrow the team’s language and put frequent actions within reach of one thumb. The office can fill in costing details later."
        ],
        [
          "What did that block cost?",
          "The supplier quotes by the tonne, the operator records bags and the grower wants a figure per hectare. A spreadsheet can hide a small conversion error for months.",
          "We keep the original amount and unit beside the converted figure. A manager can trace the cost of a treatment back to the delivery docket and area covered."
        ],
        [
          "Comparing offers at sale time",
          "A headline price can look attractive until freight, weight ranges and payment terms come into view.",
          "We bring offers into one view with the date, conditions and source visible. Buyers and sellers can compare the same lot on the same terms and keep a copy of the agreement."
        ]
      ],
      handover: "Take the app on a full run in flight mode. Restart the phone, edit a job in the office and reconnect at the shed. Check every photo and exception against the field notes before retiring the paper book."
    }} />
  );
}
