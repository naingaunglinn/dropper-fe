
import React from 'react';
import { AirdropStatus, Difficulty } from '../types';

interface BadgeProps {
  type: 'status' | 'difficulty';
  value: string;
}

const Badge: React.FC<BadgeProps> = ({ type, value }) => {
  const getStyles = () => {
    if (type === 'status') {
      switch (value) {
        case AirdropStatus.ACTIVE:
          return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
        case AirdropStatus.UPCOMING:
          return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
        case AirdropStatus.ENDED:
          return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
        default:
          return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
      }
    } else {
      switch (value) {
        case Difficulty.EASY:
          return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
        case Difficulty.MEDIUM:
          return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
        case Difficulty.HARD:
          return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
        default:
          return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
      }
    }
  };

  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getStyles()}`}>
      {value}
    </span>
  );
};

export default Badge;
