"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, ImagePlus, MapPin, Sparkles, Upload } from "lucide-react";
import { categories, severities, reportSchema, type ReportInput, type WorkspaceData } from "@/lib/domain";
import { rulesAnalysis, type Analysis } from "@/lib/analysis";
import { PageHeading } from "./workspace-views";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
const LocationPicker = dynamic(() => import("./map-picker"), { ssr: false, loading: () => <div className="map-loading">Loading location map…</div> });

async function preparePhoto(file: File): Promise<string> {
  if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) throw new Error("Choose an image under 5 MB.");
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(1, 1000 / Math.max(image.width, image.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.width * scale); canvas.height = Math.round(image.height * scale);
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Image preview is unavailable.");
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.72);
  } finally { URL.revokeObjectURL(url); }
}
export function ReportForm({ data, onSubmit }: { data: WorkspaceData; onSubmit: (input: ReportInput, photo?: string) => string }) {
  const router = useRouter();
  const [form, setForm] = useState<ReportInput>({ title: "", description: "", category: "Other", severity: "Medium", location: "Central Bengaluru", latitude: 12.9756, longitude: 77.6069, contact: "" });
  const [photo, setPhoto] = useState<string>();
  const [error, setError] = useState("");
  const [analysis, setAnalysis] = useState<Analysis>();
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState("");
  function change<K extends keyof ReportInput>(key: K, value: ReportInput[K]) { setForm(f => ({ ...f, [key]: value })); }
  async function analyze() {
    if (form.title.trim().length < 5 || form.description.trim().length < 15) { setError("Add a title and a description before requesting suggestions."); return; }
    setError(""); setBusy(true);
    const input = { title: form.title, description: form.description, existing: data.complaints.map(({id,title}) => ({id,title})), image: photo };
    try {
      const response = await fetch("/api/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input) });
      if (!response.ok) throw new Error("Analysis unavailable");
      setAnalysis(await response.json() as Analysis);
    } catch { setAnalysis(rulesAnalysis(input)); }
    finally { setBusy(false); }
  }
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = reportSchema.safeParse(form);
    if (!parsed.success) { setError(parsed.error.issues.map(i => `${i.path.join(".")}: ${i.message}`).join(" · ")); return; }
    try { setSubmitted(onSubmit(parsed.data, photo)); setError(""); } catch { setError("Report could not be saved. Check browser storage and try again."); }
  }
  if (submitted) return <section className="success-screen panel"><span className="metric-icon green"><CheckCircle2 size={30}/></span><h1>Report submitted</h1><p>Your reference is <strong>{submitted}</strong>. You can follow its progress in My reports.</p><div className="hero-actions"><Link className="button primary" href={`/workspace/issue/${submitted}`}>View report</Link><button className="button secondary" onClick={() => router.push("/workspace/reports")}>My reports</button></div></section>;
  return <><PageHeading title="Report an issue" subtitle="Share the details and location of a civic issue."/>
    <form onSubmit={submit} className="report-form">
      <Card className="padded stack-form"><h2>Issue details</h2>
        <label>Issue title<input value={form.title} maxLength={120} onChange={e => change("title",e.target.value)} placeholder="e.g. Pothole near the bus stop"/></label>
        <label>Description<textarea value={form.description} maxLength={2000} onChange={e => change("description",e.target.value)} rows={4} placeholder="Describe what you noticed and any impact."/></label>
        <div className="form-row"><label>Category<select aria-label="Category" value={form.category} onChange={e => change("category", e.target.value as ReportInput["category"])}>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
          <label>Severity<select aria-label="Severity" value={form.severity} onChange={e => change("severity", e.target.value as ReportInput["severity"])}>{severities.map(s => <option key={s}>{s}</option>)}</select></label></div>
        <div className="analysis-box"><button type="button" className="text-link" onClick={analyze} disabled={busy}><Sparkles size={17}/> {busy ? "Analyzing…" : "Get issue suggestions"}</button>
          {analysis && <div className="analysis-result" role="status"><strong>{analysis.method === "provider" ? "AI provider suggestions" : "Local rule suggestions"}</strong>
            <p>{analysis.summary}</p><p>{analysis.category} · {analysis.severity} · {analysis.department}</p>
            <small>{analysis.imageAnalyzed ? "Photo included in provider request." : "Photo was not analyzed."} {analysis.duplicates.length} potential duplicate(s).</small>
            {analysis.duplicates.map(d => <Link key={d.id} href={`/workspace/issue/${d.id}`}>{d.id} · {d.title}</Link>)}
            <button type="button" className="button secondary small" onClick={() => setForm(f => ({ ...f, category: analysis.category, severity: analysis.severity }))}>Apply suggestions</button></div>}</div>
        <label>Photograph <span className="optional">Optional</span><span className="upload-box"><Upload size={20}/> Choose an image · up to 5 MB
          <input type="file" accept="image/*" onChange={async e => { const file = e.target.files?.[0]; if (!file) return; try { setPhoto(await preparePhoto(file)); setError(""); } catch (err) { setError(err instanceof Error ? err.message : "Image could not be read."); } }}/></span></label>
        {photo && <div className="photo-preview"><img src={photo} alt="Selected issue photograph"/><button type="button" className="text-link" onClick={() => setPhoto(undefined)}><ImagePlus size={16}/> Remove photo</button></div>}
      </Card>
      <Card className="padded stack-form"><h2><MapPin size={20}/> Location</h2>
        <label>Location name<input value={form.location} onChange={e => change("location",e.target.value)} placeholder="Street or landmark"/></label>
        <p className="field-hint">Select a point on the map to set the report coordinates.</p>
        <LocationPicker latitude={form.latitude} longitude={form.longitude} onPick={(latitude,longitude) => setForm(f => ({ ...f, latitude, longitude }))}/>
        <div className="form-row"><label>Latitude<input type="number" step="any" value={form.latitude} onChange={e => change("latitude",Number(e.target.value))}/></label>
          <label>Longitude<input type="number" step="any" value={form.longitude} onChange={e => change("longitude",Number(e.target.value))}/></label></div>
        <label>Contact details <span className="optional">Optional</span><input value={form.contact} maxLength={160} onChange={e => change("contact",e.target.value)} placeholder="Email or phone"/></label>
      </Card>
      <div className="form-actions">{error && <div role="alert" className="error-box">{error}</div>}<Button type="submit">Submit report</Button></div>
    </form></>;
}
