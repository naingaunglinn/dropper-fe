
import React from 'react';
import { Link } from 'react-router-dom';
import { Airdrop } from '../types';
import Badge from './Badge';

interface AirdropCardProps {
  airdrop: Airdrop;
}

const AirdropCard: React.FC<AirdropCardProps> = ({ airdrop }) => {
  return (
    <div className="group relative flex flex-col h-full bg-slate-900/40 rounded-3xl border border-slate-800/80 transition-all duration-500 glow-hover overflow-hidden glass">
      {/* Featured Ribbon - Refined */}
      {airdrop.featured && (
        <div className="absolute top-4 -right-12 rotate-45 bg-gradient-to-r from-orange-400 to-orange-600 text-white text-[10px] font-black py-1.5 px-14 shadow-xl z-20 uppercase tracking-tighter">
          Featured
        </div>
      )}

      <div className="p-6 flex-1 flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img 
                src={airdrop.logo} 
                alt={airdrop.name} 
                className="w-14 h-14 rounded-2xl object-cover border border-slate-700/50 p-1 bg-slate-950/50"
              />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-slate-950 rounded-full"></div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors leading-tight">
                {airdrop.name}
              </h3>
              <p className="text-xs font-semibold text-blue-500/80 uppercase tracking-wide mt-0.5">{airdrop.category}</p>
            </div>
          </div>
          <Badge type="status" value={airdrop.status} />
        </div>

        {/* Body */}
        <p className="text-sm text-slate-400 leading-relaxed mb-6 line-clamp-2">
          {airdrop.description}
        </p>

        {/* Data Grid - High Density (Image 2 style) */}
        <div className="mt-auto pt-6 border-t border-slate-800/60 grid grid-cols-2 gap-x-4 gap-y-5">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
              💰 Reward
            </span>
            <span className="text-sm font-bold text-slate-100">{airdrop.reward}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
              🗓️ Deadline
            </span>
            <span className="text-sm font-bold text-slate-100">{airdrop.endDate}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
              ⚖️ Difficulty
            </span>
            <Badge type="difficulty" value={airdrop.difficulty} />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
              👥 Users
            </span>
            <span className="text-sm font-bold text-slate-100">{airdrop.participants}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 bg-slate-950/40 border-t border-slate-800/50">
        <Link 
          to={`/airdrops/${airdrop.slug}`}
          className="flex items-center justify-center w-full py-3 rounded-2xl bg-white/5 hover:bg-blue-600 text-slate-200 hover:text-white font-bold text-sm transition-all border border-white/5 hover:border-blue-500 shadow-inner"
        >
          View Full Guide
        </Link>
      </div>
    </div>
  );
};

export default AirdropCard;
