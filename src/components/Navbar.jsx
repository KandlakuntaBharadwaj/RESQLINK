import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShieldAlert, Landmark, User, Users, Truck
} from 'lucide-react';

export default function Navbar() {
  const { userRole, setUserRole } = useApp();

  const getRoleDetails = (role) => {
    switch(role) {
      case 'admin': return { label: 'Admin Command', color: 'bg-red-50 text-red-700 border-red-200', icon: Landmark };
      case 'ngo': return { label: 'NGO Coordinator', color: 'bg-teal-50 text-teal-750 border-teal-200', icon: Users };
      case 'volunteer': return { label: 'Field Responder', color: 'bg-emerald-50 text-emerald-750 border-emerald-200', icon: Truck };
      case 'citizen': return { label: 'Citizen Portal', color: 'bg-blue-50 text-blue-700 border-blue-200', icon: User };
      default: return { label: 'Citizen Portal', color: 'bg-blue-50 text-blue-700 border-blue-200', icon: User };
    }
  };

  const roleInfo = getRoleDetails(userRole);
  const RoleIcon = roleInfo.icon;

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo & Tagline */}
          <div className="flex items-center gap-3">
            <div className="bg-teal-50 p-2 rounded-xl border border-teal-150 flex items-center justify-center">
              <ShieldAlert className="text-teal-600 animate-pulse-slow" size={24} />
            </div>
            <div>
              <span className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-emerald-600 to-blue-600 tracking-wider">
                RESQLINK
              </span>
              <span className="text-[9px] font-semibold text-slate-500 uppercase tracking-widest block -mt-0.5">
                Prepare. Respond. Recover. Rebuild.
              </span>
            </div>
          </div>

          {/* Switchable Stakeholder indicator */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wide">Stakeholder View</span>
              <span className="text-[10px] text-slate-500 block -mt-0.5">Switch Dashboard</span>
            </div>
            <div className={`flex items-center gap-1.5 px-3 py-1 bg-white border border-slate-200 rounded-xl text-xs font-bold ${roleInfo.color} shadow-sm transition-all duration-300`}>
              <RoleIcon size={14} className="shrink-0" />
              <select
                value={userRole}
                onChange={(e) => setUserRole(e.target.value)}
                className="bg-transparent border-none text-xs font-bold text-slate-700 focus:outline-none cursor-pointer py-1.5 pr-2"
              >
                <option value="admin">Admin Console</option>
                <option value="citizen">Citizen Portal</option>
                <option value="ngo">NGO Coordinator</option>
                <option value="volunteer">Volunteer Terminal</option>
              </select>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
