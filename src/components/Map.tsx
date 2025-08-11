'use client';

import { useEffect } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: '/leaflet/marker-icon-2x.png',
  iconUrl: '/leaflet/marker-icon.png',
  shadowUrl: '/leaflet/marker-shadow.png',
});

interface MapProps {
  lat?: number;
  lng?: number;
  zoom?: number;
}

export default function Map({ lat = 59.3293, lng = 18.0686, zoom = 13 }: MapProps) {
  useEffect(() => {
    // Create map
    const map = L.map('map', {
      center: [lat, lng],
      zoom: zoom,
      zoomControl: false,
      attributionControl: false,
    });

    // Add zoom control to top right
    L.control.zoom({
      position: 'topright'
    }).addTo(map);

    // Add dark themed tile layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 20,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
    }).addTo(map);

    // Create custom icon
    const customIcon = L.divIcon({
      className: 'custom-marker',
      html: `
        <div class="relative">
          <div class="absolute inset-0 bg-gradient-to-br from-red-500 to-orange-500 rounded-full animate-ping"></div>
          <div class="relative w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
          </div>
        </div>
      `,
      iconSize: [48, 48],
      iconAnchor: [24, 48],
      popupAnchor: [0, -48]
    });

    // Add marker
    const marker = L.marker([lat, lng], { icon: customIcon }).addTo(map);
    
    // Add popup
    marker.bindPopup(`
      <div class="p-4 min-w-[200px]">
        <h3 class="font-bold text-lg mb-2">Bromander Studios</h3>
        <p class="text-sm text-gray-600 mb-1">Stockholm Office</p>
        <p class="text-sm">Kungsgatan 123</p>
        <p class="text-sm">111 22 Stockholm</p>
        <p class="text-sm">Sweden</p>
      </div>
    `);

    // Add custom CSS for dark theme
    const style = document.createElement('style');
    style.textContent = `
      .leaflet-container {
        background: #000;
        font-family: inherit;
      }
      .leaflet-popup-content-wrapper {
        background: rgba(0, 0, 0, 0.9);
        color: #fff;
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 8px;
      }
      .leaflet-popup-tip {
        background: rgba(0, 0, 0, 0.9);
        border: 1px solid rgba(255, 255, 255, 0.1);
      }
      .leaflet-control-zoom {
        border: 1px solid rgba(255, 255, 255, 0.1) !important;
        background: rgba(0, 0, 0, 0.8) !important;
      }
      .leaflet-control-zoom a {
        background: transparent !important;
        color: #fff !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
      }
      .leaflet-control-zoom a:hover {
        background: rgba(255, 255, 255, 0.1) !important;
      }
      .leaflet-control-zoom a:last-child {
        border-bottom: none !important;
      }
      .custom-marker {
        background: transparent;
        border: none;
      }
    `;
    document.head.appendChild(style);

    // Cleanup
    return () => {
      map.remove();
      style.remove();
    };
  }, [lat, lng, zoom]);

  return <div id="map" className="w-full h-full rounded-lg" />;
}