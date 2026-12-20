import { NextResponse } from "next/server";
import { apiError, assertSameOrigin, RequestError } from "@/lib/api";
import { reportEmailEnabled, sendReportEmail } from "@/lib/email/report";
import { requireUser } from "@/lib/supabase/server";

// Emails a finished report to the signed-in user's own address. There is no
// recipient field, so this cannot be used to send mail to anyone else.
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    assertSameOrigin(request);
    const { db, user } = await requireUser();
    if (!reportEmailEnabled())
      return NextResponse.json(
        { error: "Report email is not set up yet." },
        { status: 503 },
      );
    if (!user.email)
      throw new RequestError("Your account has no email address.");
    const { id } = await params;
    // Row-level security limits this to the caller's own audits.
    const { data: audit, error } = await db
      .from("audits")
      .select("id,url,repository,status,created_at,report")
      .eq("id", id)
      .single();
    if (error || !audit)
      return NextResponse.json({ error: "Audit not found" }, { status: 404 });
    if (!audit.report)
      throw new RequestError("This audit has no report to send yet.");
    const issues = await db
      .from("issues")
      .select("data,status")
      .eq("audit_id", id);
    if (issues.error) throw new Error(issues.error.message);
    await sendReportEmail(user.email, { audit, issues: issues.data ?? [] });
    return NextResponse.json(
      { sentTo: user.email },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (e) {
    return apiError(e);
  }
}
