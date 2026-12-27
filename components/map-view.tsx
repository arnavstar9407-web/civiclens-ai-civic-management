"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import { categories, statuses, type Complaint } from "@/lib/domain";
import { PageHeading } from "./workspace-views";
const MapCanvas = dynamic(() => import("./map-canvas"), { ssr: false, loading: () => <div className="map-loading">Loading city map…</div> });
export function MapView({ complaints }: { complaints: Complaint[] }) {
  const [search,setSearch] = useState("");
  const [category,setCategory] = useState("All categories");
  const [status,setStatus] = useState("All statuses");
  const [selected,setSelected] = useState<string>();
  const filtered = complaints.filter(c => (category === "All categories" || c.category === category) && (status === "All statuses" || c.status === status) && `${c.title} ${c.location}`.toLowerCase().includes(search.toLowerCase()));
  return <><PageHeading title="Issue map" subtitle="Explore the location and status of reported issues."/>
    <section className="panel"><div className="filters"><input aria-label="Search map reports" placeholder="Search issues or locations" value={search} onChange={e => setSearch(e.target.value)}/>
      <select aria-label="Map category" value={category} onChange={e => setCategory(e.target.value)}>{["All categories",...categories].map(c => <option key={c}>{c}</option>)}</select>
      <select aria-label="Map status" value={status} onChange={e => setStatus(e.target.value)}>{["All statuses",...statuses].map(c => <option key={c}>{c}</option>)}</select></div>
      <MapCanvas complaints={filtered} selected={selected} onSelect={setSelected}/>
      <div className="map-results"><strong>{filtered.length} reports</strong>{filtered.map(c => <button key={c.id} onClick={() => setSelected(c.id)} className={selected === c.id ? "selected" : ""}>{c.title}</button>)}</div>
    </section></>;
}
