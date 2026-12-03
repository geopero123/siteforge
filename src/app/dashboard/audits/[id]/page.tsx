import type { Metadata } from "next";
import { AuditView } from "@/components/audit-view";
export const metadata: Metadata = { title: "Audit report" };

export default async function Audit({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <AuditView id={id} />;
}
