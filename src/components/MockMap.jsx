import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  MapPin, AlertTriangle, Shield, HeartPulse, ShieldAlert, Navigation, 
  Droplet, Utensils, Info, Check, Ban, Users, Phone
} from 'lucide-react';

export default function MockMap() {
  const { volunteers, shelters } = useApp();
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [filter, setFilter] = useState('All');

  // Static Map Markers (combining dynamic shelters & static danger zones/blocked roads)
  const mapObjects = [
    // Dynamic Shelters/Hospitals
    ...shelters.map(s => ({
      id: s.id,
      name: s.name,
      type: s.type, // 'Relief Camp' or 'Hospital'
      lat: s.lat,
      lng: s.lng,
      status: s.available > 0 ? 'Active' : 'Full',
      details: `${s.available} of ${s.capacity} spots available`,
      resources: `Water: ${s.water}, Food: ${s.food}`,
      phone: s.phone
    })),
    // Dynamic Volunteers
    ...volunteers.map(v => ({
      id: `VOL-${v.name}`,
      name: `Volunteer: ${v.name}`,
      type: 'Volunteer',
      lat: v.lat,
      lng: v.lng,
      status: v.status, // 'Available' or 'Busy'
      details: `Distance: ${v.distance} • Status: ${v.status}`,
      resources: 'Equipped with basic emergency supply kit',
      phone: v.phone
    })),
    // Static Danger Zones, Blocked Roads, Food/Water Points
    {
      id: 'DANG-001',
      name: 'Musi River Flood Overflow Zone',
      type: 'Danger Zone',
      lat: 52,
      lng: 78,
      status: 'Critical Danger',
      details: 'River overflowing. Water level exceeds danger levels by 2.1m.',
      resources: 'Evacuation in progress.',
      phone: '108 (Disaster Helpline)'
    },
    {
      id: 'ROAD-001',
      name: 'Madhapur Metro Pillar 24 Roadblock',
      type: 'Blocked Road',
      lat: 18,
      lng: 38,
      status: 'Blocked',
      details: 'Heavy waterlogging. Road closed for clear-out.',
      resources: 'Diversion active.',
      phone: '100 (Traffic Police)'
    },
    {
      id: 'FOOD-001',
      name: 'Charminar Community Kitchen',
      type: 'Food Point',
      lat: 60,
      lng: 85,
      status: 'Active',
      details: 'Serving hot meals from 8:00 AM to 10:00 PM daily.',
      resources: '1,200 meals ready today.',
      phone: '+91 91001 22999'
    },
    {
      id: 'WATR-001',
      name: 'Jubilee Hills Water Distribution Hub',
      type: 'Water Point',
      lat: 32,
      lng: 48,
      status: 'Active',
      details: 'Clean drinking water dispenser points.',
      resources: '4,000 litres available stock.',
      phone: '+91 91001 22888'
    }
  ];

  // Filtering Logic
  const filteredObjects = mapObjects.filter(obj => {
    if (filter === 'All') return true;
    if (filter === 'Relief Camps') return obj.type === 'Relief Camp';
    if (filter === 'Hospitals') return obj.type === 'Hospital';
    if (filter === 'Food') return obj.type === 'Food Point';
    if (filter === 'Water') return obj.type === 'Water Point';
    if (filter === 'Danger') return obj.type === 'Danger Zone' || obj.type === 'Blocked Road';
    if (filter === 'Volunteers') return obj.type === 'Volunteer';
    return true;
  });

  const getMarkerColor = (type, status) => {
    switch (type) {
      case 'Relief Camp': return 'bg-teal-500 hover:bg-teal-450 text-slate-950 border-teal-200';
      case 'Hospital': return 'bg-blue-500 hover:bg-blue-450 text-slate-950 border-blue-200';
      case 'Volunteer': return status === 'Busy' ? 'bg-purple-600 hover:bg-purple-500 text-white border-purple-300' : 'bg-emerald-500 hover:bg-emerald-450 text-slate-950 border-emerald-250';
      case 'Danger Zone': return 'bg-red-500 hover:bg-red-400 text-white border-red-200 animate-pulse';
      case 'Blocked Road': return 'bg-orange-500 hover:bg-orange-400 text-slate-950 border-orange-200';
      case 'Food Point': return 'bg-yellow-500 hover:bg-yellow-450 text-slate-950 border-yellow-200';
      case 'Water Point': return 'bg-cyan-500 hover:bg-cyan-450 text-slate-950 border-cyan-200';
      default: return 'bg-slate-500 hover:bg-slate-400 text-slate-950';
    }
  };

  const getMarkerIcon = (type, status) => {
    switch (type) {
      case 'Relief Camp': return <Shield size={14} />;
      case 'Hospital': return <HeartPulse size={14} />;
      case 'Volunteer': return <Navigation size={14} className="rotate-45" />;
      case 'Danger Zone': return <ShieldAlert size={14} />;
      case 'Blocked Road': return <Ban size={14} />;
      case 'Food Point': return <Utensils size={14} />;
      case 'Water Point': return <Droplet size={14} />;
      default: return <MapPin size={14} />;
    }
  };

  const filterButtons = [
    { name: 'All', count: mapObjects.length },
    { name: 'Relief Camps', count: mapObjects.filter(o => o.type === 'Relief Camp').length },
    { name: 'Hospitals', count: mapObjects.filter(o => o.type === 'Hospital').length },
    { name: 'Food', count: mapObjects.filter(o => o.type === 'Food Point').length },
    { name: 'Water', count: mapObjects.filter(o => o.type === 'Water Point').length },
    { name: 'Danger', count: mapObjects.filter(o => o.type === 'Danger Zone' || o.type === 'Blocked Road').length },
    { name: 'Volunteers', count: mapObjects.filter(o => o.type === 'Volunteer').length }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col h-[620px]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
        <div>
          <h3 className="font-bold text-base text-slate-800 flex items-center gap-2">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-555 text-red-600"></span>
            </span>
            Hyderabad Real-Time Disaster Response Map
          </h3>
          <p className="text-xs text-slate-500">Live positioning of active responders, shelters, and reported hazards.</p>
        </div>
        
        {/* Map Legend */}
        <div className="flex flex-wrap gap-2 text-[10px] bg-slate-50 p-2 rounded-lg border border-slate-200 font-semibold">
          <span className="flex items-center gap-1 text-teal-600"><span className="w-2 h-2 rounded bg-teal-500"></span> Camp</span>
          <span className="flex items-center gap-1 text-blue-600"><span className="w-2 h-2 rounded bg-blue-500"></span> Hospital</span>
          <span className="flex items-center gap-1 text-emerald-600"><span className="w-2 h-2 rounded bg-emerald-500"></span> Volunteer</span>
          <span className="flex items-center gap-1 text-red-600 animate-pulse"><span className="w-2 h-2 rounded bg-red-500"></span> Danger</span>
          <span className="flex items-center gap-1 text-orange-600"><span className="w-2 h-2 rounded bg-orange-555 text-orange-600"></span> Blocked</span>
          <span className="flex items-center gap-1 text-cyan-600"><span className="w-2 h-2 rounded bg-cyan-500"></span> Water/Food</span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2 mb-4">
        {filterButtons.map((btn) => (
          <button
            key={btn.name}
            onClick={() => {
              setFilter(btn.name);
              setSelectedMarker(null);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              filter === btn.name 
                ? 'bg-teal-500 text-slate-950 shadow-sm' 
                : 'bg-slate-50 hover:bg-slate-100 text-slate-655 border border-slate-200'
            }`}
          >
            <span>{btn.name}</span>
            <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${
              filter === btn.name ? 'bg-teal-600/20 text-teal-950' : 'bg-slate-200 text-slate-500'
            }`}>
              {btn.count}
            </span>
          </button>
        ))}
      </div>

      {/* Interactive Map Layout */}
      <div className="flex-1 relative bg-slate-100 border border-slate-200 rounded-xl overflow-hidden min-h-[380px]">
        {/* SVG stylized map grid of Hyderabad */}
        <svg className="absolute inset-0 w-full h-full opacity-60" xmlns="http://www.w3.org/2000/svg">
          {/* Tech/Grid layout */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(148, 163, 184, 0.2)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Hussain Sagar Lake representation */}
          <path 
            d="M 280,220 C 310,210 330,230 350,220 C 370,210 380,240 370,260 C 360,280 340,290 310,290 C 280,290 260,260 260,240 C 260,220 250,230 280,220 Z" 
            fill="#e2e8f0" 
            stroke="#cbd5e1" 
            strokeWidth="2" 
          />
          <text x="295" y="255" fill="#64748b" fontSize="10" fontWeight="bold">Hussain Sagar</text>

          {/* Major roads */}
          <line x1="0" y1="200" x2="600" y2="200" stroke="rgba(148, 163, 184, 0.4)" strokeWidth="3" strokeDasharray="4,4" />
          <text x="10" y="190" fill="#64748b" fontSize="9">NH65 (Mumbai Hwy)</text>
          
          <line x1="300" y1="0" x2="300" y2="600" stroke="rgba(148, 163, 184, 0.4)" strokeWidth="3" strokeDasharray="4,4" />
          <text x="310" y="20" fill="#64748b" fontSize="9">Begumpet Rd</text>

          <path d="M 50,0 C 150,150 450,450 550,600" fill="none" stroke="rgba(148, 163, 184, 0.3)" strokeWidth="6" />
          <text x="100" y="120" fill="#64748b" fontSize="9" transform="rotate(45 100 120)">Nehru ORR</text>

          {/* District boundaries labels */}
          <text x="50" y="80" fill="#94a3b8" fontSize="11" fontWeight="bold">Kukatpally</text>
          <text x="480" y="100" fill="#94a3b8" fontSize="11" fontWeight="bold">Begumpet</text>
          <text x="50" y="480" fill="#94a3b8" fontSize="11" fontWeight="bold">Hitech City</text>
          <text x="460" y="520" fill="#94a3b8" fontSize="11" fontWeight="bold">Charminar</text>
        </svg>

        {/* Live Markers */}
        {filteredObjects.map((obj) => (
          <button
            key={obj.id}
            onClick={() => setSelectedMarker(obj)}
            className={`absolute flex items-center justify-center p-2 rounded-xl border shadow-md cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all hover:scale-110 active:scale-95 ${getMarkerColor(obj.type, obj.status)}`}
            style={{ left: `${obj.lng}%`, top: `${obj.lat}%` }}
          >
            {getMarkerIcon(obj.type, obj.status)}
            <span className="sr-only">{obj.name}</span>
          </button>
        ))}

        {/* Selected Marker Detail Card Overlay */}
        {selectedMarker && (
          <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 bg-white border border-slate-300 rounded-xl p-4 shadow-xl z-10">
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="text-[9px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-200 uppercase tracking-wide">
                  {selectedMarker.type}
                </span>
                <h4 className="font-bold text-slate-800 mt-1.5">{selectedMarker.name}</h4>
              </div>
              <button 
                onClick={() => setSelectedMarker(null)} 
                className="text-slate-400 hover:text-slate-700 text-xs font-bold bg-slate-100 hover:bg-slate-200 h-6 w-6 flex items-center justify-center rounded-full cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2.5 text-xs mt-3">
              <div className="flex items-center gap-2 bg-slate-50 p-2 rounded border border-slate-200 font-medium">
                <Info size={14} className="text-teal-600 shrink-0" />
                <span className="text-slate-655">{selectedMarker.details}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div className="bg-slate-50 p-2 rounded border border-slate-200 font-medium">
                  <span className="text-slate-400 block font-bold">Status</span>
                  <span className={`font-bold uppercase ${
                    selectedMarker.status.includes('Danger') || selectedMarker.status.includes('Blocked') 
                      ? 'text-red-650' 
                      : 'text-emerald-650'
                  }`}>
                    {selectedMarker.status}
                  </span>
                </div>
                <div className="bg-slate-50 p-2 rounded border border-slate-200 font-medium">
                  <span className="text-slate-400 block font-bold">Coordinates</span>
                  <span className="text-slate-650">{selectedMarker.lat}°N, {selectedMarker.lng}°E</span>
                </div>
              </div>

              {selectedMarker.resources && (
                <div className="bg-slate-50 p-2 rounded border border-slate-200 font-medium">
                  <span className="text-[9px] text-slate-450 block font-bold uppercase tracking-wide">Relief / Supplies</span>
                  <span className="text-slate-655">{selectedMarker.resources}</span>
                </div>
              )}

              {selectedMarker.phone && (
                <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                  <Phone size={12} className="text-teal-605" />
                  <a href={`tel:${selectedMarker.phone}`} className="hover:underline hover:text-slate-800">
                    {selectedMarker.phone}
                  </a>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Map Instructions Helper */}
        {!selectedMarker && (
          <div className="absolute top-4 left-4 bg-white/90 border border-slate-200 px-3 py-1.5 rounded-lg pointer-events-none shadow-sm">
            <p className="text-[10px] text-slate-600 font-semibold">💡 Click any pin on the map to view resource availability and status.</p>
          </div>
        )}
      </div>
    </div>
  );
}
