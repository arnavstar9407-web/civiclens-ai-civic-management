"use client";
import { useState } from "react";
import { Database } from "lucide-react";
import { PageHeading, StatusBadge } from "./workspace-views";
import type { Status } from "@/lib/domain";
type Row = { id: string; title: string; category: string; status: Status; location: string };
export function DatabasePreview() {
  const [rows,setRows] = useState<Row[] | null>(null);
  const [message,setMessage] = useState("");
  const [busy,setBusy] = useState(false);
  async function load() {
    setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/database-preview");
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Database preview unavailable.");
      setRows(body.reports);
    } catch (error) { setMessage(error instanceof Error ? error.message : "Database preview unavailable."); }
    finally { setBusy(false); }
  }
  return <><PageHeading title="Database preview" subtitle="Read the optional Supabase sample dataset."/>
    <section className="panel padded"><span className="feature-icon"><Database size={22}/></span><h2>Supabase reports</h2><p>Connect a sample project using the environment settings described in the README.</p>
      <button className="button primary" onClick={load} disabled={busy}>{busy ? "Loading…" : "Load database preview"}</button>
      {message && <div className="error-box" role="alert">{message}</div>}
      {rows && <div className="activity-list">{rows.length ? rows.map(r => <div key={r.id} className="activity-item"><span><strong>{r.title}</strong><small>{r.category} · {r.location}</small></span><StatusBadge status={r.status}/></div>) : <div className="empty-state">No reports returned.</div>}</div>}
    </section></>;
}
