import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/marketing-chrome";
import { contactHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The rules for using SiteForge: what you may audit, how credits work, and the limits of what an automated audit can promise.",
};

export default function Terms() {
  return (
    <TextPage
      eyebrow="Legal"
      title="Terms of Service"
      lead="By creating an account or running an audit, you agree to these terms. They’re written to be read, so please do."
      updated={site.policiesUpdated}
    >
      <h2>The service</h2>
      <p>
        SiteForge (“we”) is run by {site.operator}. It tests websites in a real
        browser and scans public GitHub repositories, then reports what it finds
        with evidence and suggested fixes.
      </p>

      <h2>Your account</h2>
      <p>
        You need an account to run audits. Keep access to your email or GitHub
        account secure, because anyone who can sign in as you can use your
        credits and see your reports. You must be at least 16 to use SiteForge.
      </p>

      <h2>Only audit what you’re allowed to</h2>
      <p>
        Only submit websites and repositories that you own or have permission to
        test. An audit loads pages, follows links and, in Mission mode, clicks
        and types like a visitor. Form submission only happens when you
        explicitly allow it. You are responsible for that permission.
      </p>
      <p>You agree not to:</p>
      <ul>
        <li>
          use SiteForge to attack, overload or probe systems you aren’t
          authorized to test;
        </li>
        <li>
          try to reach private networks or internal services through an audit;
        </li>
        <li>
          get around account limits, credit checks or other protections, or
          create accounts to do so;
        </li>
        <li>
          use SiteForge for anything illegal, or to collect other people’s
          personal data.
        </li>
      </ul>
      <p>
        Each account can have up to three audits queued or running and start up
        to ten audits an hour. We may suspend accounts that break these rules.
      </p>

      <h2>Credits and payments</h2>
      <p>
        One audit uses one test credit. A single test is $2 and Forge Monthly is
        $7.99 a month for 20 credits. Prices are in USD. Monthly credits expire
        at the end of their billing period and don’t roll over; single-test
        credits don’t expire. Failed audits return their credit; partial reports
        count as a test. You can cancel Forge Monthly at any time in the billing
        portal, and paid credits stay usable until they expire. See the{" "}
        <Link href="/refunds">Refund Policy</Link> for the details.
      </p>

      <h2>What an audit can and can’t tell you</h2>
      <p>
        An audit covers the pages, screen sizes and files it actually checked,
        which are listed in each report. It is not a guarantee that your site or
        code is secure, accessible or bug-free. AI findings are hypotheses
        backed by quoted evidence, and suggested patches should be reviewed and
        tested before you apply them. SiteForge never changes your website or
        repository.
      </p>

      <h2>Your content</h2>
      <p>
        You keep all rights to your websites, code and reports. You give us
        permission to process them only to run your audits and provide the
        service, as described in the <Link href="/privacy">Privacy Policy</Link>
        .
      </p>

      <h2>No warranty</h2>
      <p>
        SiteForge is provided “as is” and “as available”. We work to keep it
        accurate and online, but we don’t promise that it will always be
        available, error-free or catch every problem.
      </p>

      <h2>Limit of liability</h2>
      <p>
        To the extent the law allows, we are not liable for indirect or
        consequential losses, such as lost profits or data, and our total
        liability for any claim is limited to the amount you paid SiteForge in
        the 12 months before the claim. Nothing in these terms limits rights you
        have under consumer law that can’t be waived.
      </p>

      <h2>Ending your use</h2>
      <p>
        You can stop using SiteForge at any time and ask us to delete your
        account. We may suspend or close accounts that break these terms.
      </p>

      <h2>Changes and governing law</h2>
      <p>
        We may update these terms; the date above shows the latest version, and
        continuing to use SiteForge means you accept it. These terms are
        governed by the laws of Georgia.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms:{" "}
        <a href={contactHref}>{site.contactEmail}</a>.
      </p>
    </TextPage>
  );
}
