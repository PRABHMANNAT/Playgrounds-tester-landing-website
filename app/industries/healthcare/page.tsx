import { pageMetadata } from "@/components/editorial/FieldGuide";
import SpecialistPage from "../../tech-solutions/SpecialistPage";

export const metadata = pageMetadata(
  "Healthcare software",
  "Follow a referral from intake to appointment, including record matching, access controls and follow-up.",
  "https://tech.tryplayground.net/industries/healthcare",
);

export default function Page() {
  return (
    <SpecialistPage brief={{
      label: "Industries | Health",
      title: "When software becomes a life saving tool",
      art: "/tech-solutions/prints/clouds.webp",
      intro: "In most industries, bad software is an annoyance. In health, it can be a delayed diagnosis, a missed detail or a clinician who stops trusting the tool in front of them. Any health related information is sensitive, so we know that the ownership and protection of our clients data is of the utmost importance.",
      example: "Where did the referral go?",
      steps: [
        [
          "At reception",
          "A referral arrives without a matching patient number. Reception sees what needs checking before anyone creates a second record."
        ],
        [
          "With the clinician",
          "The clinician can read the referral alongside its attachments, ask for missing information and assign a follow-up."
        ],
        [
          "Back to the patient",
          "The booking team offers a time. An unanswered invitation stays on the clinic’s list until someone takes responsibility for it."
        ]
      ],
      sections: [
        [
          "Every second in the consulting room counts",
          "A clinician has a patient in front of them. The queue, a scan and the notes for the last visit might all live in different systems.",
          "We map which details the clinician needs first. The worklist opens straight to that visit, with a clear loading state for large files and a warning if a source is unavailable."
        ],
        [
          "Two people with the same name",
          "A patient search returns two similar records. A rushed selection could put the right document in the wrong file.",
          "We design the matching step with the people who handle exceptions. Ambiguous matches go to a named reviewer. Corrections leave a record of the original decision and who changed it."
        ],
        [
          "Who can see the notes?",
          "A booking coordinator needs to see availability. A clinician may need the full history. A visiting practitioner might only need access for one session.",
          "We work through each role with the service owner, from first sign-in to the end of a placement. Together we specify what each person can read, export and change, and who reviews access logs."
        ],
        [
          "Care beyond the clinic",
          "A family member helping with an appointment may be on a shared phone. A patient may use a screen reader or need more time to complete a form.",
          "We test the whole invitation with assistive technology, keep private details out of reminders and give patients a clear way to reach a person if the online route fails."
        ]
      ],
      handover: "Walk a fictional patient through a cancelled appointment, a corrected record and a system outage. Have the clinical lead and reception team check the resulting queue, including what the next shift can see."
    }} />
  );
}
