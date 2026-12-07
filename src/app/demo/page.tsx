import type { Metadata } from "next";
import { Info } from "lucide-react";
import {
  MarketingFooter,
  MarketingHeader,
} from "@/components/marketing-chrome";
import { AuditView } from "@/components/audit-view";
import { demoSnapshot } from "@/lib/demo/report";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Sample report",
  description:
    "A complete SiteForge report for a fictional online store: scores, ten findings with evidence, screenshots and patches.",
};

export default function Demo() {
  const snapshot = demoSnapshot();
  return (
    <div className="marketing">
      <MarketingHeader cta={{ href: "/login", label: "Audit your own site" }} />
      <main className="main">
        <div className="alert info">
          <Info size={16} />
          <div>
            <strong>Sample report.</strong> Northwind is a fictional store, so
            its links are switched off. Everything else works: open a finding,
            filter the list, or mark one resolved and watch the score change.
          </div>
        </div>
        <AuditView id={snapshot.audit.id} demo={snapshot} />
      </main>
      <div className="landing">
        <MarketingFooter />
      </div>
    </div>
  );
}
