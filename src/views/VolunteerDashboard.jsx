import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Truck, CheckCircle, Navigation, ClipboardList, AlertCircle, Calendar
} from 'lucide-react';

export default function VolunteerDashboard() {
  const { requests, updateTaskStatus } = useApp();

  // Simple tabs: active tasks vs completed history
  const [volTab, setVolTab] = useState('tasks'); // 'tasks' | 'history'

  // Arjun is the primary volunteer for the demo. Filter tasks assigned to "Arjun"
  const arjunTasks = requests.filter(r => r.volunteer === 'Arjun');
  const activeTask = arjunTasks.find(r => r.status === 'Approved' || r.status === 'In Progress' || r.status === 'Accepted');
  const completedTasks = arjunTasks.filter(r => r.status === 'Delivered');

  const handleAcceptTask = (taskId) => {
    updateTaskStatus(taskId, 'Accepted');
    alert('Task Accepted successfully! Travel to citizen location.');
  };

  const handleStartDelivery = (taskId) => {
    updateTaskStatus(taskId, 'In Progress');
    alert('Transit started! Deliver resources to citizen location.');
  };

  const handleMarkDelivered = (taskId) => {
    updateTaskStatus(taskId, 'Delivered', 'Delivered by Responder (Arjun)');
    alert('Task status marked as DELIVERED! Inventory is updated.');
  };

  return (
    <div className="space-y-6">
      {/* Role Navigation Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-wrap gap-2 justify-between items-center">
        <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <Truck className="text-teal-605" size={18} />
          <span>ResQLink First Responders Terminal (Volunteer: Arjun)</span>
        </h2>
        <div className="flex flex-wrap gap-1">
          {[
            { id: 'tasks', label: 'My Active Tasks' },
            { id: 'history', label: 'Completed Deliveries' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setVolTab(tab.id);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                volTab === tab.id 
                  ? 'bg-teal-500 text-slate-950 font-bold shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ----------------- TAB: MY ACTIVE TASKS ----------------- */}
      {volTab === 'tasks' && (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-base text-slate-800 mb-4 border-b border-slate-100 pb-3 flex items-center gap-2">
              <ClipboardList className="text-teal-605" size={18} />
              Assigned Field Actions Terminal
            </h3>

            {activeTask ? (
              <div className="space-y-4">
                {/* Task Details Info box */}
                <div className="bg-slate-50 p-4.5 rounded-xl border border-slate-200 space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-[9px] font-black tracking-wider bg-white text-slate-500 px-2.5 py-0.5 rounded border border-slate-200 uppercase">
                        TASK-5001 ({activeTask.id})
                      </span>
                      <h4 className="font-black text-sm text-slate-750 mt-2">Drop Location: {activeTask.location}</h4>
                    </div>
                    <span className={`text-[9px] uppercase font-bold border px-2 py-0.5 rounded ${
                      activeTask.priority === 'High' ? 'bg-red-50 text-red-655 border-red-200' : 'bg-teal-50 text-teal-655 border-teal-200'
                    }`}>
                      {activeTask.priority} Priority
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs mt-2 border-t border-slate-200 pt-3">
                    <div>
                      <span className="text-slate-400 block uppercase font-bold text-[9px] tracking-wide">Pickup Point</span>
                      <span className="text-slate-750 font-semibold mt-0.5 block">NGO Distribution Hub</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block uppercase font-bold text-[9px] tracking-wide">Relief Supply Load</span>
                      <span className="text-slate-750 font-semibold mt-0.5 block">{activeTask.quantity} {activeTask.helpType}</span>
                    </div>
                  </div>

                  <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-xs mt-2">
                    <span className="text-slate-500 font-bold block text-[10px] uppercase">Notes from Citizen ({activeTask.name}):</span>
                    <p className="text-slate-655 mt-1 italic font-medium">"{activeTask.description}"</p>
                  </div>
                </div>

                {/* Interactive Workflow Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  {(activeTask.status === 'Approved' || activeTask.status === 'Assigned') && (
                    <button
                      onClick={() => handleAcceptTask(activeTask.id)}
                      className="flex-1 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-2.5 px-4 rounded-xl text-xs transition-colors border border-teal-500/20 shadow-sm cursor-pointer"
                    >
                      Accept Task
                    </button>
                  )}

                  {activeTask.status === 'Accepted' && (
                    <button
                      onClick={() => handleStartDelivery(activeTask.id)}
                      className="flex-1 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-2.5 px-4 rounded-xl text-xs transition-colors border border-teal-500/20 shadow-sm cursor-pointer"
                    >
                      Start Delivery Run
                    </button>
                  )}

                  {activeTask.status === 'In Progress' && (
                    <button
                      onClick={() => handleMarkDelivered(activeTask.id)}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-colors shadow border border-emerald-500/30 cursor-pointer"
                    >
                      Mark as Delivered & Confirm Drop
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-12 border border-dashed border-slate-200 rounded-xl">
                <p className="text-xs text-slate-400 leading-relaxed font-medium">No active tasks assigned. Switch to NGO dashboard to approve and assign a task to Arjun first!</p>
              </div>
            )}
          </div>

          {/* Safety Protocols Info Box */}
          <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
            <h3 className="font-bold text-xs text-slate-700 border-b border-slate-100 pb-2 flex items-center gap-1.5 uppercase tracking-wider">
              <AlertCircle className="text-amber-600 font-bold" size={15} />
              Safety Protocols for First Responders
            </h3>
            <p className="text-xs text-slate-550 leading-relaxed mt-2 font-medium">Verify water depth before driving or crossing water logged zones. Keep coordinates synchronized with the NGO Dispatch Desk.</p>
          </div>
        </div>
      )}

      {/* ----------------- TAB: HISTORY ----------------- */}
      {volTab === 'history' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm max-w-2xl mx-auto">
          <h3 className="font-bold text-base text-slate-800 mb-4 border-b border-slate-100 pb-3 flex items-center gap-1.5">
            <Calendar size={18} className="text-teal-655" />
            My Completed Relief Deliveries
          </h3>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
            {completedTasks.length > 0 ? (
              completedTasks.map((task) => (
                <div key={task.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-700">Task completed: {task.id}</h4>
                    <p className="text-[10px] text-slate-500 mt-1 font-medium">Delivered {task.quantity} {task.helpType} to {task.location}</p>
                    <p className="text-[10px] text-teal-655 mt-1 font-bold font-mono">Proof: {task.proof}</p>
                  </div>
                  <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-250">
                    <CheckCircle size={10} /> Completed
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-12 border border-dashed border-slate-200 rounded-xl">
                <p className="text-xs text-slate-400 font-medium">No completed tasks logged yet.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
