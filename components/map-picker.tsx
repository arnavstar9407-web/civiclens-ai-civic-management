"use client";
import { MapContainer, TileLayer, CircleMarker, useMapEvents } from "react-leaflet";
function ClickHandler({ onPick }: { onPick: (lat: number, lng: number) => void }) {
  useMapEvents({ click(e) { onPick(Number(e.latlng.lat.toFixed(6)), Number(e.latlng.lng.toFixed(6))); } });
  return null;
}
export default function MapPicker({ latitude, longitude, onPick }: { latitude: number; longitude: number; onPick: (lat: number, lng: number) => void }) {
  const valid = Number.isFinite(latitude) && Number.isFinite(longitude) && Math.abs(latitude) <= 90 && Math.abs(longitude) <= 180;
  return <MapContainer center={[12.9756,77.6069]} zoom={13} className="leaflet-map picker-map">
    <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
    <ClickHandler onPick={onPick}/>{valid && <CircleMarker center={[latitude,longitude]} radius={9} pathOptions={{color:"#fff",weight:3,fillColor:"#1659d9",fillOpacity:1}}/>}
  </MapContainer>;
}
