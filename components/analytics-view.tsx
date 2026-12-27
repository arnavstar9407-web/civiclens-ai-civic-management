"use client";
import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { categories, statuses, type Complaint } from "@/lib/domain";
import { categoryColors } from "./icons";
import { PageHeading } from "./workspace-views";
import Link from "next/link";
const statusColors = ["#e6a23c", "#356be4", "#2b9b72"];
export function AnalyticsView({ complaints }: { complaints: Complaint[] }) {
  const [period,setPeriod] = useState("All time");
  const [asOf] = useState(() => new Date());
  const data = useMemo(() => period === "Last 30 days" ? complaints.filter(c => asOf.getTime() - new Date(c.createdAt).getTime() <= 30 * 86400000) : complaints, [complaints,period,asOf]);
  const byCategory = categories.map(c => ({ name: c, value: data.filter(x => x.category === c).length, color: categoryColors[c] }));
  const byStatus = statuses.map((s,i) => ({ name: s, value: data.filter(c => c.status === s).length, color: statusColors[i] }));
  const months = Array.from({length: 6}, (_,i) => {
    const date = new Date(asOf.getTime()); date.setUTCDate(1); date.setUTCMonth(date.getUTCMonth() - 5 + i);
    const key = date.toISOString().slice(0,7);
    return { name: date.toLocaleString("en", {month:"short", timeZone:"UTC"}), value: data.filter(c => c.createdAt.startsWith(key)).length };
  });
  const resolved = data.filter(c => c.status === "Resolved").length;
  const areas = new Map<string, { name: string; count: number }>();
  for (const c of data) {
    const key = `${Math.round(c.latitude * 100)}:${Math.round(c.longitude * 100)}`;
    const area = areas.get(key) ?? { name: c.location, count: 0 };
    area.count++;
    areas.set(key, area);
  }
  const hotspots = [...areas.values()].sort((a,b) => b.count - a.count).slice(0,5);
  return <><PageHeading title="Civic analytics" subtitle="Insights calculated from the current demo workspace."><select aria-label="Analytics period" value={period} onChange={e => setPeriod(e.target.value)}><option>All time</option><option>Last 30 days</option></select></PageHeading>
    <div className="metric-grid">{[["Total reports",data.length],["Resolved",resolved],["Resolution rate",data.length ? Math.round(resolved/data.length*100)+"%" : "0%"],["High priority",data.filter(c => c.severity === "High").length]].map(([label,value]) => <div className="metric-card" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
    <div className="chart-grid"><section className="panel padded"><h2>Reports by category</h2><div className="chart-area"><ResponsiveContainer width="100%" height="100%"><BarChart data={byCategory} layout="vertical" margin={{left: 8,right:20}}><CartesianGrid strokeDasharray="3 3" horizontal={false}/><XAxis type="number" allowDecimals={false}/><YAxis type="category" dataKey="name" width={135} tick={{fontSize:11}}/><Tooltip/><Bar dataKey="value" name="Reports" radius={[0,5,5,0]}>{byCategory.map(c => <Cell key={c.name} fill={c.color}/>)}</Bar></BarChart></ResponsiveContainer></div></section>
      <section className="panel padded"><h2>Reports by status</h2><div className="chart-area"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={byStatus} dataKey="value" nameKey="name" innerRadius="52%" outerRadius="82%" paddingAngle={2}>{byStatus.map(c => <Cell key={c.name} fill={c.color}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer></div>
        <div className="chart-legend">{byStatus.map(c => <span key={c.name}><i style={{background:c.color}}/>{c.name} · {c.value}</span>)}</div></section>
      <section className="panel padded chart-wide"><h2>Monthly reporting trend</h2><div className="chart-area"><ResponsiveContainer width="100%" height="100%"><BarChart data={months}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="name"/><YAxis allowDecimals={false}/><Tooltip/><Bar dataKey="value" name="Reports" fill="#3169df" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div></section></div>
    <section className="panel padded"><h2>High-priority distribution</h2><div className="detail-facts">{categories.map(c => <div key={c}><small>{c}</small><strong>{data.filter(x => x.category === c && x.severity === "High").length}</strong></div>)}</div></section>
    <section className="panel padded"><h2>Geographical hotspots</h2><p>Reports grouped into nearby coordinate areas.</p>
      <div className="detail-facts">{hotspots.map(a => <div key={a.name}><small>{a.name}</small><strong>{a.count} report(s)</strong></div>)}</div>
      <Link href="/workspace/map" className="text-link">Explore issue map</Link></section>
  </>;
}
