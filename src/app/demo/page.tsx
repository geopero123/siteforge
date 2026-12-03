import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { Brand } from "@/components/brand";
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
      <header className="topbar">
        <div className="topbar-inner">
          <Brand />
          <nav aria-label="Main">
            <Link href="/#features">Features</Link>
            <Link href="/#pricing">Pricing</Link>
            <Link href="/login">Sign in</Link>
            <Link className="button small primary" href="/login">
              Audit your own site
            </Link>
          </nav>
        </div>
      </header>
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
    </div>
  );
}
