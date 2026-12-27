"use client";
import { useEffect } from "react";
import Link from "next/link";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import { categoryColors } from "./icons";
import type { Complaint } from "@/lib/domain";
function Focus({ selected, complaints }: { selected?: string; complaints: Complaint[] }) {
  const map = useMap();
  useEffect(() => {
    const c = complaints.find(item => item.id === selected);
    if (c) map.flyTo([c.latitude,c.longitude],14);
  }, [selected,complaints,map]);
  return null;
}
export default function MapCanvas({ complaints, selected, onSelect }: { complaints: Complaint[]; selected?: string; onSelect: (id: string) => void }) {
  return <MapContainer center={[12.9756,77.6069]} zoom={12} className="leaflet-map city-map">
    <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
    {complaints.map(c => <CircleMarker key={c.id} center={[c.latitude,c.longitude]} radius={selected === c.id ? 12 : 8}
      pathOptions={{color: c.status === "Resolved" ? "#14694c" : "#fff", weight: 3, fillColor: categoryColors[c.category], fillOpacity: 1}}
      eventHandlers={{click: () => onSelect(c.id)}}><Popup><strong>{c.title}</strong><br/>{c.category} · {c.status}<br/><Link href={`/workspace/issue/${c.id}`}>View report</Link></Popup></CircleMarker>)}
    <Focus selected={selected} complaints={complaints}/>
  </MapContainer>;
}
