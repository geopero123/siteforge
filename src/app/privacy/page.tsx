import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/marketing-chrome";
import { contactHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What SiteForge collects when you run an audit, who processes it, how long it is kept and how to delete it.",
};

export default function Privacy() {
  return (
    <TextPage
      eyebrow="Legal"
      title="Privacy Policy"
      lead="SiteForge collects what it needs to run your audits and keep your account working. Nothing is sold, and there are no advertising or analytics trackers."
      updated={site.policiesUpdated}
    >
      <h2>Who runs SiteForge</h2>
      <p>
        SiteForge is run by {site.operator}. For any privacy question or
        request, email <a href={contactHref}>{site.contactEmail}</a>.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Account details.</strong> Your email address. If you sign in
          with GitHub, the basic profile GitHub shares at sign-in, such as your
          username and avatar. GitHub sign-in does not give SiteForge access to
          your repositories.
        </li>
        <li>
          <strong>What you ask us to audit.</strong> Website addresses,
          repository names and branches, project names and any mission goal you
          write.
        </li>
        <li>
          <strong>Audit results.</strong> Screenshots of the pages we test,
          measured page data (console errors, failed requests, headers,
          accessibility results), findings, and short quotes of source code used
          as evidence. Secrets found in code are masked before they are saved.
        </li>
        <li>
          <strong>Billing records.</strong> Your purchases, credit balance and a
          payment-provider customer reference. Card details are entered on
          Stripe’s hosted checkout and never reach SiteForge’s servers.
        </li>
        <li>
          <strong>Technical data.</strong> Sign-in cookies that keep you logged
          in, and the standard request logs (such as IP address and browser)
          kept by our hosting providers.
        </li>
      </ul>

      <h2>How we use it</h2>
      <p>
        To run the audits you start, show you their results, keep your account
        and credits correct, prevent abuse (for example the limits on how many
        audits an account can start), and reply when you contact us. We don’t
        sell your data or use it for advertising.
      </p>

      <h2>Services that process data for us</h2>
      <ul>
        <li>
          <strong>Supabase</strong>: sign-in, the database and private storage
          for screenshots.
        </li>
        <li>
          <strong>Vercel</strong>: hosting for the website and the temporary
          cloud machines that run each audit.
        </li>
        <li>
          <strong>Google Gemini API</strong>: AI analysis. Screenshots, page
          data, mission steps and batches of repository source code are sent to
          Gemini to look for problems.
        </li>
        <li>
          <strong>Stripe</strong>: payments, invoices and the billing portal.
        </li>
        <li>
          <strong>Resend</strong>: sends a report summary to your account
          email, only when you press “Email me this report”.
        </li>
        <li>
          <strong>GitHub</strong> and <strong>OSV.dev</strong>: we download
          public repositories from GitHub, and send package names and versions
          from lockfiles to OSV.dev to check for known vulnerabilities.
        </li>
      </ul>
      <p>
        These providers may store data outside your country. Each handles it
        under its own terms and privacy policy.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Projects, audits, screenshots and findings stay in your account until
        you ask us to delete them. Downloaded repository code is used only
        inside the temporary machine that runs the audit and is discarded when
        that machine shuts down; only the findings and their short evidence
        quotes are saved. Billing records are kept as long as we need them for
        accounting and tax purposes.
      </p>

      <h2>Your choices and rights</h2>
      <p>
        You can ask us to send you a copy of your data, correct it, or delete
        your account and everything in it. Email{" "}
        <a href={contactHref}>{site.contactEmail}</a> from the address on your
        account and we’ll reply within 30 days. Depending on where you live, you
        may also have the right to complain to your local data protection
        authority.
      </p>

      <h2>Children</h2>
      <p>SiteForge is not intended for anyone under 16.</p>

      <h2>Changes</h2>
      <p>
        If this policy changes, we’ll update the date at the top of this page.
        For significant changes we’ll also tell signed-in users. See also the{" "}
        <Link href="/terms">Terms of Service</Link> and{" "}
        <Link href="/security">how SiteForge handles your site and code</Link>.
      </p>
    </TextPage>
  );
}
