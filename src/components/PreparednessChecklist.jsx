import React, { useState, useEffect } from 'react';
import { CheckSquare, Square, Award, AlertCircle, ShieldAlert } from 'lucide-react';

const CHECKLIST_ITEMS = [
  { id: 'water', label: 'Emergency Water (3 Litres per person per day)', desc: 'Keep at least a 3-day supply.' },
  { id: 'torch', label: 'Flashlight / Torch with extra batteries', desc: 'Crucial for power outages.' },
  { id: 'medicines', label: 'Essential Medicines & Prescriptions', desc: 'Maintain at least a week of critical supply.' },
  { id: 'powerbank', label: 'High-capacity Power Bank', desc: 'Keep it charged to stay connected.' },
  { id: 'firstaid', label: 'First Aid Kit & Sanitation supplies', desc: 'Bandages, antiseptics, wipes.' },
  { id: 'contacts', label: 'Emergency Contacts list (Printed)', desc: 'Do not rely solely on digital devices.' }
];

export default function PreparednessChecklist() {
  const [checkedItems, setCheckedItems] = useState(() => {
    const saved = localStorage.getItem('resqlink_preparedness_checklist');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('resqlink_preparedness_checklist', JSON.stringify(checkedItems));
  }, [checkedItems]);

  const toggleItem = (id) => {
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;
  const totalCount = CHECKLIST_ITEMS.length;
  const score = Math.round((completedCount / totalCount) * 100) || 0;

  const getBadgeDetails = (score) => {
    if (score === 100) return { label: 'Fully Prepared', color: 'bg-emerald-50 text-emerald-700 border-emerald-250' };
    if (score >= 60) return { label: 'Moderately Prepared', color: 'bg-amber-50 text-amber-700 border-amber-250' };
    return { label: 'Vulnerable Status', color: 'bg-red-50 text-red-700 border-red-250' };
  };

  const badge = getBadgeDetails(score);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-base text-slate-800 flex items-center gap-2">
            <ShieldAlert className="text-teal-650" size={20} />
            Family Emergency Preparedness
          </h3>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">Increase your preparedness score before any event occurs.</p>
        </div>
        <span className={`text-[10px] px-2.5 py-1 rounded-full border ${badge.color} font-bold transition-colors`}>
          {badge.label}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-6 flex items-center justify-between">
        <div className="w-2/3">
          <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
            <span>Progress: {completedCount} / {totalCount} Items</span>
            <span className="text-teal-605">{score}% Complete</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div 
              className="bg-teal-500 h-2 rounded-full transition-all duration-550 ease-out" 
              style={{ width: `${score}%` }}
            ></div>
          </div>
        </div>
        
        {/* Score Badge */}
        <div className="flex flex-col items-center bg-white px-4 py-2 rounded-lg border border-slate-200">
          <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Score</span>
          <span className="text-xl font-black text-teal-600">{score}%</span>
        </div>
      </div>

      {/* Checklist Items */}
      <div className="space-y-3">
        {CHECKLIST_ITEMS.map((item) => {
          const isChecked = !!checkedItems[item.id];
          return (
            <button
              key={item.id}
              onClick={() => toggleItem(item.id)}
              className={`w-full text-left flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                isChecked 
                  ? 'bg-teal-50/30 border-teal-200 text-slate-700 font-medium' 
                  : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700 hover:border-slate-300 font-medium'
              }`}
            >
              <div className="mt-0.5 shrink-0 text-teal-600 transition-transform active:scale-90">
                {isChecked ? (
                  <CheckSquare size={18} className="fill-teal-50 text-teal-600" />
                ) : (
                  <Square size={18} />
                )}
              </div>
              <div>
                <span className={`text-xs font-bold block ${isChecked ? 'line-through text-slate-400' : 'text-slate-750'}`}>
                  {item.label}
                </span>
                <span className="text-[11px] text-slate-500 block mt-0.5">{item.desc}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Tip Banner */}
      {score < 100 ? (
        <div className="mt-5 bg-amber-50 border border-amber-100 rounded-xl p-3 flex items-start gap-2.5">
          <AlertCircle className="text-amber-600 shrink-0 mt-0.5" size={16} />
          <p className="text-xs text-amber-800 leading-relaxed font-medium">
            <strong>Complete your checklist to improve preparedness.</strong> Having these materials packed in a dedicated bag guarantees a faster response if an evacuation is ordered.
          </p>
        </div>
      ) : (
        <div className="mt-5 bg-emerald-50 border border-emerald-100 rounded-xl p-3 flex items-start gap-2.5">
          <Award className="text-emerald-600 shrink-0 mt-0.5" size={16} />
          <p className="text-xs text-emerald-800 leading-relaxed font-medium">
            <strong>Excellent job!</strong> Your family checklist is fully complete. Remember to review expiry dates of batteries and food items every 6 months.
          </p>
        </div>
      )}
    </div>
  );
}
