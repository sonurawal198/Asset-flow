import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { Wrench, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

const AdminDashboard = () => {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    api.get('admin/all-reports/') // We'll map this URL next
      .then(res => setReports(res.data))
      .catch(err => console.error("Admin Access Denied", err));
  }, []);

  // Filter for unresolved reports
  const activeReports = reports.filter(r => !r.is_resolved);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* --- DYNAMIC URGENT STRIP --- */}
      {activeReports.length >= 5 && (
        <div className="bg-red-600 text-white py-3 px-4 flex items-center justify-center gap-3 animate-pulse">
          <AlertTriangle size={20} />
          <span className="font-bold uppercase tracking-wide">
            High Priority: {activeReports.length} Active Issues. Call Mechanic Immediately!
          </span>
          <Wrench size={20} />
        </div>
      )}

      <div className="max-w-6xl mx-auto p-8">
        <header className="mb-8">
          <h1 className="text-3xl font-black text-slate-900">Admin Command Center</h1>
          <p className="text-slate-500">Overview of all hardware issues across the company.</p>
        </header>

        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-400 text-xs uppercase font-bold">
              <tr>
                <th className="px-6 py-4">Asset</th>
                <th className="px-6 py-4">Reported By</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-700">{report.asset_name}</td>
                  <td className="px-6 py-4 text-slate-500">{report.reporter_name}</td>
                  <td className="px-6 py-4 text-slate-600 max-w-xs truncate">{report.description}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                      report.is_resolved ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {report.is_resolved ? <CheckCircle size={12}/> : <Clock size={12}/>}
                      {report.is_resolved ? 'Fixed' : 'Pending'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-indigo-600 font-bold text-sm hover:underline">
                      Mark Resolved
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {reports.length === 0 && (
            <div className="py-20 text-center text-slate-400">
              No reports submitted yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;