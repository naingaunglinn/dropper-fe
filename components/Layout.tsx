
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 glass border-b border-slate-800/50 px-4 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-blue-600/20">
            D
          </div>
          <span className="text-xl font-extrabold tracking-tight text-white">Dropper</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className={`text-sm font-medium transition-colors ${isActive('/') ? 'text-blue-400' : 'text-slate-400 hover:text-white'}`}>Home</Link>
          <Link to="/airdrops" className={`text-sm font-medium transition-colors ${isActive('/airdrops') ? 'text-blue-400' : 'text-slate-400 hover:text-white'}`}>Airdrops</Link>
          <button className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Guides</button>
          <button className="text-sm font-medium text-slate-400 hover:text-white transition-colors">About</button>
        </div>

        <Link to="/connect" className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-blue-600/20">
          Connect Wallet
        </Link>
      </div>
    </nav>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
             <Link to="/" className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white">D</div>
                <span className="text-xl font-extrabold tracking-tight text-white">Dropper</span>
              </Link>
              <p className="text-slate-400 text-sm max-w-sm mb-6">
                The leading platform for discovering and tracking premium cryptocurrency airdrops. We simplify the complexities of Web3 opportunities.
              </p>
              <div className="flex gap-4">
                {/* Social icons placeholder */}
                <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 cursor-pointer hover:text-white hover:border-slate-600 transition-all">TW</div>
                <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 cursor-pointer hover:text-white hover:border-slate-600 transition-all">DS</div>
                <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 cursor-pointer hover:text-white hover:border-slate-600 transition-all">TG</div>
              </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Platform</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link to="/airdrops" className="hover:text-blue-400 transition-colors">All Airdrops</Link></li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Popular Opportunities</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Upcoming Launches</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Step-by-Step Guides</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Help Center</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Contact Us</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Terms of Service</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Privacy Policy</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-900 flex flex-col md:row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs">© 2025 Dropper Hub. All rights reserved.</p>
          <p className="text-slate-500 text-xs italic">Disclaimer: Airdrops are high-risk. Always DYOR.</p>
        </div>
      </div>
    </footer>
  );
};

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
