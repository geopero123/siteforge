import { Resend } from "resend";
import {
  score,
  severities,
  websiteCategories,
  type Category,
  type Finding,
} from "@/lib/audit/schema";
import { site } from "@/lib/site";

// Report emails go through Resend. The feature stays off (and its button
// hidden) until both the API key and a sender on a verified domain are set.
export function reportEmailEnabled() {
  return !!process.env.RESEND_API_KEY && !!process.env.REPORT_EMAIL_FROM;
}

export interface ReportEmailInput {
  audit: {
    id: string;
    url: string | null;
    repository: string | null;
    status: string;
    created_at: string;
    report: null | {
      summary: string;
      score: { categories?: Partial<Record<Category, number>> };
    };
  };
  issues: Array<{ data: Finding; status: "open" | "resolved" | "ignored" }>;
}

const TOP_FINDINGS = 5;

// Audited pages and repositories supply these strings, so nothing reaches
// the HTML body unescaped.
export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function target(audit: ReportEmailInput["audit"]) {
  if (audit.url) {
    try {
      const url = new URL(audit.url);
      return url.host + (url.pathname === "/" ? "" : url.pathname);
    } catch {
      return audit.url;
    }
  }
  return audit.repository?.split("#")[0] ?? "your audit";
}

// Same scoring as the report page: only open findings count, over the
// categories this audit could observe.
export function buildReportEmail(input: ReportEmailInput) {
  const { audit, issues } = input;
  const scope = (
    audit.report?.score.categories
      ? Object.keys(audit.report.score.categories)
      : websiteCategories
  ) as Category[];
  const current = score(
    issues.map((i) => ({ ...i.data, status: i.status })),
    scope,
  );
  const open = issues
    .filter((i) => i.status === "open")
    .map((i) => i.data)
    .sort(
      (a, b) =>
        severities.indexOf(a.severity) - severities.indexOf(b.severity) ||
        b.confidence - a.confidence,
    );
  const counts = severities
    .map((s) => ({ s, n: open.filter((f) => f.severity === s).length }))
    .filter((c) => c.n > 0);
  const top = open.slice(0, TOP_FINDINGS);
  const name = target(audit);
  const link = `${site.url}/dashboard/audits/${encodeURIComponent(audit.id)}`;
  const partial = audit.status === "partial";
  // Header values must stay on one line.
  const subject = `SiteForge report: ${name} scored ${current.overall}/100`
    .replace(/[\r\n]+/g, " ")
    .slice(0, 200);
  const countLine = counts.length
    ? counts.map((c) => `${c.n} ${c.s}`).join(", ")
    : "No open findings";
  const more =
    open.length > top.length
      ? `Plus ${open.length - top.length} more in the full report.`
      : "";

  const text = [
    `SiteForge report for ${name}`,
    "",
    `Score: ${current.overall}/100${partial ? " (from completed checks only)" : ""}`,
    `Open findings: ${countLine}`,
    "",
    audit.report?.summary ?? "",
    "",
    ...(top.length ? ["Top findings:"] : []),
    ...top.map(
      (f, i) =>
        `${i + 1}. [${f.severity}] ${f.title}\n   Fix: ${f.suggestedFix}`,
    ),
    more,
    "",
    `Full report with evidence and patches: ${link}`,
    "",
    `You asked for this email from the report page. ${site.name} does not send marketing email.`,
  ]
    .filter((line, i, all) => line !== "" || all[i - 1] !== "")
    .join("\n");

  const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#f5f5f4;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#1c1917">
<div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e7e5e4;border-radius:12px;padding:28px">
<p style="margin:0 0 4px;font-size:13px;color:#78716c">SiteForge report</p>
<h1 style="margin:0 0 16px;font-size:20px;line-height:1.3">${escapeHtml(name)}</h1>
<p style="margin:0 0 4px;font-size:40px;font-weight:700;line-height:1">${current.overall}<span style="font-size:16px;font-weight:400;color:#78716c">/100</span></p>
<p style="margin:0 0 16px;font-size:14px;color:#57534e">${escapeHtml(countLine)}${partial ? " · score from completed checks only" : ""}</p>
${audit.report?.summary ? `<p style="margin:0 0 20px;font-size:14px;line-height:1.5">${escapeHtml(audit.report.summary)}</p>` : ""}
${
  top.length
    ? `<h2 style="margin:0 0 8px;font-size:15px">Top findings</h2>
<ol style="margin:0 0 12px;padding-left:20px;font-size:14px;line-height:1.5">${top
        .map(
          (f) =>
            `<li style="margin-bottom:10px"><strong>${escapeHtml(f.title)}</strong> <span style="color:#78716c">(${escapeHtml(f.severity)})</span><br><span style="color:#57534e">Fix: ${escapeHtml(f.suggestedFix)}</span></li>`,
        )
        .join("")}</ol>`
    : ""
}
${more ? `<p style="margin:0 0 20px;font-size:14px;color:#57534e">${escapeHtml(more)}</p>` : ""}
<p style="margin:0 0 24px"><a href="${escapeHtml(link)}" style="display:inline-block;background:#1c1917;color:#ffffff;text-decoration:none;padding:10px 16px;border-radius:8px;font-size:14px">Open the full report</a></p>
<p style="margin:0;font-size:12px;color:#a8a29e">You asked for this email from the report page. ${escapeHtml(site.name)} does not send marketing email.</p>
</div></body></html>`;

  return { subject, text, html, score: current.overall };
}

export async function sendReportEmail(to: string, input: ReportEmailInput) {
  if (!reportEmailEnabled()) throw new Error("Report email is not set up yet.");
  const { subject, text, html } = buildReportEmail(input);
  const resend = new Resend(process.env.RESEND_API_KEY);
  // One send per audit, recipient and UTC day: repeat clicks inside Resend's
  // idempotency window return the first result instead of sending again.
  const day = new Date().toISOString().slice(0, 10);
  const { data, error } = await resend.emails.send(
    {
      from: process.env.REPORT_EMAIL_FROM as string,
      to,
      subject,
      text,
      html,
    },
    { idempotencyKey: `siteforge-report/${input.audit.id}/${to}/${day}` },
  );
  if (error) throw new Error("The email could not be sent. Try again later.");
  return data?.id ?? null;
}
