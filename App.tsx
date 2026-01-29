
import React, { useState } from 'react';
import { AppTab } from './types';
import { LayoutGrid, Store, Repeat, Wallet as WalletIcon } from 'lucide-react';
import HomeView from './components/HomeView';
import MarketplaceView from './components/MarketplaceView';
import TradingView from './components/TradingView';
import WalletView from './components/WalletView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);

  const renderView = () => {
    switch (activeTab) {
      case AppTab.HOME: return <HomeView onNavigate={setActiveTab} />;
      case AppTab.MARKETPLACE: return <MarketplaceView />;
      case AppTab.TRADING: return <TradingView />;
      case AppTab.WALLET: return <WalletView />;
      default: return <HomeView onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F8F9FA] pb-24 text-slate-900">
      {/* Dynamic View Content */}
      <main className="flex-1 w-full max-w-lg mx-auto overflow-x-hidden">
        {renderView()}
      </main>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 px-6 py-4 z-40">
        <div className="max-w-lg mx-auto flex justify-between items-center">
          <TabButton 
            active={activeTab === AppTab.HOME} 
            onClick={() => setActiveTab(AppTab.HOME)}
            icon={<LayoutGrid size={24} />}
            label="Home"
          />
          <TabButton 
            active={activeTab === AppTab.MARKETPLACE} 
            onClick={() => setActiveTab(AppTab.MARKETPLACE)}
            icon={<Store size={24} />}
            label="Fundo"
          />
          <TabButton 
            active={activeTab === AppTab.TRADING} 
            onClick={() => setActiveTab(AppTab.TRADING)}
            icon={<Repeat size={24} />}
            label="Trading"
          />
          <TabButton 
            active={activeTab === AppTab.WALLET} 
            onClick={() => setActiveTab(AppTab.WALLET)}
            icon={<WalletIcon size={24} />}
            label="Wallet"
          />
        </div>
      </nav>
    </div>
  );
};

interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

const TabButton: React.FC<TabButtonProps> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all duration-300 ${
      active ? 'text-slate-900 scale-110' : 'text-slate-400'
    }`}
  >
    <div className={`${active ? 'bg-slate-100 p-2 rounded-xl' : ''}`}>
      {icon}
    </div>
    <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
  </button>
);

export default App;
