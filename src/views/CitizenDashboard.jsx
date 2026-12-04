import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  AlertTriangle, Send, Heart, MapPin, Shield, 
  Clock, CheckCircle2, ChevronRight, MessageSquare, Star, Info
} from 'lucide-react';
import PreparednessChecklist from '../components/PreparednessChecklist';
import MockMap from '../components/MockMap';

export default function CitizenDashboard() {
  const { 
    alerts, requests, donations, shelters, createRequest, createDonation, submitFeedback 
  } = useApp();

  // Unified, simplified 3-tab navigation
  const [citizenTab, setCitizenTab] = useState('dashboard'); // 'dashboard' | 'request' | 'history'

  // Form states - Request (Pre-filled for easy demo!)
  const [reqName, setReqName] = useState('Ravi');
  const [reqLoc, setReqLoc] = useState('Kukatpally');
  const [reqType, setReqType] = useState('Drinking Water');
  const [reqQty, setReqQty] = useState(5);
  const [reqPriority, setReqPriority] = useState('High');
  const [reqDesc, setReqDesc] = useState('Family needs drinking water.');

  // Form states - Donate
  const [donType, setDonType] = useState('Food Packets');
  const [donQty, setDonQty] = useState(20);
  const [donLoc, setDonLoc] = useState('');
  const [donContact, setDonContact] = useState('');
  const [donDesc, setDonDesc] = useState('');

  // Feedback states
  const [rating, setRating] = useState(5);
  const [feedbackText, setFeedbackText] = useState('Water received successfully.');

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    if (!reqName || !reqLoc || !reqQty || !reqDesc) return;
    const reqId = createRequest(reqName, reqLoc, reqType, reqQty, reqPriority, reqDesc);
    alert(`Emergency Request logged! ID: ${reqId}. Track status in the tracking tab.`);
    setCitizenTab('history');
  };

  const handleDonateSubmit = (e) => {
    e.preventDefault();
    if (!donLoc || !donQty || !donContact) return;
    createDonation(donType, donQty, donLoc, donContact, donDesc);
    alert('Thank you! Donation pledge recorded. An NGO coordinator will contact you.');
    setDonLoc('');
    setDonQty(20);
    setDonContact('');
    setDonDesc('');
    setCitizenTab('history');
  };

  const handleFeedbackSubmit = (reqId) => {
    submitFeedback(reqId, rating, feedbackText);
    alert('Feedback submitted. Thank you for verifying!');
  };

  // Helper for tracking bar rendering
  const getStepProgress = (status) => {
    const statuses = ['Pending', 'Approved', 'In Progress', 'Delivered'];
    return statuses.indexOf(status);
  };

  return (
    <div className="space-y-6">
      {/* Role Navigation */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-wrap gap-2 justify-between items-center">
        <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <Shield className="text-teal-600" size={18} />
          <span>ResQLink Citizen Portal</span>
        </h2>
        <div className="flex flex-wrap gap-1">
          {[
            { id: 'dashboard', label: 'Disaster Map & Alerts' },
            { id: 'request', label: 'Request Help & Donate' },
            { id: 'history', label: 'Track My Requests' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCitizenTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                citizenTab === tab.id 
                  ? 'bg-teal-500 text-slate-950 font-bold shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ----------------- TAB: DASHBOARD & ALERTS ----------------- */}
      {citizenTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Active Warnings */}
          <div className="space-y-3">
            {alerts.filter(a => a.status === 'Active').map((alert) => (
              <div 
                key={alert.id} 
                className="bg-red-50 border border-red-200 p-5 rounded-2xl shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle className="text-red-650 shrink-0 mt-0.5" size={24} />
                  <div>
                    <span className="text-[9px] uppercase font-black bg-red-100 text-red-700 px-2 py-0.5 rounded border border-red-200 tracking-wider">
                      {alert.type}
                    </span>
                    <h3 className="font-bold text-slate-800 text-sm mt-1.5">Region: {alert.location}</h3>
                    <p className="text-xs text-slate-700 mt-1 leading-relaxed font-medium">{alert.message}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setReqLoc(alert.location === 'Telangana State' ? 'Hyderabad' : alert.location);
                    setCitizenTab('request');
                  }}
                  className="bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded-xl text-xs transition-colors shrink-0 shadow border border-red-500/30 cursor-pointer"
                >
                  Request Emergency Help
                </button>
              </div>
            ))}
          </div>

          {/* Interactive Live Map (No separate tab!) */}
          <MockMap />

          {/* Shelters & Help Desks Split Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
              <h3 className="font-bold text-slate-800 text-sm mb-4 flex items-center gap-2 border-b border-slate-100 pb-2">
                <MapPin size={16} className="text-teal-605" />
                Nearby Safe Shelters & Relocation Camps
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[320px] overflow-y-auto pr-1">
                {shelters.map((camp) => (
                  <div key={camp.id} className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-col justify-between gap-3 text-xs">
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded border bg-teal-100 text-teal-700 border-teal-200">
                          {camp.type}
                        </span>
                        <span className="text-[10px] text-slate-500 font-semibold">{camp.distance}</span>
                      </div>
                      <h4 className="font-bold text-slate-700 mt-2">{camp.name}</h4>
                      <p className="text-[10px] text-slate-500 mt-1">Vacant space: <strong>{camp.available} beds</strong></p>
                    </div>
                    <div className="border-t border-slate-200 pt-2 flex justify-between items-center text-[10px]">
                      <span className="text-slate-500">Water/Food: <strong>{camp.water}/{camp.food}</strong></span>
                      <button 
                        onClick={() => alert(`Directions to ${camp.name} copied!`)}
                        className="text-teal-605 font-bold cursor-pointer hover:underline"
                      >
                        Directions
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-slate-800 text-sm mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
                  <Info size={16} className="text-teal-605" />
                  Official Disaster Control Help Desks
                </h3>
                <p className="text-xs text-slate-500 mb-4 font-medium">Keep these numbers saved in case of power or network fluctuations.</p>
                <div className="space-y-3 text-xs">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-[10px] text-slate-500 block font-bold">GHMC Central Helpline</span>
                    <span className="font-bold text-slate-700 block mt-0.5">040-21111111</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-[10px] text-slate-500 block font-bold">State Disaster Force</span>
                    <span className="font-bold text-slate-700 block mt-0.5">94944 61100</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-[10px] text-slate-500 block font-bold">National Disaster Response (NDRF)</span>
                    <span className="font-bold text-slate-700 block mt-0.5">011-24363260</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ----------------- TAB: REQUEST & DONATE FORMS ----------------- */}
      {citizenTab === 'request' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Request Help Form */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
            <h3 className="font-bold text-sm text-slate-850 border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
              <AlertTriangle className="text-red-550" size={16} />
              Request Emergency Help
            </h3>
            <form onSubmit={handleRequestSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Your Full Name</label>
                <input 
                  type="text" 
                  value={reqName} 
                  onChange={(e) => setReqName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-teal-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Precise Location</label>
                <input 
                  type="text" 
                  value={reqLoc} 
                  onChange={(e) => setReqLoc(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-teal-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Type of Help Required</label>
                  <select 
                    value={reqType} 
                    onChange={(e) => setReqType(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none"
                  >
                    <option value="Drinking Water">Drinking Water</option>
                    <option value="Food Packets">Food Packets</option>
                    <option value="Medicines">Medicines</option>
                    <option value="Blankets">Blankets</option>
                    <option value="Shelter">Request Shelter</option>
                    <option value="Rescue">Request Rescue (Boat/Evac)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Quantity / Count</label>
                  <input 
                    type="number" 
                    value={reqQty} 
                    onChange={(e) => setReqQty(e.target.value)}
                    min="1" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Urgency Priority</label>
                <div className="flex gap-2">
                  {['Low', 'Medium', 'High'].map((prio) => (
                    <button
                      key={prio}
                      type="button"
                      onClick={() => setReqPriority(prio)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                        reqPriority === prio 
                          ? prio === 'High' 
                            ? 'bg-red-50 border-red-500 text-red-655' 
                            : prio === 'Medium'
                              ? 'bg-amber-50 border-amber-500 text-amber-655'
                              : 'bg-teal-50 border-teal-500 text-teal-655'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-500 border-slate-200'
                      }`}
                    >
                      {prio}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Situation Description</label>
                <textarea 
                  rows="2" 
                  value={reqDesc} 
                  onChange={(e) => setReqDesc(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded-xl text-xs transition-colors shadow border border-red-500/20 cursor-pointer"
              >
                <Send size={12} />
                <span>Submit Emergency Request</span>
              </button>
            </form>
          </div>

          {/* Pledge Donation Form */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
            <h3 className="font-bold text-sm text-slate-855 border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
              <Heart className="text-teal-605" size={16} />
              Pledge Material Donation
            </h3>
            <form onSubmit={handleDonateSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Donation Supply Type</label>
                  <select 
                    value={donType} 
                    onChange={(e) => setDonType(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none"
                  >
                    <option value="Food Packets">Food Packets (Meals)</option>
                    <option value="Drinking Water">Drinking Water (Bottled cases)</option>
                    <option value="Clothes">Warm Clothes</option>
                    <option value="Medicines">Medicines / First Aid</option>
                    <option value="Blankets">Blankets / Sheets</option>
                    <option value="Baby Products">Baby Products</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Quantity (Est. Count)</label>
                  <input 
                    type="number" 
                    value={donQty} 
                    onChange={(e) => setDonQty(e.target.value)}
                    min="1" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Pickup Address</label>
                <input 
                  type="text" 
                  value={donLoc} 
                  onChange={(e) => setDonLoc(e.target.value)}
                  placeholder="e.g. Jubilee Hills, Road No. 36"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Donor Contact Number</label>
                <input 
                  type="tel" 
                  value={donContact} 
                  onChange={(e) => setDonContact(e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Description (Brand, sizes, details)</label>
                <textarea 
                  rows="2" 
                  value={donDesc} 
                  onChange={(e) => setDonDesc(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none resize-none"
                  placeholder="e.g. 20 plates of fresh veg food packets."
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-450 text-slate-950 font-bold py-2 px-4 rounded-xl text-xs transition-colors border border-teal-500/20 cursor-pointer shadow-sm"
              >
                <Heart size={12} />
                <span>Submit Donation Pledge</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ----------------- TAB: TRACKING & HISTORY ----------------- */}
      {citizenTab === 'history' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Requests Tracking */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-sm text-slate-855 mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
                <Clock className="text-teal-650" size={16} />
                My Emergency Help Requests Tracker
              </h3>

              <div className="space-y-4 max-h-[520px] overflow-y-auto pr-1">
                {requests.length > 0 ? (
                  requests.map((req) => {
                    const stepIndex = getStepProgress(req.status);
                    const isDelivered = req.status === 'Delivered';
                    return (
                      <div key={req.id} className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
                        <div className="flex justify-between items-start text-xs">
                          <div>
                            <span className="text-[9px] font-bold bg-white text-slate-500 px-2 py-0.5 rounded border border-slate-200">
                              {req.id}
                            </span>
                            <h4 className="font-bold text-slate-700 mt-2">Needs: {req.quantity} {req.helpType}</h4>
                            <p className="text-[10px] text-slate-500 mt-0.5">Status: <strong className="text-teal-650">{req.status}</strong></p>
                          </div>
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded border ${
                            req.priority === 'High' ? 'bg-red-50 text-red-655 border-red-150' : 'bg-teal-50 text-teal-655 border-teal-150'
                          }`}>
                            {req.priority}
                          </span>
                        </div>

                        {/* Description Box */}
                        <div className="bg-white p-2 rounded-lg border border-slate-200 text-xs text-slate-600 italic">
                          "{req.description}"
                        </div>

                        {/* Progress Tracker (Horizontal Indicator) */}
                        <div className="pt-2">
                          <div className="flex justify-between text-[9px] font-bold text-slate-400 mb-1 px-1">
                            <span className={stepIndex >= 0 ? 'text-teal-600' : ''}>Created</span>
                            <span className={stepIndex >= 1 ? 'text-teal-600' : ''}>Approved</span>
                            <span className={stepIndex >= 2 ? 'text-teal-600' : ''}>Transit</span>
                            <span className={stepIndex >= 3 ? 'text-emerald-600' : ''}>Delivered</span>
                          </div>
                          <div className="relative w-full bg-slate-200 rounded-full h-1 flex items-center justify-between">
                            <div 
                              className="absolute left-0 top-0 bg-teal-500 h-1 rounded-full transition-all duration-300"
                              style={{ width: `${(stepIndex / 3) * 100}%` }}
                            ></div>
                            {[0, 1, 2, 3].map((val) => (
                              <div 
                                key={val} 
                                className={`w-3 h-3 rounded-full border z-10 ${
                                  stepIndex >= val 
                                    ? val === 3 ? 'bg-emerald-500 border-emerald-450' : 'bg-teal-500 border-teal-455'
                                    : 'bg-white border-slate-300'
                                }`}
                              ></div>
                            ))}
                          </div>
                        </div>

                        {/* Delivery Proof */}
                        {req.volunteer && (
                          <div className="text-[10px] text-slate-500 bg-white p-2 rounded-lg border border-slate-200 flex justify-between items-center">
                            <span>Responder: <strong className="text-slate-700">{req.volunteer}</strong></span>
                            <span className="truncate max-w-[150px]">Proof: <strong>{req.proof || 'Awaiting Drop-off'}</strong></span>
                          </div>
                        )}

                        {/* 5-Star Feedback Form */}
                        {isDelivered && (
                          <div className="border-t border-slate-200 pt-2.5 mt-1">
                            {req.feedback ? (
                              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-2.5">
                                <span className="flex items-center gap-1.5 text-emerald-700 text-[10px] font-bold">
                                  <CheckCircle2 size={12} /> Feedback Received
                                </span>
                                <div className="flex gap-0.5 mt-1 text-amber-500">
                                  {[...Array(req.rating || 5)].map((_, i) => (
                                    <Star key={i} size={10} fill="currentColor" />
                                  ))}
                                </div>
                                <p className="text-[11px] text-slate-655 mt-1 italic font-medium">"{req.feedback}"</p>
                              </div>
                            ) : (
                              <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
                                <span className="text-[10px] font-bold text-slate-700 block">Rate relief service:</span>
                                <div className="flex gap-1">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                      key={star}
                                      type="button"
                                      onClick={() => setRating(star)}
                                      className={`text-slate-400 hover:text-amber-400 cursor-pointer ${rating >= star ? 'text-amber-400' : ''}`}
                                    >
                                      <Star size={16} fill={rating >= star ? 'currentColor' : 'none'} />
                                    </button>
                                  ))}
                                </div>
                                <div className="flex gap-2">
                                  <input
                                    type="text"
                                    value={feedbackText}
                                    onChange={(e) => setFeedbackText(e.target.value)}
                                    placeholder="Leave feedback..."
                                    className="flex-1 bg-slate-50 border border-slate-200 text-xs rounded-lg px-2.5 py-1 focus:outline-none"
                                  />
                                  <button
                                    onClick={() => handleFeedbackSubmit(req.id)}
                                    className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs px-3 py-1 rounded-lg cursor-pointer"
                                  >
                                    Submit
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-10 border border-dashed border-slate-200 rounded-xl">
                    <p className="text-xs text-slate-400 font-medium">No help requests logged yet.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Side Panel: Preparedness Planner & Donations History */}
          <div className="space-y-6">
            {/* Preparedness Checklist (Rendered directly in tab!) */}
            <PreparednessChecklist />

            {/* Donation log */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-sm text-slate-800 mb-3 border-b border-slate-100 pb-2 flex items-center gap-2">
                <Heart size={16} className="text-teal-605" />
                My Donation Pledges
              </h3>
              <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1 text-xs">
                {donations.length > 0 ? (
                  donations.map((don) => (
                    <div key={don.id} className="bg-slate-50 rounded-xl p-3 border border-slate-200">
                      <div className="flex justify-between items-start font-medium text-[10px]">
                        <span className="font-bold text-slate-450">{don.id}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                          don.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                          {don.status}
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-700 mt-1">Supply: {don.quantity} {don.type}</h4>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 text-center py-4">No donation records found.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
