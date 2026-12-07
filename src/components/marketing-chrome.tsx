import Link from "next/link";
import { Brand } from "./brand";
import { contactHref, site } from "@/lib/site";

// Header and footer shared by the landing page and the public text pages.
export function MarketingHeader({
  cta = { href: "/dashboard", label: "Open workspace" },
}: {
  cta?: { href: string; label: string };
}) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Brand />
        <nav aria-label="Main">
          <Link href="/#how-it-works">How it works</Link>
          <Link href="/#features">Features</Link>
          <Link href="/#pricing">Pricing</Link>
          <Link href="/demo">Sample report</Link>
          <Link href="/login">Sign in</Link>
          <Link className="button small primary" href={cta.href}>
            {cta.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}

const footerGroups: Array<{
  title: string;
  links: Array<{ href: string; label: string; external?: boolean }>;
}> = [
  {
    title: "Product",
    links: [
      { href: "/#features", label: "Features" },
      { href: "/#pricing", label: "Pricing" },
      { href: "/demo", label: "Sample report" },
      { href: "/#compare", label: "SiteForge vs Lighthouse" },
      { href: "/#faq", label: "FAQ" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: contactHref, label: "Contact", external: true },
      { href: "/security", label: "Security" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
      { href: "/refunds", label: "Refund Policy" },
    ],
  },
];

export function MarketingFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-brand">
        <Brand />
        <p>
          Real-browser website audits and GitHub repository scans, with evidence
          for every finding.
        </p>
        <a className="site-footer-mail" href={contactHref}>
          {site.contactEmail}
        </a>
      </div>
      {footerGroups.map((group) => (
        <nav key={group.title} aria-label={group.title}>
          <h2>{group.title}</h2>
          <ul>
            {group.links.map((link) => (
              <li key={link.label}>
                {link.external ? (
                  <a href={link.href}>{link.label}</a>
                ) : (
                  <Link href={link.href}>{link.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      ))}
      <div className="site-footer-base">
        <span>
          © {new Date().getFullYear()} SiteForge. Built in Tbilisi by{" "}
          <a href={site.builderUrl}>Giorgi</a>.
        </span>
        <span>Observe → Measure → Explain → Improve</span>
      </div>
    </footer>
  );
}

// Layout for long-form public pages: policies, security, about.
export function TextPage({
  eyebrow,
  title,
  lead,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: React.ReactNode;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="marketing">
      <MarketingHeader />
      <main className="landing">
        <article className="prose-page">
          <header className="prose-head">
            <div className="eyebrow">{eyebrow}</div>
            <h1>{title}</h1>
            {lead && <p className="prose-lead">{lead}</p>}
            {updated && <p className="prose-updated">Last updated {updated}</p>}
          </header>
          <div className="prose">{children}</div>
        </article>
        <MarketingFooter />
      </main>
    </div>
  );
}
