import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { LocationItem } from '../types';

interface StoreMapProps {
  locations: LocationItem[];
  selectedLocation: LocationItem;
  onSelectLocation: (location: LocationItem) => void;
}

export const StoreMap: React.FC<StoreMapProps> = ({
  locations,
  selectedLocation,
  onSelectLocation,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      // Initialize map centered at selected location
      const map = L.map(mapContainerRef.current, {
        center: [selectedLocation.coordinates.lat, selectedLocation.coordinates.lng],
        zoom: 12,
        zoomControl: false,
      });

      // Add zoom control at bottom right
      L.control.zoom({ position: 'bottomright' }).addTo(map);

      // Dark Matter tile layer matching dark luxury theme
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(map);

      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;

    // Clear existing markers
    (Object.values(markersRef.current) as L.Marker[]).forEach((m) => m.remove());
    markersRef.current = {};

    // Add markers for all stores
    locations.forEach((loc) => {
      const isSelected = loc.id === selectedLocation.id;

      // Custom div icon for gold pin
      const iconHtml = `
        <div class="relative flex items-center justify-center">
          <div class="w-9 h-9 rounded-full ${
            isSelected
              ? 'bg-[#d4973b] text-[#0b0908] scale-125 shadow-[0_0_25px_rgba(212,151,59,0.9)] border-2 border-[#fff]'
              : 'bg-[#1a140f] text-[#d4973b] border border-[#d4973b]/60'
          } flex items-center justify-center transition-all duration-300 font-bold text-xs shadow-xl">
            🏛️
          </div>
          <div class="absolute -bottom-5 whitespace-nowrap px-2 py-0.5 rounded bg-[#0b0908]/90 text-[10px] font-mono text-[#f4efe8] border border-[#382b20] ${
            isSelected ? 'border-[#d4973b] text-[#d4973b] font-bold' : ''
          }">
            ${loc.name.split(' ')[0]}
          </div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: iconHtml,
        className: 'custom-map-pin',
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });

      const marker = L.marker([loc.coordinates.lat, loc.coordinates.lng], {
        icon: customIcon,
      }).addTo(map);

      marker.bindPopup(`
        <div style="font-family: sans-serif; color: #14100c; padding: 4px;">
          <strong style="font-size: 13px; display: block; margin-bottom: 2px;">${loc.name}</strong>
          <span style="font-size: 11px; color: #555;">${loc.area}, ${loc.city}</span><br/>
          <span style="font-size: 11px; color: #d4973b; font-weight: bold;">⭐ ${loc.rating} Rating</span>
        </div>
      `);

      marker.on('click', () => {
        onSelectLocation(loc);
      });

      markersRef.current[loc.id] = marker;
    });
  }, [locations]);

  // Smooth flyTo when selectedLocation changes
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;
    const targetLat = selectedLocation.coordinates.lat;
    const targetLng = selectedLocation.coordinates.lng;

    map.flyTo([targetLat, targetLng], 13, {
      animate: true,
      duration: 1.2,
    });

    // Open popup for selected marker
    const selectedMarker = markersRef.current[selectedLocation.id];
    if (selectedMarker) {
      selectedMarker.openPopup();
    }
  }, [selectedLocation]);

  return (
    <div className="relative w-full h-[280px] sm:h-[420px] lg:h-[450px] rounded-xl sm:rounded-2xl overflow-hidden border border-[#382b20] shadow-2xl">
      <div ref={mapContainerRef} className="w-full h-full z-0 bg-[#0b0908]" />

      {/* Map Header Overlay */}
      <div className="absolute top-3 left-3 right-3 z-10 px-4 py-2.5 rounded-xl bg-[#090807]/90 backdrop-blur-md border border-[#382b20] flex items-center justify-between text-xs font-mono text-[#d4973b] pointer-events-none">
        <span className="font-bold uppercase tracking-wider flex items-center gap-2">
          <span>📍</span> LIVE MAP: {selectedLocation.name}
        </span>
        <span className="text-[#a89b8d] text-[10px]">ALL OUTLETS MARKED</span>
      </div>
    </div>
  );
};
