import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { Monitor, Mouse, Laptop, AlertCircle, CheckCircle, Plus } from 'lucide-react';
import ReportModal from '../components/ReportModal';
import AddAssetModal from '../components/AddAssetModal'; // You will create this next

const Dashboard = () => {
  const [assets, setAssets] = useState([]);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Fetch only assets assigned to the logged-in user
  const fetchAssets = () => {
    api.get('my-assets/')
      .then(res => setAssets(res.data))
      .catch(err => console.error("Error fetching assets:", err));
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  const getIcon = (category) => {
    switch (category?.toUpperCase()) {
      case 'LAPTOP': return <Laptop size={24} />;
      case 'SCREEN': return <Monitor size={24} />;
      default: return <Mouse size={24} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        
        {/* --- HEADER --- */}
        <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">My Workspace</h1>
            <p className="text-slate-500 mt-1">Manage your gear or register new equipment.</p>
          </div>
          
          {/* New Add Asset Button */}
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 active:scale-95"
          >
            <Plus size={20} />
            <span>Add New Asset</span>
          </button>
        </header>

        {/* --- ASSET GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {assets.length > 0 ? (
            assets.map((asset) => (
              <div 
                key={asset.id} 
                className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
              >
                <div className={`absolute top-0 left-0 w-full h-1.5 ${asset.is_faulty ? 'bg-red-500' : 'bg-emerald-500'}`} />

                <div className="flex items-start justify-between mb-6">
                  <div className={`p-3 rounded-2xl ${asset.is_faulty ? 'bg-red-50 text-red-600' : 'bg-indigo-50 text-indigo-600'}`}>
                    {getIcon(asset.category)}
                  </div>
                  <span className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full ${
                    asset.is_faulty ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {asset.is_faulty ? <AlertCircle size={14}/> : <CheckCircle size={14}/>}
                    {asset.is_faulty ? 'Issue Reported' : 'Working'}
                  </span>
                </div>

                <div className="mb-8">
                  <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{asset.name}</h3>
                  <p className="text-slate-400 text-sm font-mono mt-1 bg-slate-50 inline-block px-2 py-0.5 rounded">
                    SN: {asset.serial_number || 'N/A'}
                  </p>
                </div>
                
                <button 
                  onClick={() => setSelectedAsset(asset)}
                  disabled={asset.is_faulty}
                  className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold transition-all ${
                    asset.is_faulty 
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                    : 'bg-slate-900 text-white hover:bg-slate-800 active:scale-95 shadow-lg shadow-slate-200'
                  }`}
                >
                  {asset.is_faulty ? 'Under Review' : 'Report Hardware Issue'}
                </button>
              </div>
            ))
          ) : (
            <div className="col-span-full py-24 text-center bg-white border-2 border-dashed border-slate-200 rounded-[2rem]">
              <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Monitor className="text-slate-300" size={32} />
              </div>
              <p className="text-slate-500 font-bold text-lg">No equipment found</p>
              <p className="text-slate-400 text-sm mt-1">Click "Add New Asset" to register your hardware.</p>
            </div>
          )}
        </div>

        {/* --- MODALS --- */}
        
        {/* Report Issue Modal */}
        {selectedAsset && (
          <ReportModal 
            assetId={selectedAsset.id} 
            assetName={selectedAsset.name} 
            onClose={() => setSelectedAsset(null)}
            onSuccess={fetchAssets}
          />
        )}

        {/* New Add Asset Modal */}
        {isAddModalOpen && (
          <AddAssetModal 
            onClose={() => setIsAddModalOpen(false)}
            onSuccess={fetchAssets}
          />
        )}

      </div>
    </div>
  );
};

export default Dashboard;