import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { contactHref, site } from "@/lib/site";

// Lighthouse is free and excellent at performance; this table is honest about
// where each tool fits rather than claiming SiteForge replaces it.
const rows: Array<{
  label: string;
  lighthouse: string;
  siteforge: string;
  lighthouseHas: boolean;
  siteforgeHas?: boolean;
}> = [
  {
    label: "Pages per run",
    lighthouse: "One page, one device setting",
    siteforge: "Up to 5 pages, each at desktop, tablet and mobile size",
    lighthouseHas: true,
  },
  {
    label: "Performance scores",
    lighthouse: "Detailed lab metrics and Core Web Vitals",
    siteforge:
      "Navigation timing only; use Lighthouse for deep performance work",
    lighthouseHas: true,
    siteforgeHas: false,
  },
  {
    label: "Accessibility",
    lighthouse: "axe-based checks on the tested page",
    siteforge:
      "axe-core WCAG 2.1 AA at every viewport, with the failing element and a screenshot",
    lighthouseHas: true,
  },
  {
    label: "Security headers and cookies",
    lighthouse: "A few best-practice checks",
    siteforge:
      "HSTS, CSP, clickjacking, cookie flags and mixed content, with the header to add",
    lighthouseHas: true,
  },
  {
    label: "Your source code",
    lighthouse: "Not read",
    siteforge:
      "Leaked secrets, injection risks, unsafe CI and Docker setups, AI code review",
    lighthouseHas: false,
  },
  {
    label: "Vulnerable dependencies",
    lighthouse: "Not checked",
    siteforge: "Lockfiles from 11 ecosystems checked against OSV.dev",
    lighthouseHas: false,
  },
  {
    label: "Fixes",
    lighthouse: "General advice and documentation links",
    siteforge:
      "The file and line causing it, plus a patch checked against your code",
    lighthouseHas: false,
  },
  {
    label: "Real user goals",
    lighthouse: "Not tested",
    siteforge:
      "Missions: describe a goal and watch the browser try it, step by step",
    lighthouseHas: false,
  },
];

export function Comparison() {
  return (
    <section id="compare" className="section">
      <div className="section-head reveal">
        <div className="eyebrow">SiteForge vs Lighthouse</div>
        <h2>Lighthouse measures speed. SiteForge finds what’s broken.</h2>
        <p>
          Lighthouse is free and great at performance. SiteForge covers what it
          doesn’t: more pages and screen sizes, your source code and
          dependencies, and fixes tied to the exact line. Many teams use both.
        </p>
      </div>
      <div
        className="compare-table reveal"
        role="region"
        aria-label="SiteForge compared with Lighthouse"
        tabIndex={0}
      >
        <table>
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">Check</span>
              </th>
              <th scope="col">Lighthouse</th>
              <th scope="col" className="compare-ours">
                SiteForge
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td data-label="Lighthouse">
                  {row.lighthouseHas ? (
                    <Check size={14} aria-hidden className="compare-yes" />
                  ) : (
                    <Minus size={14} aria-hidden className="compare-no" />
                  )}
                  {row.lighthouse}
                </td>
                <td data-label="SiteForge" className="compare-ours">
                  {row.siteforgeHas === false ? (
                    <Minus size={14} aria-hidden className="compare-no" />
                  ) : (
                    <Check size={14} aria-hidden className="compare-yes" />
                  )}
                  {row.siteforge}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const faqs: Array<{ q: string; a: React.ReactNode; text: string }> = [
  {
    q: "Do I need to install anything?",
    text: "No. Paste a website address, a GitHub repository, or both. SiteForge runs everything in the cloud.",
    a: "No. Paste a website address, a GitHub repository, or both. SiteForge runs everything in the cloud.",
  },
  {
    q: "Will SiteForge change my website or repository?",
    text: "Never. It visits your site like an anonymous visitor and reads your code. Patches are files you download; nothing is pushed to your repository. Missions only submit forms when you allow it, and purchases and destructive buttons are always blocked.",
    a: (
      <>
        Never. It visits your site like an anonymous visitor and reads your
        code. Patches are files you download; nothing is pushed to your
        repository. Missions only submit forms when you allow it, and purchases
        and destructive buttons are always blocked.{" "}
        <Link href="/security">How SiteForge handles your site and code</Link>
      </>
    ),
  },
  {
    q: "Can it scan private repositories?",
    text: "Not yet for every account. Right now SiteForge scans public GitHub repositories, and signing in with GitHub doesn't give it access to your repositories.",
    a: "Not yet for every account. Right now SiteForge scans public GitHub repositories, and signing in with GitHub doesn’t give it access to your repositories.",
  },
  {
    q: "How long does an audit take?",
    text: "A few minutes for most audits. Quick scans stop within 5 minutes, code-only scans within 10, and Full audits within 15.",
    a: "A few minutes for most audits. Quick scans stop within 5 minutes, code-only scans within 10, and Full audits within 15.",
  },
  {
    q: "Is it just AI guessing?",
    text: "No. Measurable problems such as accessibility violations, console errors, missing headers and vulnerable packages come from deterministic checks. AI fills the gaps, and any AI finding that can't quote real evidence from your page or code is thrown away.",
    a: "No. Measurable problems such as accessibility violations, console errors, missing headers and vulnerable packages come from deterministic checks. AI fills the gaps, and any AI finding that can’t quote real evidence from your page or code is thrown away.",
  },
  {
    q: "What if an audit fails?",
    text: "Its credit goes back to your balance automatically. A partial report, where some checks were skipped, counts as a test.",
    a: (
      <>
        Its credit goes back to your balance automatically. A partial report,
        where some checks were skipped, counts as a test.{" "}
        <Link href="/refunds">Refund Policy</Link>
      </>
    ),
  },
  {
    q: "Can I share a report with my team or client?",
    text: "Yes. Every finished report has a Download PDF button with the scores, every finding, its evidence and the suggested fix.",
    a: "Yes. Every finished report has a Download PDF button with the scores, every finding, its evidence and the suggested fix.",
  },
  {
    q: "Can I cancel Forge Monthly?",
    text: "Any time, from the billing portal in your workspace. You won't be charged again, and credits you already paid for stay usable until the period ends.",
    a: "Any time, from the billing portal in your workspace. You won’t be charged again, and credits you already paid for stay usable until the period ends.",
  },
  {
    q: "Which sites can I audit?",
    text: "Websites and repositories you own or have permission to test.",
    a: (
      <>
        Websites and repositories you own or have permission to test. See the{" "}
        <Link href="/terms">Terms of Service</Link>.
      </>
    ),
  },
];

export function Faq() {
  const structured = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.text },
    })),
  };
  return (
    <section id="faq" className="section">
      <div className="faq reveal">
        <div className="section-head" style={{ margin: 0 }}>
          <div className="eyebrow">FAQ</div>
          <h2>Questions people ask before their first audit.</h2>
          <p>
            Something else? Email{" "}
            <a className="text-link" href={contactHref}>
              {site.contactEmail}
            </a>
            .
          </p>
        </div>
        <div className="faq-list">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        // Static content from this file; no user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structured) }}
      />
    </section>
  );
}
