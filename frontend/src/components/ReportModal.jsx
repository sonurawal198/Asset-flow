import React, { useState } from 'react';
import api from '../api/axios';

const ReportModal = ({ assetId, assetName, onClose, onSuccess }) => {
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('report-issue/', {
        asset: assetId,
        description: description
      });
      onSuccess(); // Refresh the list
      onClose();   // Close modal
    } catch (err) {
      alert("Failed to submit report.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
        <h2 className="text-xl font-bold mb-2">Report Issue: {assetName}</h2>
        <p className="text-slate-500 text-sm mb-6">Describe what's wrong so the mechanic knows what to bring.</p>
        
        <form onSubmit={handleSubmit}>
          <textarea
            required
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all h-32"
            placeholder="E.g. Screen flickering or mouse wheel not clicking..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          
          <div className="flex gap-3 mt-6">
            <button 
              type="button" 
              onClick={onClose}
              className="flex-1 py-2 text-slate-600 font-medium hover:bg-slate-100 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={loading}
              className="flex-1 py-2 bg-red-600 text-white font-medium rounded-xl hover:bg-red-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Submit Report'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportModal;