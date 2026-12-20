import { it, expect, vi, beforeEach, afterEach } from "vitest";
const send = vi.hoisted(() => vi.fn());
vi.mock("@/lib/supabase/server", () => ({ requireUser: vi.fn() }));
vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));
import { requireUser } from "@/lib/supabase/server";
import { POST } from "../src/app/api/audits/[id]/email/route";
import { buildReportEmail, reportEmailEnabled } from "../src/lib/email/report";

const finding = (over: Record<string, unknown> = {}) => ({
  title: "Images have no alt text",
  category: "accessibility",
  severity: "medium",
  confidence: 1,
  url: "https://example.com/",
  viewport: null,
  description: "d",
  evidence: [{ type: "axe", detail: "x" }],
  reproductionSteps: [],
  suggestedFix: "Add alt text.",
  sourceFiles: [],
  ...over,
});
const audit = {
  id: "a1",
  url: "https://example.com/",
  repository: null,
  status: "completed",
  created_at: "2026-12-20T10:00:00Z",
  report: {
    summary: "Two problems found.",
    score: { categories: { accessibility: 93, security: 100 } },
  },
};
function request(origin = "https://siteforge.example") {
  return new Request("https://siteforge.example/api/audits/a1/email", {
    method: "POST",
    headers: { origin },
  });
}
const params = { params: Promise.resolve({ id: "a1" }) };
function signedIn(
  auditRow: unknown,
  issues: unknown[],
  email = "owner@example.com",
) {
  const from = vi.fn((table: string) => {
    const chain = {
      select: vi.fn(() => chain),
      eq: vi.fn(() =>
        table === "issues"
          ? Promise.resolve({ data: issues, error: null })
          : chain,
      ),
      single: vi.fn(async () => ({
        data: auditRow,
        error: auditRow ? null : {},
      })),
    };
    return chain;
  });
  vi.mocked(requireUser).mockResolvedValue({
    db: { from },
    user: { id: "owner", email },
  } as never);
}
beforeEach(() => {
  vi.resetAllMocks();
  vi.stubEnv("RESEND_API_KEY", "re_test");
  vi.stubEnv("REPORT_EMAIL_FROM", "SiteForge <reports@example.com>");
});
afterEach(() => vi.unstubAllEnvs());

it("is off unless both the key and the sender are set", () => {
  expect(reportEmailEnabled()).toBe(true);
  vi.stubEnv("REPORT_EMAIL_FROM", "");
  expect(reportEmailEnabled()).toBe(false);
});
it("scores open findings only and lists the worst first", () => {
  const mail = buildReportEmail({
    audit,
    issues: [
      { data: finding() as never, status: "open" },
      {
        data: finding({ title: "Old one", severity: "critical" }) as never,
        status: "resolved",
      },
      {
        data: finding({
          title: "No CSP",
          category: "security",
          severity: "high",
        }) as never,
        status: "open",
      },
    ],
  });
  // accessibility 100-7=93, security 100-15=85 -> 89
  expect(mail.score).toBe(89);
  expect(mail.subject).toBe("SiteForge report: example.com scored 89/100");
  expect(mail.text).toContain("1 high, 1 medium");
  expect(mail.text.indexOf("No CSP")).toBeLessThan(
    mail.text.indexOf("Images have no alt text"),
  );
  expect(mail.text).not.toContain("Old one");
  expect(mail.html).toContain("/dashboard/audits/a1");
});
it("escapes text taken from audited sites", () => {
  const mail = buildReportEmail({
    audit: {
      ...audit,
      report: { ...audit.report, summary: "<script>alert(1)</script>" },
    },
    issues: [
      {
        data: finding({
          title: '<img src=x onerror="x">',
          suggestedFix: "a & b",
        }) as never,
        status: "open",
      },
    ],
  });
  expect(mail.html).not.toContain("<script>");
  expect(mail.html).not.toContain("<img");
  expect(mail.html).toContain("&lt;img src=x onerror=&quot;x&quot;&gt;");
  expect(mail.html).toContain("a &amp; b");
});
it("rejects another origin before anything else", async () => {
  expect((await POST(request("https://evil.example"), params)).status).toBe(
    403,
  );
  expect(requireUser).not.toHaveBeenCalled();
});
it("requires sign-in", async () => {
  vi.mocked(requireUser).mockRejectedValue(new Error("UNAUTHORIZED"));
  expect((await POST(request(), params)).status).toBe(401);
});
it("answers 503 and sends nothing while unconfigured", async () => {
  vi.stubEnv("RESEND_API_KEY", "");
  signedIn(audit, []);
  expect((await POST(request(), params)).status).toBe(503);
  expect(send).not.toHaveBeenCalled();
});
it("returns 404 for an audit the user cannot read", async () => {
  signedIn(null, []);
  expect((await POST(request(), params)).status).toBe(404);
  expect(send).not.toHaveBeenCalled();
});
it("refuses an audit without a report", async () => {
  signedIn({ ...audit, report: null }, []);
  expect((await POST(request(), params)).status).toBe(400);
  expect(send).not.toHaveBeenCalled();
});
it("sends only to the signed-in user's own address, with an idempotency key", async () => {
  signedIn(audit, [{ data: finding(), status: "open" }]);
  send.mockResolvedValue({ data: { id: "e1" }, error: null });
  const response = await POST(request(), params);
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ sentTo: "owner@example.com" });
  expect(send).toHaveBeenCalledTimes(1);
  const [message, options] = send.mock.calls[0];
  expect(message.to).toBe("owner@example.com");
  expect(message.from).toBe("SiteForge <reports@example.com>");
  expect(options.idempotencyKey).toMatch(
    /^siteforge-report\/a1\/owner@example\.com\/\d{4}-\d\d-\d\d$/,
  );
});
it("reports a provider failure without leaking its details", async () => {
  signedIn(audit, []);
  send.mockResolvedValue({
    data: null,
    error: { message: "domain not verified: secret detail" },
  });
  const response = await POST(request(), params);
  expect(response.status).toBe(500);
  expect((await response.json()).error).toBe(
    "The email could not be sent. Try again later.",
  );
});
