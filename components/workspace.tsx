"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Activity, ArrowLeft, BarChart3, Bell, ClipboardList, FilePlus2, LayoutDashboard, Map, Menu, Settings2, X, ChevronDown, ChevronRight, RotateCcw } from "lucide-react";
import { Brand } from "./brand";
import { loadWorkspace, saveWorkspace, addComplaint, updateComplaint } from "@/lib/repository";
import { createSeed } from "@/lib/seed";
import type { Department, ReportInput, Severity, Status, WorkspaceData } from "@/lib/domain";
import { Overview, ReportsList, IssueDetail, Notifications } from "./workspace-views";
import { ReportForm } from "./report-form";
import { MapView } from "./map-view";
import { AnalyticsView } from "./analytics-view";
import { DatabasePreview } from "./database-preview";

const navigation = [
  { path: "", label: "Overview", icon: LayoutDashboard },
  { path: "report", label: "Report an issue", icon: FilePlus2 },
  { path: "reports", label: "My reports", icon: ClipboardList },
  { path: "map", label: "Issue map", icon: Map },
  { path: "analytics", label: "Analytics", icon: BarChart3 }
];
export function Workspace({ path }: { path: string[] }) {
  const [data, setData] = useState<WorkspaceData | null>(null);
  const [error, setError] = useState("");
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try { setData(loadWorkspace()); } catch { setError("Browser storage is unavailable. Enable storage to use the demo."); }
    });
    return () => { active = false; };
  }, []);
  function commit(next: WorkspaceData) {
    try { saveWorkspace(next); setData(next); setError(""); }
    catch { setError("Changes could not be saved. Browser storage may be full."); throw new Error("Storage unavailable"); }
  }
  function submit(input: ReportInput, photo?: string) {
    if (!data) throw new Error("Workspace not ready");
    const [next, complaint] = addComplaint(data, input, photo);
    commit(next); return complaint.id;
  }
  function update(id: string, status: Status, department: Department, severity: Severity) {
    if (data) commit(updateComplaint(data, id, status, department, severity));
  }
  const view = path[0] || "";
  const title = view === "issue" ? "Report details" : view === "manage" ? "Management" : view === "notifications" ? "Notifications" : navigation.find(n => n.path === view)?.label || "Overview";
  const unread = data?.notices.filter(n => !n.read).length ?? 0;
  const issue = data?.complaints.find(c => c.id === path[1]);
  return <div className="workspace-shell">
    {menu && <button className="sidebar-scrim" aria-label="Close navigation" onClick={() => setMenu(false)}/>}
    <aside className={`sidebar ${menu ? "sidebar-open" : ""}`}>
      <div className="sidebar-brand"><Brand/><button className="icon-button mobile-close" aria-label="Close navigation" onClick={() => setMenu(false)}><X size={20}/></button></div>
      <div className="sidebar-label">WORKSPACE</div>
      <nav aria-label="Workspace navigation" className="side-nav">
        {navigation.map(({path: p, label, icon: Icon}) => <Link key={p} href={p ? `/workspace/${p}` : "/workspace"} className={view === p ? "active" : ""} onClick={() => setMenu(false)}><Icon size={19}/>{label}</Link>)}
        <div className="sidebar-label second-label">CITY OPERATIONS</div>
        <Link href="/workspace/manage" className={view === "manage" ? "active" : ""} onClick={() => setMenu(false)}><Settings2 size={19}/>Management</Link>
        <Link href="/workspace/notifications" className={view === "notifications" ? "active" : ""} onClick={() => setMenu(false)}><Bell size={19}/>Notifications{unread > 0 && <span className="nav-count">{unread}</span>}</Link>
        <Link href="/workspace/database" className={view === "database" ? "active" : ""} onClick={() => setMenu(false)}><Settings2 size={19}/>Database preview</Link>
      </nav>
      <div className="sidebar-bottom"><div className="demo-profile"><span className="avatar">DC</span><div><strong>Demo citizen</strong><small>Demo workspace</small></div><ChevronDown size={16}/></div>
        <Link href="/" className="back-home"><ArrowLeft size={15}/> Back to website</Link></div>
    </aside>
    <div className="workspace-main">
      <header className="workspace-header"><button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMenu(true)}><Menu size={22}/></button>
        <div className="breadcrumbs"><span>Workspace</span><ChevronRight size={15}/><strong>{title}</strong></div>
        <div className="header-tools"><span className="demo-pill"><span className="live-dot"/> Demo mode</span><Link className="icon-button" href="/workspace/notifications" aria-label="Notifications"><Bell size={20}/>{unread > 0 && <i className="notification-dot"/>}</Link></div>
      </header>
      <main className="workspace-content">
        {error && <div className="error-box" role="alert">{error}</div>}
        {!data ? <div className="loading-state"><Activity size={20}/> Loading workspace…</div> : <>
          {view === "" && <Overview data={data}/>}
          {view === "report" && <ReportForm data={data} onSubmit={submit}/>}
          {view === "reports" && <ReportsList complaints={data.complaints.filter(c => c.reporter === "Demo citizen")} title="My reports" subtitle="Track the issues you have reported."/>}
          {view === "manage" && <ReportsList complaints={data.complaints} title="Complaint management" subtitle="Review and update reports across the demo workspace." manage/>}
          {view === "issue" && (issue ? <IssueDetail key={issue.id} complaint={issue} onUpdate={update}/> : <div className="empty-state">Report not found. <Link href="/workspace">Return to overview</Link></div>)}
          {view === "map" && <MapView complaints={data.complaints}/>}
          {view === "analytics" && <AnalyticsView complaints={data.complaints}/>}
          {view === "notifications" && <Notifications notices={data.notices} onRead={() => commit({ ...data, notices: data.notices.map(n => ({ ...n, read: true })) })}/>}
          {view === "database" && <DatabasePreview/>}
          {!["", "report", "reports", "manage", "issue", "map", "analytics", "notifications", "database"].includes(view) && <div className="empty-state">Page not found. <Link href="/workspace">Return to overview</Link></div>}
          <div className="workspace-foot"><span>Fictional data · Stored in this browser</span><button onClick={() => { if (window.confirm("Reset all demo reports and changes in this browser?")) commit(createSeed()); }}><RotateCcw size={14}/> Reset demo</button></div>
        </>}
      </main>
    </div>
  </div>;
}
