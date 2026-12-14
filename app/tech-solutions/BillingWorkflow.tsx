import { ClipboardCheck, FileText, ListChecks } from "lucide-react";
import styles from "./studio.module.css";

const stages = [
  {
    icon: FileText,
    title: "Create and check invoices",
    description: "Import supplier invoices or generate bills from agreed rates. Match line items to purchase orders and flag exceptions for review.",
  },
  {
    icon: ClipboardCheck,
    title: "Route approvals",
    description: "Assign invoices by team, amount or cost centre. Give reviewers the supporting records and keep a history of decisions.",
  },
  {
    icon: ListChecks,
    title: "Reconcile payments",
    description: "Sync approved invoices to accounting, track payment status and reconcile credits or discrepancies.",
  },
];

export function BillingWorkflow() {
  return (
    <section className={`${styles.buildApproach} ${styles.billingWorkflow}`} id="billing" aria-labelledby="billing-title">
      <div className={styles.buildCopy}>
        <h2 id="billing-title">Supplier invoicing and billing</h2>
        <p>Build a clear path from invoice to payment for medical suppliers, clinical research organisations and other teams with complex billing rules.</p>
        <p>Where relevant, tag charges by study, sponsor or cost centre so finance can trace each cost back to the work it covers.</p>
      </div>
      <div className={styles.buildCards}>
        {stages.map(({ icon: Icon, title, description }) => (
          <article className={styles.buildCard} key={title}>
            <h3>
              <span className={styles.buildIcon}><Icon size={21} strokeWidth={1.6} aria-hidden="true" /></span>
              {title}
            </h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
