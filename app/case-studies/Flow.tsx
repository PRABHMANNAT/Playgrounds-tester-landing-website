import { ArrowDown, Database, GitBranch, Inbox } from "lucide-react";
import type { Study } from "./studies";
import styles from "./studies.module.css";

export function Flow({ study }: { study: Study }) {
  const [input, system, decision, yes, no] = study.flow;
  return (
    <figure className={styles.flow} aria-label={`${study.name} workflow`}>
      <div><Inbox aria-hidden="true" />{input}</div>
      <ArrowDown aria-hidden="true" />
      <div><Database aria-hidden="true" />{system}</div>
      <ArrowDown aria-hidden="true" />
      <div className={styles.decision}><GitBranch aria-hidden="true" />{decision}</div>
      <div className={styles.outcomes}>
        <div><span>Yes</span>{yes}</div>
        <div><span>No</span>{no}</div>
      </div>
    </figure>
  );
}
