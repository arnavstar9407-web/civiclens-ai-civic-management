"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, ClipboardList, Clock3, FilePlus2, MapPin, TriangleAlert, Wrench, Bell, ChevronLeft } from "lucide-react";
import { categoryIcons, categoryColors } from "./icons";
import { categories, departments, formatDate, severities, statuses, type Complaint, type Department, type Notice, type Severity, type Status, type WorkspaceData } from "@/lib/domain";

export function StatusBadge({ status }: { status: Status }) {
  return <span className={`status-badge status-${status.toLowerCase().replace(" ", "-")}`}><i/>{status}</span>;
}
export function PageHeading({ title, subtitle, children }: { title: string; subtitle: string; children?: React.ReactNode }) {
  return <div className="page-heading"><div><h1>{title}</h1><p>{subtitle}</p></div>{children}</div>;
}
export function ComplaintTable({ complaints }: { complaints: Complaint[] }) {
  return <div className="table-wrap"><table><thead><tr><th>Report</th><th>Category</th><th>Priority</th><th>Status</th><th>Reported</th><th><span className="sr-only">Details</span></th></tr></thead>
    <tbody>{complaints.map(c => { const Icon = categoryIcons[c.category]; return <tr key={c.id}>
      <td><Link href={`/workspace/issue/${c.id}`} className="report-cell"><span className="table-icon" style={{color:categoryColors[c.category]}}><Icon size={18}/></span><span><strong>{c.title}</strong><small>{c.id}</small></span></Link></td>
      <td>{c.category}</td><td><span className={`priority priority-${c.severity.toLowerCase()}`}>{c.severity}</span></td>
      <td><StatusBadge status={c.status}/></td><td className="nowrap">{formatDate(c.createdAt)}</td><td><Link className="table-arrow" href={`/workspace/issue/${c.id}`} aria-label={`View ${c.title}`}><ArrowRight size={17}/></Link></td>
    </tr>; })}</tbody></table>{!complaints.length && <div className="empty-state">No reports match your filters.</div>}</div>;
}
export function Overview({ data }: { data: WorkspaceData }) {
  const mine = data.complaints.filter(c => c.reporter === "Demo citizen");
  const metrics = [
    { label: "My reports", value: mine.length, icon: ClipboardList, color: "blue" },
    { label: "Pending", value: mine.filter(c => c.status === "Pending").length, icon: Clock3, color: "amber" },
    { label: "In progress", value: mine.filter(c => c.status === "In progress").length, icon: Wrench, color: "violet" },
    { label: "Resolved", value: mine.filter(c => c.status === "Resolved").length, icon: CheckCircle2, color: "green" }
  ];
  return <>
    <PageHeading title="Citizen overview" subtitle="Your civic reports and updates at a glance."><Link className="button primary" href="/workspace/report"><FilePlus2 size={18}/> Report an issue</Link></PageHeading>
    <div className="metric-grid">{metrics.map(({label,value,icon:Icon,color}) => <div className="metric-card" key={label}><span className={`metric-icon ${color}`}><Icon size={21}/></span><strong>{value}</strong><span>{label}</span></div>)}</div>
    <div className="overview-panels"><section className="panel"><div className="panel-heading"><div><h2>Recent activity</h2><p>Your latest report updates</p></div></div>
      <div className="activity-list">{mine.slice(0,4).map(c => <Link href={`/workspace/issue/${c.id}`} className="activity-item" key={c.id}><span className="activity-icon"><ActivityIcon status={c.status}/></span><span><strong>{c.title}</strong><small>{c.history[c.history.length - 1].note} · {formatDate(c.history[c.history.length - 1].at)}</small></span><StatusBadge status={c.status}/></Link>)}</div>
    </section><section className="panel quick-panel"><span className="feature-icon"><MapPin size={22}/></span><h2>Explore the city map</h2><p>See where reports are located and filter by issue type or status.</p><Link href="/workspace/map" className="text-link">Open issue map <ArrowRight size={16}/></Link></section></div>
    <section className="panel"><div className="panel-heading"><div><h2>My recent reports</h2><p>Track your submissions</p></div><Link className="text-link" href="/workspace/reports">View all <ArrowRight size={16}/></Link></div><ComplaintTable complaints={mine.slice(0,5)}/></section>
  </>;
}
function ActivityIcon({ status }: { status: Status }) {
  return status === "Resolved" ? <CheckCircle2 size={17}/> : status === "In progress" ? <Wrench size={17}/> : <Clock3 size={17}/>;
}
export function ReportsList({ complaints, title, subtitle, manage = false }: { complaints: Complaint[]; title: string; subtitle: string; manage?: boolean }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [category, setCategory] = useState("All categories");
  const filtered = useMemo(() => complaints.filter(c => (status === "All statuses" || c.status === status) && (category === "All categories" || c.category === category) && `${c.title} ${c.id} ${c.location}`.toLowerCase().includes(search.toLowerCase())), [complaints,search,status,category]);
  return <><PageHeading title={title} subtitle={subtitle}>{!manage && <Link href="/workspace/report" className="button primary"><FilePlus2 size={18}/> Report an issue</Link>}</PageHeading>
    {manage && <div className="metric-grid management-metrics">{[["Total",complaints.length],["Pending",complaints.filter(c => c.status === "Pending").length],["In progress",complaints.filter(c => c.status === "In progress").length],["Resolved",complaints.filter(c => c.status === "Resolved").length],["High priority",complaints.filter(c => c.severity === "High").length]].map(([label,count]) => <div className="metric-card" key={label}><span>{label}</span><strong>{count}</strong></div>)}</div>}
    <section className="panel"><div className="filters"><input aria-label="Search reports" placeholder="Search title, reference or location" value={search} onChange={e => setSearch(e.target.value)}/>
      <select aria-label="Filter status" value={status} onChange={e => setStatus(e.target.value)}>{["All statuses",...statuses].map(s => <option key={s}>{s}</option>)}</select>
      <select aria-label="Filter category" value={category} onChange={e => setCategory(e.target.value)}>{["All categories",...categories].map(s => <option key={s}>{s}</option>)}</select></div>
      <ComplaintTable complaints={filtered}/></section></>;
}
export function IssueDetail({ complaint: c, onUpdate }: { complaint: Complaint; onUpdate: (id: string, status: Status, department: Department, severity: Severity) => void }) {
  const [status, setStatus] = useState(c.status);
  const [department, setDepartment] = useState(c.department);
  const [severity, setSeverity] = useState(c.severity);
  const [saved, setSaved] = useState(false);
  return <><Link className="back-link" href="/workspace/reports"><ChevronLeft size={16}/> Back to my reports</Link>
    <PageHeading title={c.title} subtitle={`${c.id} · Reported ${formatDate(c.createdAt)}`}><StatusBadge status={c.status}/></PageHeading>
    <div className="detail-grid"><section className="panel padded"><h2>Report details</h2><p className="description">{c.description}</p>
      <div className="detail-facts"><div><small>Category</small><strong>{c.category}</strong></div><div><small>Priority</small><strong>{c.severity}</strong></div><div><small>Location</small><strong>{c.location}</strong></div><div><small>Coordinates</small><strong>{c.latitude}, {c.longitude}</strong></div><div><small>Department</small><strong>{c.department}</strong></div></div>
      {c.photo && <img className="detail-photo" src={c.photo} alt="Photograph attached to report"/>}
      <h2 className="subheading">Status timeline</h2><div className="timeline">{[...c.history].reverse().map((h,i) => <div key={i}><i/><strong>{h.note}</strong><small>{formatDate(h.at)} · {h.status}</small></div>)}</div>
    </section><section className="panel padded"><h2>Management update</h2><p>Demo controls for city operations.</p><form className="stack-form" onSubmit={e => { e.preventDefault(); onUpdate(c.id,status,department,severity); setSaved(true); }}>
      <label>Status<select aria-label="Status" value={status} onChange={e => { setStatus(e.target.value as Status); setSaved(false); }}>{statuses.map(s => <option key={s}>{s}</option>)}</select></label>
      <label>Department<select aria-label="Department" value={department} onChange={e => { setDepartment(e.target.value as Department); setSaved(false); }}>{departments.map(s => <option key={s}>{s}</option>)}</select></label>
      <label>Priority<select aria-label="Priority" value={severity} onChange={e => { setSeverity(e.target.value as Severity); setSaved(false); }}>{severities.map(s => <option key={s}>{s}</option>)}</select></label>
      <button className="button primary" type="submit">Save update</button>{saved && <span role="status" className="success-text">Update saved.</span>}</form>
    </section></div></>;
}
export function Notifications({ notices, onRead }: { notices: Notice[]; onRead: () => void }) {
  return <><PageHeading title="Notifications" subtitle="Updates from your demo workspace."><button className="button secondary" onClick={onRead}>Mark all as read</button></PageHeading>
    <section className="panel padded">{notices.length ? notices.map(n => <Link className="activity-item" key={n.id} href={`/workspace/issue/${n.complaintId}`}><span className="activity-icon"><Bell size={17}/></span><span><strong>{n.message}</strong><small>{n.complaintId} · {formatDate(n.at)}</small></span>{!n.read && <span className="live-dot"/>}</Link>) : <div className="empty-state"><TriangleAlert size={18}/> No notifications yet.</div>}</section></>;
}
