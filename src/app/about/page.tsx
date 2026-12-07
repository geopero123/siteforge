import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/marketing-chrome";
import { contactHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Who builds SiteForge, why it exists, and how to get in touch.",
};

export default function About() {
  return (
    <TextPage
      eyebrow="About"
      title="Built by a developer who got tired of guessing"
      lead="SiteForge is an independent product, designed and built end to end by one full-stack developer in Tbilisi, Georgia."
    >
      <h2>Why SiteForge exists</h2>
      <p>
        Most website checkers give you a score and a list of generic advice.
        Finding out <em>where</em> a problem is, whether it’s real, and what to
        change still takes hours. SiteForge was built to close that gap: test
        the site in a real browser, read the code behind it, and hand back every
        problem with its evidence, its exact location and a fix you can check.
      </p>
      <p>
        One rule runs through the whole product: no evidence, no finding. If the
        AI can’t quote the page or the line of code it is talking about, the
        claim is dropped.
      </p>

      <h2>Who builds it</h2>
      <p>
        I’m Giorgi, a full-stack web developer working with Laravel, PHP,
        JavaScript, React and TypeScript. I designed and built SiteForge myself:
        the interface, the audit engine, the browser automation, the repository
        scanner, billing and hosting. You can see my other work at{" "}
        <a href={site.builderUrl}>madebygio.dev</a> and my code on{" "}
        <a href={site.githubUrl}>GitHub</a>.
      </p>

      <h2 id="contact">Contact</h2>
      <p>
        Questions, feedback, a bug, or need help with a report? Email{" "}
        <a href={contactHref}>{site.contactEmail}</a>. I read every message.
      </p>
      <p>
        Want to see a report first? Open the{" "}
        <Link href="/demo">sample report</Link>, no sign-in needed.
      </p>
    </TextPage>
  );
}
