import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/marketing-chrome";
import { contactHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "How SiteForge credits, failed audits, cancellations and refunds work.",
};

export default function Refunds() {
  return (
    <TextPage
      eyebrow="Legal"
      title="Refund Policy"
      lead="Short version: if an audit fails, you get the credit back automatically. If something else went wrong, email us and we’ll sort it out."
      updated={site.policiesUpdated}
    >
      <h2>Failed audits</h2>
      <p>
        If an audit fails, for example because the site or repository couldn’t
        be reached or the audit worker stopped, its credit goes back to the
        balance it came from automatically. You don’t need to ask.
      </p>
      <p>
        A <strong>partial report</strong>, where the audit finished but some
        checks were skipped and the report shows a warning, counts as a test.
      </p>

      <h2>Credits</h2>
      <ul>
        <li>
          <strong>Pay as you go ($2):</strong> one test credit that doesn’t
          expire.
        </li>
        <li>
          <strong>Forge Monthly ($7.99/month):</strong> 20 credits for each paid
          billing period. They expire when the period ends and don’t roll over.
        </li>
        <li>Monthly credits are used before single-test credits.</li>
      </ul>

      <h2>Canceling Forge Monthly</h2>
      <p>
        You can cancel renewal at any time from the billing portal in your
        workspace. You won’t be charged again, and the credits you already paid
        for stay usable until the end of the current period.
      </p>

      <h2>Asking for a refund</h2>
      <p>
        If you were charged by mistake, or SiteForge didn’t work the way it’s
        described, email <a href={contactHref}>{site.contactEmail}</a> from the
        address on your account with the date of the payment and what went
        wrong. We’ll review it and reply within a few business days.
      </p>
      <p>
        When a payment is refunded, the unused credits it bought are removed
        from your balance. Audits you already ran and their reports stay in your
        account.
      </p>

      <p>
        This policy is part of the <Link href="/terms">Terms of Service</Link>{" "}
        and doesn’t limit any rights you have under consumer law.
      </p>
    </TextPage>
  );
}
