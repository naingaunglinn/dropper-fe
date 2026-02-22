
import React, { useState, useMemo } from 'react';
import { mockAirdrops } from '../data/mockData';
import AirdropCard from '../components/AirdropCard';
import { AirdropStatus } from '../types';

const Categories = ['All', 'DeFi', 'NFT', 'Layer 2', 'Infrastructure'];
const Statuses = ['All', AirdropStatus.ACTIVE, AirdropStatus.UPCOMING, AirdropStatus.ENDED];

const Airdrops: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const filteredAirdrops = useMemo(() => {
    return mockAirdrops.filter(airdrop => {
      const matchesSearch = airdrop.name.toLowerCase().includes(search.toLowerCase()) || 
                            airdrop.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || airdrop.category === selectedCategory;
      const matchesStatus = selectedStatus === 'All' || airdrop.status === selectedStatus;
      
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [search, selectedCategory, selectedStatus]);

  return (
    <div className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-extrabold text-white mb-4">Available Airdrops</h1>
          <p className="text-slate-400 max-w-2xl">
            Browse our complete database of verified cryptocurrency airdrops. Use filters to find the best opportunities for your portfolio.
          </p>
        </header>

        {/* Filters & Search */}
        <div className="bg-slate-900/30 p-6 rounded-3xl border border-slate-800/50 glass mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-5">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 px-1">Search</label>
              <div className="relative">
                <input 
                  type="text"
                  placeholder="Search by name or description..."
                  className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            
            <div className="lg:col-span-4">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 px-1">Category</label>
              <div className="flex flex-wrap gap-2">
                {Categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                      selectedCategory === cat 
                        ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/20' 
                        : 'bg-slate-950/50 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 px-1">Status</label>
              <div className="flex flex-wrap gap-2">
                {Statuses.map(stat => (
                  <button
                    key={stat}
                    onClick={() => setSelectedStatus(stat)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                      selectedStatus === stat 
                        ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/20' 
                        : 'bg-slate-950/50 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200'
                    }`}
                  >
                    {stat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between mb-8 px-2">
          <p className="text-slate-400 font-medium">
            <span className="text-white font-bold">{filteredAirdrops.length}</span> opportunities found
          </p>
          <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">
            Sort by: <span className="text-blue-400 cursor-pointer">Recently Added</span>
          </div>
        </div>

        {/* Results Grid */}
        {filteredAirdrops.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredAirdrops.map(airdrop => (
              <AirdropCard key={airdrop.id} airdrop={airdrop} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-slate-900/20 rounded-3xl border border-slate-800/50 border-dashed">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-white mb-2">No results found</h3>
            <p className="text-slate-400">Try adjusting your search or filters to find what you're looking for.</p>
            <button 
              onClick={() => {setSearch(''); setSelectedCategory('All'); setSelectedStatus('All');}}
              className="mt-6 text-blue-400 font-bold hover:text-blue-300 transition-colors"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Airdrops;
