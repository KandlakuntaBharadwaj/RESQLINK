import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Users, Package, Clock, CheckCircle2, Clipboard, 
  UserPlus, Info, Check, ShieldCheck
} from 'lucide-react';

export default function NgoDashboard() {
  const { 
    requests, inventory, volunteers, approveRequest, assignVolunteerToRequest, 
    updateStock, addInventoryItem 
  } = useApp();

  // NGO navigation tabs - default is 'requests'
  const [ngoTab, setNgoTab] = useState('requests'); // 'requests' | 'inventory' | 'volunteers'

  // Selected Request for detailed assignment overlay
  const [selectedReq, setSelectedReq] = useState(null);

  // Edit stock state
  const [editingItem, setEditingItem] = useState(null); // resource name
  const [editAvail, setEditAvail] = useState(0);
  const [editReq, setEditReq] = useState(0);

  // New inventory form state
  const [newResourceName, setNewResourceName] = useState('');
  const [newResourceAvail, setNewResourceAvail] = useState(0);
  const [newResourceReq, setNewResourceReq] = useState(0);
  const [newResourceUnit, setNewResourceUnit] = useState('pcs');

  // NGO statistics calculations
  const pendingRequests = requests.filter(r => r.status === 'Pending');

  const handleEditStockSubmit = (e) => {
    e.preventDefault();
    if (!editingItem) return;
    updateStock(editingItem, editAvail, editReq);
    setEditingItem(null);
    alert('Inventory Stock Level updated successfully.');
  };

  const handleAddNewItem = (e) => {
    e.preventDefault();
    if (!newResourceName) return;
    addInventoryItem(newResourceName, newResourceAvail, newResourceReq, newResourceUnit);
    setNewResourceName('');
    setNewResourceAvail(0);
    setNewResourceReq(0);
    alert('New Resource registered to NGO warehouse inventory.');
  };

  const handleAssignClick = (req, volunteerName) => {
    assignVolunteerToRequest(req.id, volunteerName);
    setSelectedReq(null);
    alert(`Task assigned to ${volunteerName}!`);
  };

  return (
    <div className="space-y-6">
      {/* Role Navigation Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-wrap gap-2 justify-between items-center">
        <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <Package className="text-teal-600" size={18} />
          <span>NGO Relief Coordination Hub</span>
        </h2>
        <div className="flex flex-wrap gap-1">
          {[
            { id: 'requests', label: 'Requests Inbox' },
            { id: 'inventory', label: 'Warehouse Inventory' },
            { id: 'volunteers', label: 'Field Responders' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setNgoTab(tab.id);
                setSelectedReq(null);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                ngoTab === tab.id 
                  ? 'bg-teal-500 text-slate-950 font-bold shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ----------------- TAB: REQUESTS INBOX ----------------- */}
      {ngoTab === 'requests' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Incoming List (2/3 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-base text-slate-800 mb-4 border-b border-slate-100 pb-3 flex items-center justify-between">
                <span>Incoming Emergency Requests Inbox</span>
                <span className="text-xs text-slate-500 font-normal">Pending review: {pendingRequests.length}</span>
              </h3>

              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                {requests.length > 0 ? (
                  requests.map((req) => (
                    <div 
                      key={req.id} 
                      className={`bg-slate-50 p-4.5 rounded-xl border transition-all ${
                        selectedReq?.id === req.id 
                          ? 'border-teal-500 shadow-sm shadow-teal-500/5' 
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold bg-white text-slate-500 px-2 py-0.5 rounded border border-slate-200">
                              {req.id}
                            </span>
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded border uppercase ${
                              req.priority === 'High' 
                                ? 'bg-red-50 text-red-655 border-red-200' 
                                : 'bg-teal-50 text-teal-655 border-teal-200'
                            }`}>
                              {req.priority} Priority
                            </span>
                          </div>
                          
                          <h4 className="font-bold text-xs text-slate-705 mt-3">
                            Citizen: <strong className="text-slate-800">{req.name}</strong> • Location: <strong className="text-slate-700">{req.location}</strong>
                          </h4>
                          <p className="text-xs text-slate-500 mt-1">Requested supply: <strong className="text-teal-600">{req.quantity} {req.helpType}</strong></p>
                        </div>
                        
                        <span className={`text-[10.5px] font-bold px-2.5 py-0.5 rounded-full border ${
                          req.status === 'Pending' 
                            ? 'bg-amber-50 text-amber-700 border-amber-200' 
                            : req.status === 'Approved'
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : req.status === 'In Progress'
                                ? 'bg-purple-50 text-purple-700 border-purple-200'
                                : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        }`}>
                          {req.status}
                        </span>
                      </div>

                      {/* Description Box */}
                      <p className="text-xs text-slate-655 italic mt-3 bg-white p-2.5 rounded-lg border border-slate-200/80 font-medium">
                        "{req.description}"
                      </p>

                      {/* Action buttons */}
                      <div className="mt-4 pt-3.5 border-t border-slate-200 flex justify-between items-center gap-3">
                        {req.status === 'Pending' && (
                          <div className="flex gap-2 w-full">
                            <button
                              onClick={() => {
                                approveRequest(req.id);
                                alert(`Request approved! Match it to a volunteer.`);
                              }}
                              className="flex-1 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-1.5 px-3 rounded-lg text-xs transition-colors border border-teal-500/20 cursor-pointer"
                            >
                              Approve Request
                            </button>
                            <button
                              onClick={() => alert('Request rejected.')}
                              className="bg-slate-100 hover:bg-slate-200 text-slate-500 py-1.5 px-3 rounded-lg text-xs border border-slate-250 cursor-pointer"
                            >
                              Reject
                            </button>
                          </div>
                        )}

                        {req.status === 'Approved' && (
                          <button
                            onClick={() => setSelectedReq(req)}
                            className="w-full flex items-center justify-center gap-1.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-2 px-4 rounded-lg text-xs transition-colors shadow border border-teal-500/20 cursor-pointer"
                          >
                            <UserPlus size={14} />
                            <span>Match & Assign Volunteer</span>
                          </button>
                        )}

                        {req.status === 'In Progress' && (
                          <div className="text-xs text-slate-500 flex justify-between w-full items-center font-medium">
                            <span>Field responder: <strong className="text-slate-700">{req.volunteer}</strong></span>
                            <span className="text-purple-600 font-bold">In Transit</span>
                          </div>
                        )}

                        {req.status === 'Delivered' && (
                          <div className="text-xs text-slate-500 flex justify-between w-full items-center">
                            <span className="flex items-center gap-1 text-emerald-600 font-bold">
                              <CheckCircle2 size={13} /> Delivered
                            </span>
                            <span>Proof of Delivery: <strong className="text-slate-700">{req.proof}</strong></span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 border border-dashed border-slate-200 rounded-xl">
                    <p className="text-xs text-slate-400 font-medium">No help requests logged in the database.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Volunteer Assignment Side Panel (1/3 col) */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm sticky top-6">
              <h3 className="font-bold text-base text-slate-800 mb-4 border-b border-slate-100 pb-3">
                Responders Matching Console
              </h3>
              {selectedReq ? (
                <div className="space-y-4">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
                    <span className="text-slate-400 block uppercase font-bold text-[9px] tracking-wider">Assigned Task</span>
                    <strong className="text-slate-700 block mt-1">{selectedReq.id} • {selectedReq.helpType}</strong>
                    <span className="text-slate-500 block mt-1 font-medium">Delivery address: {selectedReq.location}</span>
                  </div>

                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mt-4 block">Nearby Available Volunteers</h4>
                  
                  <div className="space-y-2.5 max-h-[300px] overflow-y-auto">
                    {volunteers.map((vol, idx) => (
                      <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex flex-col justify-between gap-3">
                        <div className="flex justify-between items-start text-xs">
                          <div>
                            <strong className="text-slate-700">{vol.name}</strong>
                            <span className="text-slate-500 block font-medium">Distance: {vol.distance}</span>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            vol.status === 'Available' 
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-250' 
                              : 'bg-purple-55 text-purple-700 border border-purple-255'
                          }`}>
                            {vol.status}
                          </span>
                        </div>

                        {vol.status === 'Available' ? (
                          <button
                            onClick={() => handleAssignClick(selectedReq, vol.name)}
                            className="w-full bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-1.5 rounded-lg text-[10px] transition-colors border border-teal-500/20 cursor-pointer"
                          >
                            Assign Responders
                          </button>
                        ) : (
                          <button
                            disabled
                            className="w-full bg-slate-100 text-slate-400 font-bold py-1.5 rounded-lg text-[10px] cursor-not-allowed border border-slate-200"
                          >
                            Engaged
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  <p className="text-xs text-slate-400 leading-relaxed px-4 font-medium">Select "Match & Assign Volunteer" on any approved request in the inbox to allocate emergency supplies.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ----------------- TAB: INVENTORY ----------------- */}
      {ngoTab === 'inventory' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Inventory Table */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-base text-slate-800 mb-4 border-b border-slate-100 pb-3">
              Warehouse Inventory Control
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 text-[10px] uppercase font-bold tracking-wider">
                    <th className="pb-3">Supply Resource</th>
                    <th className="pb-3">Available Stock</th>
                    <th className="pb-3">Required Minimum</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {inventory.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50">
                      <td className="py-4 font-bold text-slate-700">{item.resource}</td>
                      <td className="py-4 text-slate-655 font-medium">{item.available} {item.unit}</td>
                      <td className="py-4 text-slate-655 font-medium">{item.required} {item.unit}</td>
                      <td className="py-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          item.status === 'Available' 
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                            : 'bg-red-50 text-red-700 border border-red-200'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="py-4 text-right">
                        <button
                          onClick={() => {
                            setEditingItem(item.resource);
                            setEditAvail(item.available);
                            setEditReq(item.required);
                          }}
                          className="text-teal-655 hover:text-teal-700 font-bold hover:underline cursor-pointer"
                        >
                          Modify Stock
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Modify Stock & Register New Supply forms */}
          <div className="lg:col-span-1 space-y-6">
            {/* Edit Stock Form */}
            {editingItem && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-xs text-slate-750 border-b border-slate-100 pb-2.5 mb-4 uppercase tracking-wider">
                  Update Supply Stock
                </h3>
                <form onSubmit={handleEditStockSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] text-slate-550 uppercase font-bold mb-1">Resource Name</label>
                    <input 
                      type="text" 
                      value={editingItem} 
                      disabled
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-500 cursor-not-allowed font-medium"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] text-slate-550 uppercase font-bold mb-1">Stock Level</label>
                      <input 
                        type="number" 
                        value={editAvail} 
                        onChange={(e) => setEditAvail(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-550 uppercase font-bold mb-1">Target Limit</label>
                      <input 
                        type="number" 
                        value={editReq} 
                        onChange={(e) => setEditReq(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 focus:outline-none"
                        required
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="flex-1 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-2 rounded-lg text-xs transition-colors cursor-pointer"
                    >
                      Save Stock
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingItem(null)}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-500 py-2 px-3 rounded-lg text-xs cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Add New Resource Form */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-xs text-slate-750 border-b border-slate-100 pb-2.5 mb-4 uppercase tracking-wider">
                Register New Stock Item
              </h3>
              <form onSubmit={handleAddNewItem} className="space-y-4">
                <div>
                  <label className="block text-[10px] text-slate-550 uppercase font-bold mb-1">Supply Name</label>
                  <input 
                    type="text" 
                    value={newResourceName} 
                    onChange={(e) => setNewResourceName(e.target.value)}
                    placeholder="e.g. Life Jackets"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 focus:outline-none"
                    required
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[10px] text-slate-550 uppercase font-bold mb-1">Stock</label>
                    <input 
                      type="number" 
                      value={newResourceAvail} 
                      onChange={(e) => setNewResourceAvail(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2 py-2 text-xs text-slate-700 focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-550 uppercase font-bold mb-1">Target</label>
                    <input 
                      type="number" 
                      value={newResourceReq} 
                      onChange={(e) => setNewResourceReq(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2 py-2 text-xs text-slate-700 focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-550 uppercase font-bold mb-1">Unit</label>
                    <input 
                      type="text" 
                      value={newResourceUnit} 
                      onChange={(e) => setNewResourceUnit(e.target.value)}
                      placeholder="pcs"
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2 py-2 text-xs text-slate-700 focus:outline-none"
                      required
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-2 rounded-lg text-xs transition-colors border border-teal-500/20 cursor-pointer"
                >
                  Register Item
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ----------------- TAB: VOLUNTEERS ----------------- */}
      {ngoTab === 'volunteers' && (
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
          <h3 className="font-bold text-base text-slate-800 mb-4 border-b border-slate-100 pb-3">
            Active Responders Directory
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {volunteers.map((vol, idx) => (
              <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-700">{vol.name}</h4>
                  <p className="text-[10.5px] text-slate-500 mt-1 font-medium font-mono">Distance: {vol.distance} • Contact: {vol.phone}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10.5px] font-bold ${
                  vol.status === 'Available' 
                    ? 'bg-emerald-50 text-emerald-750 border border-emerald-200' 
                    : 'bg-purple-55 text-purple-700 border border-purple-200'
                }`}>
                  {vol.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
