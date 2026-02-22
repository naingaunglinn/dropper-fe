
import React from 'react';
import { Link } from 'react-router-dom';
import { mockAirdrops } from '../data/mockData';
import AirdropCard from '../components/AirdropCard';

const Home: React.FC = () => {
  const featuredAirdrops = mockAirdrops.filter(a => a.featured).slice(0, 4);
  const latestAirdrops = [...mockAirdrops].reverse().slice(0, 8);

  return (
    <div className="relative pb-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-32 px-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[11px] font-black mb-8 tracking-widest uppercase shadow-2xl">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Alpha Release v2.0
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tight leading-[0.9]">
              Own the <br />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">Future of Yield.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Dropper aggregates the highest-signal opportunities in Web3. Don't just follow the crowd—be the first to know.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">
              <Link to="/airdrops" className="w-full sm:w-auto px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl transition-all shadow-2xl shadow-blue-600/30 text-lg hover:-translate-y-1">
                Start Farming Now
              </Link>
              <button className="w-full sm:w-auto px-10 py-5 bg-slate-900/80 hover:bg-slate-800 text-white font-black rounded-2xl transition-all border border-slate-700 glass text-lg">
                Documentation
              </button>
            </div>
          </div>

          {/* Creative Hero Graphic */}
          <div className="flex-1 relative hidden lg:block">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Floating Decorative Elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[100px] animate-pulse"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-[100px] animate-pulse delay-700"></div>
              
              <div className="relative z-10 glass rounded-[40px] p-8 border border-white/10 animate-float shadow-2xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-xl">✨</div>
                  <div>
                    <h4 className="font-bold text-white">Trending Opportunity</h4>
                    <p className="text-xs text-slate-500">2.4k people joined today</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-3/4 animate-pulse"></div>
                  </div>
                  <div className="h-3 w-2/3 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 w-1/2"></div>
                  </div>
                </div>
                <div className="mt-8 flex justify-between items-center">
                  <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-800 overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
                      </div>
                    ))}
                  </div>
                  <span className="text-blue-400 font-bold text-sm">Join zkSync Era →</span>
                </div>
              </div>

              {/* Back Card */}
              <div className="absolute -top-10 -left-10 z-0 glass rounded-[40px] p-8 border border-white/5 opacity-50 transform -rotate-6 w-full">
                <div className="h-4 w-1/3 bg-slate-800 rounded-full mb-4"></div>
                <div className="h-4 w-full bg-slate-800 rounded-full mb-2"></div>
                <div className="h-4 w-full bg-slate-800 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Ribbon */}
      <section className="py-12 border-y border-slate-800/50 bg-slate-900/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center md:text-left border-r border-slate-800/50 last:border-none">
            <h5 className="text-3xl font-black text-white">127</h5>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-1">Verified Drops</p>
          </div>
          <div className="text-center md:text-left border-r border-slate-800/50 last:border-none">
            <h5 className="text-3xl font-black text-white">$2.5B</h5>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-1">Total TVL Tracked</p>
          </div>
          <div className="text-center md:text-left border-r border-slate-800/50 last:border-none">
            <h5 className="text-3xl font-black text-white">45</h5>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-1">Upcoming TGEs</p>
          </div>
          <div className="text-center md:text-left border-r border-slate-800/50 last:border-none">
            <h5 className="text-3xl font-black text-white">24/7</h5>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-1">Live Monitoring</p>
          </div>
        </div>
      </section>

      {/* Featured Grid */}
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Popular Airdrops</h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Hand-picked by our research team. These projects show the highest potential for significant ecosystem rewards.
              </p>
            </div>
            <Link to="/airdrops" className="px-6 py-3 bg-slate-900/80 hover:bg-blue-600 text-white font-bold rounded-2xl transition-all border border-slate-800">
              View All 127 Drops
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredAirdrops.map(airdrop => (
              <AirdropCard key={airdrop.id} airdrop={airdrop} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Feed */}
      <section className="py-32 px-4 bg-slate-950/40 border-y border-slate-800/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">Latest Opportunities</h2>
            <p className="text-slate-400">Freshly added protocols and testnets updated in real-time.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {latestAirdrops.map(airdrop => (
              <AirdropCard key={airdrop.id} airdrop={airdrop} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pt-32 px-4">
        <div className="max-w-5xl mx-auto glass p-12 md:p-20 rounded-[48px] border border-blue-500/20 text-center relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/10 to-purple-600/10 opacity-50"></div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 relative z-10">Never miss a snapshot.</h2>
          <p className="text-slate-400 text-xl mb-12 relative z-10 max-w-2xl mx-auto">
            Join 50,000+ farmers receiving our weekly alpha report and real-time push alerts.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full sm:w-80 px-6 py-4 bg-slate-950/80 border border-slate-800 rounded-2xl text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="w-full sm:w-auto px-10 py-4 bg-white text-black font-black rounded-2xl transition-all hover:bg-blue-500 hover:text-white">
              Join Newsletter
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
