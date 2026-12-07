import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/marketing-chrome";
import { contactHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Security",
  description:
    "How SiteForge tests your website and reads your repository without changing either, where results are stored and who can see them.",
};

export default function Security() {
  return (
    <TextPage
      eyebrow="Trust"
      title="How SiteForge handles your site and code"
      lead="SiteForge reads. It never writes. Here is exactly what happens during an audit and what is kept afterwards."
    >
      <h2>Website audits</h2>
      <ul>
        <li>
          Each audit runs in its own temporary cloud machine that is started for
          that audit and shut down when it ends.
        </li>
        <li>
          The browser is Chromium with its sandbox enabled. The machine can
          reach the public internet only: private networks, localhost and cloud
          metadata addresses are blocked, so an audit can’t be used to reach
          internal systems.
        </li>
        <li>
          SiteForge visits pages like an anonymous visitor. It doesn’t sign in
          to your site.
        </li>
        <li>
          In Mission mode, forms are only submitted if you tick the box that
          allows it. Purchases and destructive controls (delete, cancel and
          similar) are always blocked, and every mission has step and time
          limits.
        </li>
      </ul>

      <h2>Repository scans</h2>
      <ul>
        <li>
          SiteForge scans <strong>public GitHub repositories</strong>. Signing
          in with GitHub does not give it access to any of your repositories,
          public or private.
        </li>
        <li>
          It downloads one read-only archive of the exact commit it scans and
          reads it inside the temporary audit machine. The code is discarded
          when that machine shuts down.
        </li>
        <li>
          What’s saved is the report: findings, file paths and line numbers, and
          short quotes of code used as evidence. Any secret found in your code
          is masked before it is saved or shown.
        </li>
        <li>
          Suggested patches are files you download. SiteForge has no way to
          push, open pull requests or change anything in your repository.
        </li>
      </ul>

      <h2>Where results live and who can see them</h2>
      <ul>
        <li>
          Reports and screenshots are stored in Supabase. Database row-level
          security means only the account that ran an audit can read it.
        </li>
        <li>
          Screenshots are kept in a private storage bucket and shown through
          short-lived signed links, never public URLs.
        </li>
        <li>
          Payments go through Stripe’s hosted checkout. Card details never touch
          SiteForge’s servers.
        </li>
      </ul>

      <h2>AI analysis</h2>
      <p>
        SiteForge uses Google’s Gemini API to review screenshots, mission steps
        and repository code. Measurable problems are found by deterministic
        checks first. Every AI finding must quote real evidence from your page
        or a real line from your code, or it is thrown away, and a suggested
        patch is only kept if every line it removes really exists in the file.
        AI findings are labeled and their confidence is capped, so you can tell
        them apart from measured results.
      </p>

      <h2>Found a security problem?</h2>
      <p>
        Please email <a href={contactHref}>{site.contactEmail}</a> with the
        details and steps to reproduce. We’ll confirm we received it and keep
        you updated while it’s fixed. Please don’t test against other users’
        data or run disruptive tests.
      </p>
      <p>
        For what we collect and how long we keep it, see the{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </TextPage>
  );
}
