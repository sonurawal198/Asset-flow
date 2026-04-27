import React, { useState } from 'react';
import api from '../api/axios';

const AddAssetModal = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({ name: '', category: 'LAPTOP', serial_number: '' });

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await api.post('my-assets/', formData);
    onSuccess();
    onClose();
  } catch (err) {
    if (err.response && err.response.status === 400) {
      // Check if it's specifically a unique constraint error
      const errorMsg = err.response.data.serial_number 
        ? "This Serial Number is already assigned to someone else!" 
        : "Please check your inputs and try again.";
      alert(errorMsg);
    } else {
      alert("Server error. Please try again later.");
    }
  }
};
  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl">
        <h2 className="text-2xl font-bold mb-6">Register New Asset</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Asset Name</label>
            <input 
              required
              className="w-full p-3 bg-slate-50 border rounded-xl"
              placeholder="e.g. Dell Latitude 5420"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Category</label>
            <select 
              className="w-full p-3 bg-slate-50 border rounded-xl"
              onChange={(e) => setFormData({...formData, category: e.target.value})}
            >
              <option value="LAPTOP">Laptop</option>
              <option value="SCREEN">Screen/Monitor</option>
              <option value="MOUSE">Mouse/Keyboard</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Serial Number</label>
            <input 
              required
              className="w-full p-3 bg-slate-50 border rounded-xl font-mono"
              placeholder="Found on the bottom of device"
              onChange={(e) => setFormData({...formData, serial_number: e.target.value})}
            />
          </div>
          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 py-3 font-bold text-slate-500">Cancel</button>
            <button type="submit" className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold">Save Asset</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAssetModal;