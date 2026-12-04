import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShieldAlert, Radio, Landmark, Users, CheckCircle2, AlertOctagon, 
  MapPin, Plus, RefreshCw, Send, Check, ShieldCheck, HelpCircle
} from 'lucide-react';

export default function AdminDashboard() {
  const { 
    alerts, requests, volunteers, shelters, declaredDisasters, 
    declareDisaster, verifiedNgos, verifyNgo, resetDemo 
  } = useApp();

  // Local form state
  const [disasterName, setDisasterName] = useState('Flood');
  const [location, setLocation] = useState('Hyderabad');
  const [severity, setSeverity] = useState('High');
  const [alertText, setAlertText] = useState(
    'Heavy flooding reported in selected areas. Citizens are advised to move to safe shelters.'
  );

  const handleDeclareDisaster = (e) => {
    e.preventDefault();
    if (!disasterName || !location || !alertText) return;
    declareDisaster(disasterName, location, severity, alertText);
    alert('Disaster Alert Published Successfully! It will now appear on all Citizen dashboards.');
  };

  // Metrics
  const activeDisastersCount = declaredDisasters.length || 1; // Flood mock count
  const pendingRequestsCount = requests.filter(r => r.status === 'Pending').length;
  const activeVolunteersCount = volunteers.length;
  const registeredNgosCount = verifiedNgos.length;
  const reliefCampsCount = shelters.length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white border border-slate-200 p-6 rounded-2xl shadow-sm gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Landmark className="text-teal-600" size={24} />
            Command Centre: Government Administration Portal
          </h2>
          <p className="text-xs text-slate-500 mt-1">Declare emergency events, broadcast alerts, manage resources, and verify stakeholders.</p>
        </div>
        <button 
          onClick={resetDemo}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
        >
          <RefreshCw size={14} />
          <span>Reset Demo</span>
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: 'Active Disasters', value: activeDisastersCount, color: 'text-red-700 border-red-200 bg-red-50', icon: AlertOctagon },
          { title: 'Pending Requests', value: pendingRequestsCount, color: 'text-amber-700 border-amber-200 bg-amber-50', icon: HelpCircle },
          { title: 'Active Responders', value: activeVolunteersCount, color: 'text-emerald-700 border-emerald-200 bg-emerald-50', icon: Users }
        ].map((stat, i) => (
          <div key={i} className={`border rounded-xl p-4 flex flex-col justify-between ${stat.color} shadow-sm`}>
            <div className="flex justify-between items-start">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">{stat.title}</span>
              <stat.icon size={16} className="opacity-70" />
            </div>
            <span className="text-2xl font-black mt-2 tracking-tight">{stat.value}</span>
          </div>
        ))}
      </div>

      {/* Main Grid: Declare Disaster & Alerts Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form: Declare Disaster */}
        <div className="lg:col-span-1 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
              <ShieldAlert className="text-red-500" size={18} />
              Declare Disaster Alert
            </h3>
            
            <form onSubmit={handleDeclareDisaster} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Disaster Event Type</label>
                <select 
                  value={disasterName} 
                  onChange={(e) => setDisasterName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 hover:border-slate-350 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-teal-500 transition-colors"
                >
                  <option value="Flood">Flood</option>
                  <option value="Cyclone">Cyclone</option>
                  <option value="Earthquake">Earthquake</option>
                  <option value="Heatwave">Heatwave</option>
                  <option value="Heavy Rain">Heavy Rain</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Location/District</label>
                <input 
                  type="text" 
                  value={location} 
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Hyderabad" 
                  className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-teal-500 transition-colors"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Severity Level</label>
                  <select 
                    value={severity} 
                    onChange={(e) => setSeverity(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-teal-500 transition-colors"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <span className={`w-full text-center text-[10px] font-bold py-2 rounded-lg border ${
                    severity === 'High' || severity === 'Critical' 
                      ? 'bg-red-50 text-red-600 border-red-100' 
                      : severity === 'Medium' 
                        ? 'bg-amber-50 text-amber-600 border-amber-100' 
                        : 'bg-teal-50 text-teal-600 border-teal-100'
                  }`}>
                    {severity} Alert
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Emergency Warning Message</label>
                <textarea 
                  rows="3" 
                  value={alertText} 
                  onChange={(e) => setAlertText(e.target.value)}
                  placeholder="Heavy flooding reported in selected areas..."
                  className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-teal-500 transition-colors resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded-xl text-xs transition-colors shadow-md shadow-red-600/10 border border-red-500/30 cursor-pointer"
              >
                <Radio size={14} className="animate-pulse" />
                <span>Declare & Publish Alert</span>
              </button>
            </form>
          </div>
        </div>

        {/* Alerts Feed */}
        <div className="lg:col-span-2 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
              <Radio className="text-teal-600 animate-pulse-slow" size={18} />
              Published Emergency Warnings & alerts
            </h3>
            
            <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
              {alerts.map((alert) => (
                <div 
                  key={alert.id} 
                  className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${
                    alert.severity === 'High' || alert.severity === 'Critical' 
                      ? 'bg-red-50/50 border-red-100' 
                      : 'bg-amber-50/50 border-amber-100'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${
                        alert.severity === 'High' || alert.severity === 'Critical'
                          ? 'bg-red-100 text-red-700 border-red-200'
                          : 'bg-amber-100 text-amber-700 border-amber-200'
                      }`}>
                        {alert.type}
                      </span>
                      <h4 className="font-bold text-xs text-slate-700 mt-2 flex items-center gap-1">
                        <MapPin size={12} className="text-slate-400" />
                        Region: {alert.location}
                      </h4>
                    </div>
                    <span className="text-[10px] text-slate-400 font-semibold">
                      {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed bg-white p-2.5 rounded-lg border border-slate-200/60">
                    {alert.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Relief Camps & NGO Verification */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Relief Camps */}
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
          <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
            <Landmark className="text-teal-600" size={18} />
            Relief Camps & Shelters status
          </h3>

          <div className="space-y-3 max-h-[300px] overflow-y-auto mb-4">
            {shelters.map((camp) => {
              const occupancyRate = Math.round(((camp.capacity - camp.available) / camp.capacity) * 100);
              return (
                <div key={camp.id} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-700">{camp.name}</h4>
                    <div className="flex gap-4 text-[10px] text-slate-500 mt-1 font-medium">
                      <span>Water: <strong className="text-slate-700">{camp.water}</strong></span>
                      <span>Food: <strong className="text-slate-700">{camp.food}</strong></span>
                      <span>Capacity: <strong className="text-slate-700">{camp.capacity}</strong></span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-teal-600 block">{camp.available} vacant</span>
                    <div className="w-20 bg-slate-200 rounded-full h-1.5 mt-1.5 ml-auto">
                      <div 
                        className="bg-teal-500 h-1.5 rounded-full" 
                        style={{ width: `${occupancyRate}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* NGO Verification */}
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
          <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
            <ShieldCheck className="text-teal-600" size={18} />
             NGO Verification Centre
          </h3>

          <div className="space-y-3 max-h-[300px] overflow-y-auto">
            {verifiedNgos.map((ngo, idx) => (
              <div key={idx} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-700">{ngo.name}</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5 font-medium">Active field requests handling: {ngo.activeRequests}</p>
                </div>
                <div>
                  {ngo.status === 'Verified' ? (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
                      <Check size={10} />
                      Verified
                    </span>
                  ) : (
                    <button
                      onClick={() => verifyNgo(ngo.name)}
                      className="flex items-center gap-1.5 text-[10px] font-bold text-slate-950 bg-teal-500 hover:bg-teal-400 px-3 py-1 rounded-lg transition-colors border border-teal-500/30 cursor-pointer"
                    >
                      <ShieldCheck size={10} />
                      Approve & Verify
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
