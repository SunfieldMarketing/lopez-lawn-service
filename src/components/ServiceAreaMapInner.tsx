"use client";

import { useEffect } from "react";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";

// Leaflet styles overrides are imported in globals.css

const FRESNO_COORDS: [number, number] = [36.7378, -119.7871];

const cities = [
  { name: "Fresno", coords: [36.7378, -119.7871] as [number, number], description: "Main Hub / Office Location" },
  { name: "Clovis", coords: [36.8252, -119.7029] as [number, number], description: "Full Maintenance & Sod Installation" },
  { name: "Madera", coords: [36.9613, -120.0607] as [number, number], description: "Sprinkler Repair & Lawn Care" },
  { name: "Oakhurst", coords: [37.3280, -119.6490] as [number, number], description: "Firewise Landscaping & Weed Clearance" },
  { name: "Sanger", coords: [36.7080, -119.5557] as [number, number], description: "Mowing, Trimming & Edging" },
  { name: "Selma", coords: [36.5708, -119.6121] as [number, number], description: "Irrigation System Tuneups" },
];

export default function ServiceAreaMapInner() {
  useEffect(() => {
    // Standard Leaflet leaflet-container height check
    window.dispatchEvent(new Event("resize"));
  }, []);

  // Use a custom SVG icon for markers to avoid broken image asset paths on deployment
  const createCustomIcon = (cityName: string) => {
    const isOakhurst = cityName === "Oakhurst";
    const bgClass = isOakhurst ? "bg-amber-500" : "bg-emerald-600";
    return new L.DivIcon({
      html: `
        <div class="relative group">
          <div class="w-8 h-8 rounded-full ${bgClass} border-2 border-white flex items-center justify-center shadow-lg text-white font-bold text-[10px] transform hover:scale-110 transition-transform">
            ${cityName.substring(0, 2).toUpperCase()}
          </div>
          <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block bg-slate-900 text-white text-[10px] py-1 px-2 rounded whitespace-nowrap z-50 shadow-md">
            ${cityName}
          </div>
        </div>
      `,
      className: "custom-leaflet-marker",
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });
  };

  return (
    <div className="w-full h-full relative" style={{ minHeight: "450px" }}>
      <MapContainer
        center={FRESNO_COORDS}
        zoom={9}
        scrollWheelZoom={false}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Service Area Highlighting Circle - translucent emerald overlay */}
        <Circle
          center={FRESNO_COORDS}
          radius={45000} // 45km / ~28 miles radius
          pathOptions={{
            color: "#10b981", // emerald-500
            fillColor: "#10b981",
            fillOpacity: 0.1,
            weight: 1.5,
            dashArray: "5, 5"
          }}
        />

        {/* City Markers */}
        {cities.map((city) => (
          <Marker
            key={city.name}
            position={city.coords}
            icon={createCustomIcon(city.name)}
          >
            <Popup>
              <div className="p-1">
                <h4 className="font-bold text-slate-800 text-sm">{city.name}, CA</h4>
                <p className="text-xs text-slate-600 mt-1">{city.description}</p>
                <p className="text-[10px] text-emerald-600 font-semibold mt-1">✓ Active Service Zone</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
