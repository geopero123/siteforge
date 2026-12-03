// The public /demo report: the fictional Northwind storefront audit from the
// preview fixtures, shaped like the /api/audits/[id] response.
import type { Snapshot, StoredIssue } from "@/components/audit-types";
import { agentRuns, audits, ids, issues, screenshots } from "./fixtures";

// Fixture times are fixed when this module loads; keep them relative to now.
const loadedAt = Date.now();

export function demoSnapshot(): Snapshot {
  const shift = Date.now() - loadedAt;
  const at = (iso: string) => new Date(Date.parse(iso) + shift).toISOString();
  const audit = audits.find((a) => a.id === ids.storeAudit)!;
  return {
    workerError: null,
    audit: {
      id: audit.id,
      project_id: audit.project_id,
      url: audit.url,
      repository: audit.repository,
      mode: audit.mode,
      mission: audit.mission,
      status: audit.status,
      error: audit.error,
      created_at: at(audit.created_at),
      report: audit.report as Snapshot["audit"]["report"],
    },
    issues: issues
      .filter((i) => i.audit_id === ids.storeAudit)
      .map((i) => ({
        id: i.id,
        data: i.data,
        status: i.status as StoredIssue["status"],
      })),
    events: agentRuns
      .filter((e) => e.audit_id === ids.storeAudit)
      .map((e) => ({
        id: e.id,
        agent: e.agent,
        message: e.message,
        status: e.status,
        created_at: at(e.created_at),
      })),
    screenshots: screenshots
      .filter((s) => s.audit_id === ids.storeAudit)
      .map((s) => ({
        id: s.id,
        path: s.path,
        url: s.url,
        // Static captures of the fictional storefront, in public/demo.
        signedUrl: "/demo/" + s.path.split("/").pop()!.replace(".png", ".jpg"),
        created_at: at(s.created_at),
        viewport: {
          name: String(s.viewport.name),
          width: Number(s.viewport.width),
          height: Number(s.viewport.height),
        },
      })),
    steps: [],
  };
}
