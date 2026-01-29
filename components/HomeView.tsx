
import React from 'react';
import { MOCK_ARTS } from '../constants';
import { AppTab } from '../types';
import { ShieldCheck, ArrowUpRight, PlusCircle, ArrowRight, ExternalLink } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

interface HomeViewProps {
  onNavigate: (tab: AppTab) => void;
}

const data = [
  { name: 'Jan', val: 4000 },
  { name: 'Feb', val: 3000 },
  { name: 'Mar', val: 5000 },
  { name: 'Apr', val: 4500 },
  { name: 'May', val: 6000 },
  { name: 'Jun', val: 7500 },
];

const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const myCollection = MOCK_ARTS.filter(a => a.ownedFraction > 0);
  const portfolioTotal = 237500.00;

  const handleExternalNavigation = () => {
    window.open('https://fundodearte.com/artistas-acervo', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-500">
      {/* Portfolio Header */}
      <div className="space-y-1">
        <h1 className="text-3xl font-serif">Meus Ativos</h1>
        <p className="text-slate-500 text-sm">Resumo da sua custódia hoje</p>
      </div>

      {/* Summary Card */}
      <div className="bg-slate-900 rounded-[32px] p-6 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Patrimônio Total</p>
              <h2 className="text-3xl font-bold">R$ 237.500,00</h2>
            </div>
            <div className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
              <ArrowUpRight size={14} /> +12.4%
            </div>
          </div>
          
          <div className="h-16 w-full -mx-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area 
                  type="monotone" 
                  dataKey="val" 
                  stroke="#10b981" 
                  fillOpacity={1} 
                  fill="url(#colorVal)" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Background visual element */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-slate-800 rounded-full blur-3xl -mr-16 -mt-16 opacity-50"></div>
      </div>

      {/* My Collections Section */}
      <div className="space-y-4">
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <h3 className="text-xl font-serif">Minha Galeria</h3>
            <button 
              onClick={() => onNavigate(AppTab.MARKETPLACE)}
              className="text-slate-400 text-[10px] font-black tracking-widest uppercase hover:text-slate-900 transition-colors"
            >
              EXPLORAR TOKENIZADAS
            </button>
          </div>
          
          <button 
            onClick={handleExternalNavigation}
            className="w-full flex items-center justify-center gap-3 px-6 py-5 bg-slate-900 text-white rounded-[24px] hover:bg-slate-800 hover:shadow-lg active:scale-[0.98] transition-all group"
          >
            <span className="text-xs font-black uppercase tracking-[0.2em]">
              Ver Galeria Completa
            </span>
            <ExternalLink size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {myCollection.map((art) => (
            <div key={art.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-sm group-hover:shadow-lg transition-all">
                <img 
                  src={art.imageUrl} 
                  alt={art.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md p-1.5 rounded-full text-emerald-600 shadow-sm border border-emerald-100">
                  <ShieldCheck size={16} />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white text-[10px] font-bold uppercase tracking-wider mb-0.5">
                    {art.ownedFraction * 100}% de Posse
                  </p>
                  <p className="text-white text-xs truncate font-medium opacity-80">{art.title}</p>
                </div>
              </div>
            </div>
          ))}
          <button 
            onClick={() => onNavigate(AppTab.MARKETPLACE)}
            className="aspect-[3/4] rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-2 text-slate-400 hover:bg-slate-50 transition-colors"
          >
            <PlusCircle size={32} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Adicionar</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeView;
