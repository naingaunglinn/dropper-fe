
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockAirdrops } from '../data/mockData';
import Badge from '../components/Badge';

const Detail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const airdrop = mockAirdrops.find(a => a.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!airdrop) {
    return (
      <div className="py-32 px-4 text-center">
        <h2 className="text-4xl font-black text-white mb-4 tracking-tighter">Airdrop Expired or Removed</h2>
        <p className="text-slate-400 mb-10 max-w-md mx-auto leading-relaxed">The project data you are looking for is no longer in our active database. It may have transitioned to an 'Ended' state.</p>
        <Link to="/airdrops" className="inline-block px-10 py-4 bg-blue-600 text-white font-black rounded-2xl shadow-2xl shadow-blue-600/20">Return to Directory</Link>
      </div>
    );
  }

  return (
    <div className="py-12 px-4 pb-32">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm font-bold text-slate-500 mb-10 overflow-x-auto whitespace-nowrap">
          <Link to="/" className="hover:text-blue-400 transition-colors uppercase tracking-widest">Home</Link>
          <span>/</span>
          <Link to="/airdrops" className="hover:text-blue-400 transition-colors uppercase tracking-widest">Airdrops</Link>
          <span>/</span>
          <span className="text-slate-300 uppercase tracking-widest truncate">{airdrop.name}</span>
        </nav>

        {/* Dynamic Header */}
        <div className="bg-slate-900/40 p-8 md:p-12 rounded-[40px] border border-slate-800/50 glass mb-12 shadow-2xl overflow-hidden relative group">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 blur-[120px] group-hover:bg-blue-500/10 transition-all duration-700"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-10 text-center md:text-left">
              <div className="relative">
                <img 
                  src={airdrop.logo} 
                  alt={airdrop.name} 
                  className="w-32 h-32 rounded-[32px] object-cover border-4 border-slate-800 shadow-2xl"
                />
                <div className="absolute -bottom-2 -right-2 p-2 bg-blue-600 rounded-2xl border-4 border-slate-950 shadow-xl">
                  <span className="text-lg">💎</span>
                </div>
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-4">
                  <h1 className="text-5xl font-black text-white tracking-tight">{airdrop.name}</h1>
                  <Badge type="status" value={airdrop.status} />
                </div>
                <div className="flex flex-wrap justify-center md:justify-start items-center gap-6 text-slate-400 font-bold">
                  <span className="flex items-center gap-2">
                    <span className="text-blue-400">#</span> {airdrop.category}
                  </span>
                  <span className="w-1.5 h-1.5 bg-slate-800 rounded-full hidden md:block"></span>
                  <span className="flex items-center gap-2">
                    <span className="text-slate-500">💰 Est. Reward:</span> 
                    <span className="text-emerald-400 text-lg font-black">{airdrop.reward}</span>
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <button className="flex-1 sm:flex-none px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl transition-all shadow-2xl shadow-blue-600/30 text-lg">
                Participate Now
              </button>
              <button className="flex-1 sm:flex-none p-5 bg-slate-800/80 hover:bg-slate-700 text-white rounded-2xl transition-all border border-slate-700 glass">
                <span className="text-xl">⭐</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Column */}
          <div className="lg:col-span-8 space-y-16">
            <section>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-xl shadow-inner">📄</div>
                <h2 className="text-3xl font-black text-white tracking-tight">Project Overview</h2>
              </div>
              <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed space-y-6 text-lg bg-slate-900/20 p-8 rounded-3xl border border-slate-800/50">
                <p>{airdrop.longDescription}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                  <div className="p-5 bg-slate-950/50 rounded-2xl border border-slate-800/50">
                    <h4 className="text-white font-bold mb-2">Why we like it</h4>
                    <p className="text-sm text-slate-400">Solid backing from Tier 1 VCs and a clear roadmap for token utility in a growing ecosystem.</p>
                  </div>
                  <div className="p-5 bg-slate-950/50 rounded-2xl border border-slate-800/50">
                    <h4 className="text-white font-bold mb-2">Potential Risk</h4>
                    <p className="text-sm text-slate-400">Complexity level is high; requires multiple bridge actions and sustained liquidity provision.</p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-xl shadow-inner">🎯</div>
                <h2 className="text-3xl font-black text-white tracking-tight">Step-by-Step Guide</h2>
              </div>
              <div className="relative space-y-8 pl-8 before:absolute before:left-3 before:top-4 before:bottom-4 before:w-0.5 before:bg-slate-800">
                {airdrop.howToParticipate.map((step, index) => (
                  <div key={index} className="group relative">
                    <div className="absolute -left-[31px] top-0 w-8 h-8 rounded-full bg-slate-950 border-4 border-slate-800 flex items-center justify-center group-hover:border-blue-500 group-hover:bg-blue-600 transition-all duration-500 z-10">
                      <span className="text-[10px] font-black text-white">{index + 1}</span>
                    </div>
                    <div className="bg-slate-900/40 p-6 md:p-8 rounded-3xl border border-slate-800/50 hover:border-blue-500/30 transition-all duration-500 glass">
                      <p className="text-slate-200 text-lg font-medium leading-relaxed group-hover:text-white transition-colors">
                        {step}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="sticky top-28 space-y-8">
              {/* Key Metrics */}
              <div className="bg-slate-900/40 p-8 rounded-[32px] border border-slate-800/50 glass shadow-2xl">
                <h3 className="text-xl font-black text-white mb-8 pb-4 border-b border-slate-800/50 uppercase tracking-widest text-sm">Opportunity Stats</h3>
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Time Left</p>
                      <p className="text-xl font-black text-white">~ {airdrop.endDate.split(',')[0]}</p>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-slate-800/50 flex items-center justify-center text-xl">⏳</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Raise</p>
                      <p className="text-xl font-black text-white">{airdrop.totalFundsRaised}</p>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-slate-800/50 flex items-center justify-center text-xl">🏦</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Entry Complexity</p>
                      <Badge type="difficulty" value={airdrop.difficulty} />
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-slate-800/50 flex items-center justify-center text-xl">🛡️</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Enrolled</p>
                      <p className="text-xl font-black text-white">{airdrop.participants}</p>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-slate-800/50 flex items-center justify-center text-xl">🔥</div>
                  </div>
                </div>
              </div>

              {/* Social Ecosystem */}
              <div className="bg-slate-900/40 p-8 rounded-[32px] border border-slate-800/50 glass shadow-2xl">
                <h3 className="text-xl font-black text-white mb-8 uppercase tracking-widest text-sm">Join Ecosystem</h3>
                <div className="space-y-3">
                  <a href={airdrop.socials.website} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-5 bg-slate-950/80 rounded-2xl border border-slate-800 hover:border-blue-500/50 hover:bg-blue-600/5 transition-all group">
                    <span className="text-slate-300 font-bold group-hover:text-white">Visit Website</span>
                    <span className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-xs group-hover:bg-blue-600 group-hover:translate-x-1 transition-all">↗</span>
                  </a>
                  <a href={airdrop.socials.twitter} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-5 bg-slate-950/80 rounded-2xl border border-slate-800 hover:border-blue-400/50 hover:bg-blue-400/5 transition-all group">
                    <span className="text-slate-300 font-bold group-hover:text-white">Follow X</span>
                    <span className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-xs group-hover:bg-blue-400 group-hover:translate-x-1 transition-all">↗</span>
                  </a>
                  <a href={airdrop.socials.discord} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-5 bg-slate-950/80 rounded-2xl border border-slate-800 hover:border-indigo-500/50 hover:bg-indigo-600/5 transition-all group">
                    <span className="text-slate-300 font-bold group-hover:text-white">Join Discord</span>
                    <span className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-xs group-hover:bg-indigo-600 group-hover:translate-x-1 transition-all">↗</span>
                  </a>
                </div>
              </div>

              {/* Alert Notice */}
              <div className="p-8 rounded-[32px] border-2 border-dashed border-slate-800 text-center bg-slate-950/20">
                 <p className="text-sm text-slate-500 font-medium">Updated 2 hours ago. <br /> <button className="text-blue-400 font-bold hover:underline mt-2">Request an Update</button></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detail;
