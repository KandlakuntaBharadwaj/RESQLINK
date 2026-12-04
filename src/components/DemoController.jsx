import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Play, CheckCircle, RefreshCw, AlertTriangle, User, Shield, Users, Truck, Info, ChevronRight, ChevronLeft
} from 'lucide-react';

export default function DemoController() {
  const { userRole, setUserRole, demoStep, setDemoStep, resetDemo, autoExecuteStep } = useApp();
  const [isOpen, setIsOpen] = useState(true);

  const steps = [
    {
      number: 1,
      title: 'Admin: Declare Flood Alert',
      role: 'admin',
      instruction: 'Go to Admin Dashboard, declare "Flood" in "Hyderabad", Severity: "High", enter warning alert, and click Declare & Publish.',
      actionText: 'Switch to Admin'
    },
    {
      number: 2,
      title: 'Citizen: Request Water',
      role: 'citizen',
      instruction: 'Switch to Citizen. View the red flood alert. Click "Request Emergency Help". Enter Ravi in Kukatpally needing 5 cases of Drinking Water (High priority), and submit.',
      actionText: 'Switch to Citizen'
    },
    {
      number: 3,
      title: 'NGO: Approve & Assign',
      role: 'ngo',
      instruction: 'Switch to NGO. View incoming requests, select REQ-1001 (Ravi), click Approve, and assign available volunteer Arjun.',
      actionText: 'Switch to NGO'
    },
    {
      number: 4,
      title: 'Volunteer: Complete Task',
      role: 'volunteer',
      instruction: 'Switch to Volunteer. Accept TASK-5001, click Start Delivery, then Mark Delivered. Upload a mock photo proof.',
      actionText: 'Switch to Volunteer'
    },
    {
      number: 5,
      title: 'Citizen: Rate & Feedback',
      role: 'citizen',
      instruction: 'Switch to Citizen. Go to requests history, verify status is Delivered, select REQ-1001, rate 5-stars and write feedback.',
      actionText: 'Switch to Citizen'
    },
    {
      number: 6,
      title: 'Explore Map & Analytics',
      role: 'admin',
      instruction: 'All steps completed! Open the Live Map or view the Recharts analytics dashboards on NGO/Admin panels to show the full cycle.',
      actionText: 'Go to Map/Analytics'
    }
  ];

  const handleRoleSwitch = (role, stepNum) => {
    setUserRole(role);
    setDemoStep(stepNum);
  };

  return (
    <div className={`fixed bottom-4 right-4 z-50 transition-all duration-300 ${isOpen ? 'w-96' : 'w-12'}`}>
      {isOpen ? (
        <div className="bg-white border border-slate-250 rounded-2xl shadow-xl overflow-hidden backdrop-blur-md">
          {/* Header */}
          <div className="bg-gradient-to-r from-teal-50 to-blue-50 px-4 py-3 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-555 text-teal-600"></span>
              </span>
              <h3 className="font-bold text-slate-800 text-xs tracking-wide uppercase">PSE Demo Guide</h3>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={resetDemo} 
                className="text-slate-500 hover:text-red-650 transition-colors p-1 rounded-lg hover:bg-slate-100 cursor-pointer"
                title="Reset Demo State"
              >
                <RefreshCw size={13} />
              </button>
              <button 
                onClick={() => setIsOpen(false)} 
                className="text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Steps List */}
          <div className="p-4 max-h-[360px] overflow-y-auto space-y-3">
            <div className="text-[11px] text-slate-500 bg-slate-50 p-2 rounded-lg border border-slate-200 flex items-start gap-2 mb-2 font-medium">
              <Info size={14} className="text-teal-650 shrink-0 mt-0.5" />
              <span>Use this guide to walk your faculty through the emergency lifecycle demo step-by-step.</span>
            </div>

            {steps.map((step) => {
              const isActive = demoStep === step.number;
              const isCompleted = demoStep > step.number;
              return (
                <div 
                  key={step.number} 
                  className={`p-3 rounded-xl border transition-all ${
                    isActive 
                      ? 'bg-teal-50/50 border-teal-500 shadow-sm shadow-teal-500/5' 
                      : isCompleted 
                        ? 'bg-slate-50/60 border-slate-200 opacity-80' 
                        : 'bg-slate-50/20 border-slate-100/50 opacity-40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      {isCompleted ? (
                        <CheckCircle size={16} className="text-emerald-600" />
                      ) : (
                        <span className={`w-5 h-5 flex items-center justify-center rounded-full text-xs font-bold ${
                          isActive ? 'bg-teal-500 text-slate-950' : 'bg-slate-200 text-slate-650'
                        }`}>
                          {step.number}
                        </span>
                      )}
                      <span className={`font-bold text-xs ${isActive ? 'text-teal-700' : 'text-slate-700'}`}>
                        {step.title}
                      </span>
                    </div>
                    {isActive && (
                      <span className="text-[9px] uppercase font-black text-teal-600 tracking-wider animate-pulse">
                        Active
                      </span>
                    )}
                  </div>
                  
                  {isActive && (
                    <div className="mt-2 text-xs text-slate-600 space-y-2 font-medium">
                      <p className="leading-relaxed bg-slate-50 p-2 rounded border border-slate-200 font-medium">
                        {step.instruction}
                      </p>
                      
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleRoleSwitch(step.role, step.number)}
                          className="flex-1 flex items-center justify-center gap-1 bg-slate-105 hover:bg-slate-200 text-slate-700 font-bold py-1.5 rounded-lg text-[10px] transition-colors border border-slate-250 cursor-pointer"
                        >
                          Go to Role
                        </button>
                        
                        {step.number <= 5 && (
                          <button
                            onClick={() => {
                              autoExecuteStep(step.number);
                              alert(`Simulated Step ${step.number}! Shared state has been updated.`);
                            }}
                            className="flex-1 flex items-center justify-center gap-1 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-1.5 rounded-lg text-[10px] transition-colors border border-teal-500/20 shadow-sm cursor-pointer"
                          >
                            ⚡ Auto-Run
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {!isActive && isCompleted && (
                    <button
                      onClick={() => handleRoleSwitch(step.role, step.number)}
                      className="text-[10px] text-slate-500 hover:text-slate-700 underline mt-1 block font-bold cursor-pointer"
                    >
                      Return to this step
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Quick Role Selectors */}
          <div className="bg-slate-55 p-3 border-t border-slate-200 flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-500 font-bold">Current Role:</span>
            <div className="flex gap-1">
              {[
                { r: 'admin', icon: Shield, label: 'Admin' },
                { r: 'citizen', icon: User, label: 'Citizen' },
                { r: 'ngo', icon: Users, label: 'NGO' },
                { r: 'volunteer', icon: Truck, label: 'Vol.' }
              ].map(({ r, icon: Icon, label }) => (
                <button
                  key={r}
                  onClick={() => setUserRole(r)}
                  className={`flex items-center gap-1 px-2 py-1 rounded transition-colors cursor-pointer ${
                    userRole === r 
                      ? 'bg-slate-200 text-slate-800 border border-slate-300 font-bold' 
                      : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                  }`}
                  title={`Switch to ${label}`}
                >
                  <Icon size={12} />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-teal-500 hover:bg-teal-400 text-slate-950 h-12 w-12 rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          title="Open Demo Guide"
        >
          <Play size={20} className="ml-0.5 animate-pulse" />
        </button>
      )}
    </div>
  );
}
