"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { severities, type Category } from "@/lib/audit/schema";
import {
  findingLocation,
  type Snapshot,
  type StoredIssue,
} from "./audit-types";
import { categoryLabel, displayTarget, modeLabel } from "./ui";
import { site } from "@/lib/site";

// A print-only copy of the whole report. Browsers save it as a PDF through
// the print dialog, so it works on desktop and mobile without a PDF library.
// It is rendered straight into <body> so print CSS can hide everything else.

const order = { open: 0, resolved: 1, ignored: 2 };

function printableDate(iso: string) {
  return new Date(iso).toLocaleString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  });
}

export function printReport(data: Snapshot) {
  const previous = document.title;
  const day = data.audit.created_at.slice(0, 10);
  // Browsers use the page title as the suggested PDF file name.
  document.title = `SiteForge report - ${displayTarget(data.audit).replace(/[\\/:*?"<>|]+/g, "-")} - ${day}`;
  const restore = () => {
    document.title = previous;
    window.removeEventListener("afterprint", restore);
  };
  window.addEventListener("afterprint", restore);
  window.print();
}

export function ReportPrint({
  data,
  score,
  scope,
}: {
  data: Snapshot;
  score: { overall: number; categories: Partial<Record<Category, number>> };
  scope: Category[];
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // Portals need the document; this only runs in the browser.
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  if (!mounted) return null;
  const { audit } = data;
  const report = audit.report;
  const issues = [...data.issues].sort(
    (a, b) =>
      order[a.status] - order[b.status] ||
      severities.indexOf(a.data.severity) - severities.indexOf(b.data.severity),
  );
  const open = issues.filter((i) => i.status === "open");
  const closed = issues.filter((i) => i.status !== "open");
  const counts = severities
    .map((s) => [s, open.filter((i) => i.data.severity === s).length] as const)
    .filter(([, n]) => n > 0);
  return createPortal(
    <div className="print-report" aria-hidden>
      <header className="pr-head">
        <div className="pr-brand">SiteForge</div>
        <div className="pr-meta">
          Audit report · {printableDate(audit.created_at)}
        </div>
      </header>

      <h1>{displayTarget(audit)}</h1>
      <p className="pr-sub">
        {modeLabel(audit.mode, !!audit.repository)}
        {audit.url && <> · {audit.url}</>}
        {audit.repository && <> · github.com/{audit.repository}</>}
      </p>

      <section className="pr-scores">
        <div className="pr-overall">
          <strong>{score.overall}</strong>
          <span>/ 100 overall</span>
        </div>
        <table>
          <tbody>
            {scope.map((c) => (
              <tr key={c}>
                <th>{categoryLabel(c)}</th>
                <td>{score.categories[c] ?? "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <p className="pr-counts">
        {open.length} open finding{open.length === 1 ? "" : "s"}
        {counts.length > 0 &&
          ": " + counts.map(([s, n]) => `${n} ${s}`).join(", ")}
        {closed.length > 0 && ` · ${closed.length} resolved or ignored`}
      </p>

      {report && (
        <section className="pr-block">
          <h2>Summary</h2>
          <p>{report.summary}</p>
          {report.mission && (
            <p>
              <strong>Mission ({report.mission.outcome}):</strong>{" "}
              {report.mission.summary}
            </p>
          )}
          {report.coverage.length > 0 && (
            <>
              <h3>What was checked</h3>
              <ul>
                {report.coverage.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </>
          )}
          {report.warnings.length > 0 && (
            <>
              <h3>Warnings</h3>
              <ul>
                {report.warnings.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}

      <h2 className="pr-section-title">Findings</h2>
      {issues.length === 0 && <p>No findings.</p>}
      {open.map((issue, index) => (
        <PrintedFinding
          key={issue.id}
          issue={issue}
          number={index + 1}
          auditUrl={audit.url}
        />
      ))}
      {closed.length > 0 && (
        <section className="pr-block">
          <h2>Resolved or ignored</h2>
          <ul>
            {closed.map((issue) => (
              <li key={issue.id}>
                [{issue.status}] {issue.data.title} -{" "}
                {findingLocation(issue.data, audit.url)}
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer className="pr-foot">
        Generated by SiteForge · {site.url.replace("https://", "")}. Scores are
        an issue-based risk index over the pages, viewports and files listed
        above, not proof of complete coverage. AI findings are hypotheses backed
        by quoted evidence; review patches before applying them.
      </footer>
    </div>,
    document.body,
  );
}

function PrintedFinding({
  issue,
  number,
  auditUrl,
}: {
  issue: StoredIssue;
  number: number;
  auditUrl: string | null;
}) {
  const f = issue.data;
  return (
    <article className="pr-finding">
      <h3>
        <span className={`pr-sev pr-${f.severity}`}>{f.severity}</span>
        {number}. {f.title}
      </h3>
      <p className="pr-loc">
        {categoryLabel(f.category)} · {findingLocation(f, auditUrl)}
        {f.viewport && ` · ${f.viewport.width}×${f.viewport.height}`} ·{" "}
        {Math.round(f.confidence * 100)}% confidence
      </p>
      <p>{f.description}</p>
      {f.evidence.length > 0 && (
        <>
          <h4>Evidence</h4>
          <ul>
            {f.evidence.slice(0, 6).map((e, i) => (
              <li key={i}>
                <strong>{e.type}:</strong> {e.detail}
              </li>
            ))}
          </ul>
        </>
      )}
      {f.reproductionSteps.length > 0 && (
        <>
          <h4>Steps to reproduce</h4>
          <ol>
            {f.reproductionSteps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </>
      )}
      <h4>Suggested fix</h4>
      <p>{f.suggestedFix}</p>
      {f.sourceFiles.length > 0 && (
        <>
          <h4>Likely source</h4>
          <ul>
            {f.sourceFiles.map((s, i) => (
              <li key={i}>
                <code>
                  {s.path}
                  {s.lines && ":" + s.lines}
                </code>{" "}
                - {s.reason}
              </li>
            ))}
          </ul>
        </>
      )}
      {f.patch && (
        <>
          <h4>Patch</h4>
          <pre>{f.patch}</pre>
        </>
      )}
    </article>
  );
}
