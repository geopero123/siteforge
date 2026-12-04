import { useSyncExternalStore } from "react";
import { Check, LoaderCircle, AlertTriangle, X } from "lucide-react";
import type { Snapshot } from "./audit-types";

const noSubscribe = () => () => {};

export function Activity({ events }: { events: Snapshot["events"] }) {
  // Times are shown in the reader's own time zone, which the server can't
  // know, so they are left out of the server render (the /demo page) and
  // filled in once the page is running in the browser.
  const inBrowser = useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );
  return (
    <div className="activity">
      {events.map((e) => (
        <div className="activity-entry" key={e.id}>
          <span className={"activity-icon " + e.status}>
            {e.status === "complete" ? (
              <Check size={12} />
            ) : e.status === "running" ? (
              <LoaderCircle size={12} className="spinner" />
            ) : e.status === "failed" ? (
              <X size={12} />
            ) : (
              <AlertTriangle size={12} />
            )}
          </span>
          <div>
            <header>
              <strong>{e.agent}</strong>
              <time dateTime={e.created_at}>
                {inBrowser ? new Date(e.created_at).toLocaleTimeString() : ""}
              </time>
            </header>
            <p>{e.message}</p>
          </div>
        </div>
      ))}
      {!events.length && <p>No worker events yet.</p>}
    </div>
  );
}
