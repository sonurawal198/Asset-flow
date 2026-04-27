import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { Search, History, CheckCircle, Clock } from 'lucide-react'; // Optional: npm install lucide-react

const AdminQueue = () => {
  const [tickets, setTickets] = useState([]);
  const [loadingId, setLoadingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showHistory, setShowHistory] = useState(false);

  // Fetch queue with optional search
  const fetchQueue = async (query = '') => {
    const endpoint = showHistory ? 'history/' : `mechanic-queue/?search=${query}`;
    try {
      const res = await api.get(endpoint);
      setTickets(res.data);
    } catch (err) {
      console.error("Error fetching data", err);
    }
  };

  useEffect(() => {
    fetchQueue(searchTerm);
  }, [showHistory]); // Refetch when toggling between Live Queue and History

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    fetchQueue(value);
  };

  const handleResolve = async (ticketId) => {
    setLoadingId(ticketId);
    try {
      await api.post(`resolve/${ticketId}/`);
      setTickets(tickets.filter(ticket => ticket.id !== ticketId));
    } catch (err) {
      alert("Failed to update status.");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-8">
      {/* --- HEADER SECTION --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
            {showHistory ? <History className="text-indigo-600" /> : <Clock className="text-orange-500" />}
            {showHistory ? 'Repair History' : 'Live Repair Queue'}
          </h1>
          <p className="text-slate-500">
            {showHistory ? 'View past completed repairs.' : 'Manage pending hardware issues.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowHistory(!showHistory)}
            className={`px-4 py-2 rounded-xl font-medium transition-all ${
              showHistory ? 'bg-slate-100 text-slate-700' : 'bg-indigo-50 text-indigo-700 border border-indigo-100'
            }`}
          >
            {showHistory ? 'View Live Queue' : 'View History Log'}
          </button>
        </div>
      </div>

      {/* --- SEARCH & FILTERS --- */}
      {!showHistory && (
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by asset name or serial number..." 
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>
      )}

      {/* --- TABLE SECTION --- */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-700">Asset Info</th>
              <th className="px-6 py-4 font-semibold text-slate-700">Issue Details</th>
              <th className="px-6 py-4 font-semibold text-slate-700">Reported</th>
              {!showHistory && <th className="px-6 py-4 font-semibold text-right text-slate-700">Action</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tickets.length > 0 ? (
              tickets.map(ticket => (
                <tr key={ticket.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900">{ticket.asset_name}</div>
                    <div className="text-xs text-slate-400 uppercase tracking-widest">Asset ID: #{ticket.asset}</div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-slate-600 text-sm italic italic">"{ticket.description}"</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {new Date(ticket.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  {!showHistory && (
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => handleResolve(ticket.id)}
                        disabled={loadingId === ticket.id}
                        className="inline-flex items-center gap-2 px-5 py-2 bg-emerald-600 text-white text-sm font-bold rounded-xl hover:bg-emerald-700 shadow-lg shadow-emerald-100 transition-all active:scale-95 disabled:opacity-50"
                      >
                        {loadingId === ticket.id ? 'Updating...' : <><CheckCircle size={16} /> Mark Fixed</>}
                      </button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="px-6 py-20 text-center">
                  <div className="text-slate-300 mb-2 font-medium text-xl">No records found</div>
                  <p className="text-slate-400">Try adjusting your search or check back later.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminQueue;