
import React, { useState, useEffect } from 'react';
import { MOCK_ARTS } from '../constants';
import { ArrowRightLeft, TrendingDown, Heart, X as XIcon, RefreshCw, CheckCircle2, Sparkles } from 'lucide-react';

type NotificationType = 'match' | 'accepted' | 'none';

const TradingView: React.FC = () => {
  const [mode, setMode] = useState<'sell' | 'swap'>('sell');
  const [sellAmount, setSellAmount] = useState(50);
  const [currentSwapIndex, setCurrentSwapIndex] = useState(0);
  const [notification, setNotification] = useState<{ type: NotificationType; message: string }>({ type: 'none', message: '' });
  const [isExiting, setIsExiting] = useState(false);

  const ownedArt = MOCK_ARTS.filter(a => a.ownedFraction > 0)[0];
  const swapOptions = MOCK_ARTS.filter(a => a.id !== ownedArt.id);

  const showNotification = (type: NotificationType, message: string) => {
    setIsExiting(false);
    setNotification({ type, message });
    
    // Timer para iniciar a saída
    setTimeout(() => {
      setIsExiting(true);
      // Timer para limpar o estado após a animação de saída
      setTimeout(() => {
        setNotification({ type: 'none', message: '' });
        setIsExiting(false);
      }, 400); 
    }, 3000);
  };

  const handleLike = () => {
    const isMatch = Math.random() > 0.3;
    if (isMatch) {
      showNotification('match', 'Troca Compatível Encontrada!');
    } else {
      showNotification('accepted', 'Proposta enviada com sucesso');
    }
    nextCard();
  };

  const nextCard = () => {
    setCurrentSwapIndex((prev) => (prev + 1) % swapOptions.length);
  };

  const handleRefresh = () => {
    nextCard();
    if (Math.random() > 0.5) {
      setTimeout(() => {
        showNotification('accepted', 'Novas ofertas compatíveis carregadas');
      }, 500);
    }
  };

  return (
    <div className="p-6 space-y-8 animate-in slide-in-from-bottom duration-500 relative">
      {/* Enhanced Floating Notification with Smooth Transitions */}
      {notification.type !== 'none' && (
        <div className={`
          fixed top-24 left-1/2 -translate-x-1/2 z-50 w-full max-w-[340px] px-4 pointer-events-none
          ${isExiting ? 'animate-notification-out' : 'animate-notification-in'}
        `}>
          <div className={`
            relative flex items-center gap-3 px-6 py-4 rounded-[24px] shadow-[0_20px_60px_rgba(0,0,0,0.2)] 
            backdrop-blur-xl border overflow-hidden
            ${notification.type === 'match' 
              ? 'bg-emerald-600 text-white border-emerald-400 ring-4 ring-emerald-500/10' 
              : 'bg-white/95 border-slate-100 text-slate-900 ring-4 ring-slate-100/50'
            }
          `}>
            {/* Progress Bar Loader */}
            {!isExiting && (
              <div className={`absolute bottom-0 left-0 h-1 progress-bar ${notification.type === 'match' ? 'bg-white/40' : 'bg-emerald-500/30'}`} />
            )}

            <div className="flex-shrink-0">
              {notification.type === 'match' ? (
                <div className="bg-white/20 p-2 rounded-full animate-bounce">
                  <Sparkles size={20} className="text-white" />
                </div>
              ) : (
                <div className="bg-emerald-50 p-2 rounded-full">
                  <CheckCircle2 size={20} className="text-emerald-500" />
                </div>
              )}
            </div>
            
            <div className="flex flex-col">
              <span className={`text-[9px] font-black uppercase tracking-[0.2em] leading-tight mb-0.5 ${notification.type === 'match' ? 'text-emerald-100' : 'text-slate-400'}`}>
                {notification.type === 'match' ? 'MATCH INSTANTÂNEO' : 'SISTEMA'}
              </span>
              <span className="text-[13px] font-bold tracking-tight">
                {notification.message}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Tab Switcher */}
      <div className="bg-slate-100 p-1.5 rounded-2xl flex relative z-10">
        <button 
          onClick={() => setMode('sell')}
          className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${
            mode === 'sell' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'
          }`}
        >
          DESLIQUIDEZ (VENDER)
        </button>
        <button 
          onClick={() => setMode('swap')}
          className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${
            mode === 'swap' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'
          }`}
        >
          SWAP (TROCAS)
        </button>
      </div>

      {mode === 'sell' ? (
        <div className="space-y-8 animate-in fade-in duration-300">
          <div className="space-y-4">
            <h2 className="text-2xl font-serif">Vender Ativos</h2>
            <p className="text-slate-500 text-sm">Converta suas frações de arte em saldo real instantaneamente.</p>
          </div>

          <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 space-y-6">
            <div className="flex items-center gap-4">
              <img src={ownedArt.imageUrl} alt={ownedArt.title} className="w-16 h-16 rounded-2xl object-cover" />
              <div>
                <h4 className="font-bold text-slate-900">{ownedArt.title}</h4>
                <p className="text-xs text-slate-500">Posse atual: {ownedArt.ownedFraction * 100}%</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <p className="text-xs text-slate-400 font-bold uppercase">Quanto quer vender?</p>
                <p className="text-3xl font-serif">{sellAmount}%</p>
              </div>
              
              <input 
                type="range" 
                min="1" 
                max="100" 
                value={sellAmount} 
                onChange={(e) => setSellAmount(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-slate-900"
              />
              
              <div className="flex justify-between text-[10px] font-bold text-slate-300">
                <span>1%</span>
                <span>MAX</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-50">
              <div className="flex justify-between mb-4">
                <span className="text-sm text-slate-500">Você recebe aprox.</span>
                <span className="text-lg font-bold text-emerald-600">
                  {((ownedArt.totalValue * (ownedArt.ownedFraction * (sellAmount / 100)))).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </div>
              <button className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors">
                CONFIRMAR VENDA <TrendingDown size={18} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6 animate-in zoom-in-95 duration-300 relative">
           <div className="space-y-2">
            <h2 className="text-2xl font-serif">Arte Swap</h2>
            <p className="text-slate-500 text-sm">Troque seus tokens diretamente com outros colecionadores.</p>
          </div>

          <div className="relative h-[480px] w-full max-w-sm mx-auto flex items-center justify-center">
            {swapOptions.map((opt, idx) => (
              idx === currentSwapIndex && (
                <div key={opt.id} className="absolute inset-0 bg-white rounded-[40px] overflow-hidden shadow-2xl border border-slate-100 flex flex-col animate-in slide-in-from-right-10 duration-500">
                  <div className="relative flex-1">
                    <img src={opt.imageUrl} alt={opt.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    <div className="absolute top-6 left-6 flex gap-2">
                      <span className="bg-white/90 backdrop-blur-md text-[9px] font-black px-4 py-1.5 rounded-full uppercase shadow-sm tracking-widest text-slate-900 border border-slate-100">
                        OPORTUNIDADE DE TROCA
                      </span>
                    </div>
                  </div>
                  <div className="p-8 space-y-3 bg-white">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-2xl font-serif text-slate-900">{opt.title}</h4>
                        <p className="text-slate-400 text-[11px] font-black uppercase tracking-[0.2em]">{opt.artist}</p>
                      </div>
                      <div className="bg-slate-50 p-2 rounded-xl text-slate-400 cursor-pointer hover:bg-slate-100 transition-colors">
                        <InfoIcon size={18} />
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-slate-500 text-xs mt-4 pt-4 border-t border-slate-50">
                      <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                        <ArrowRightLeft size={16} />
                      </div>
                      <p className="font-medium">Equivale a <span className="font-bold text-slate-900">2.5%</span> do seu acervo</p>
                    </div>
                  </div>
                </div>
              )
            ))}

            <div className="absolute -bottom-6 left-0 right-0 flex justify-center gap-6 z-20">
              <button 
                onClick={nextCard}
                className="w-16 h-16 bg-white rounded-full shadow-xl border border-slate-100 flex items-center justify-center text-slate-300 hover:text-rose-500 hover:scale-110 active:scale-90 transition-all duration-300 group"
              >
                <XIcon size={28} className="group-hover:rotate-90 transition-transform" />
              </button>
              <button 
                onClick={handleLike}
                className="w-20 h-20 bg-slate-900 rounded-full shadow-2xl border border-slate-800 flex items-center justify-center text-emerald-400 hover:scale-110 active:scale-95 transition-all duration-300 group"
              >
                <Heart size={32} fill="currentColor" className="group-hover:animate-pulse" />
              </button>
              <button 
                onClick={handleRefresh}
                className="w-16 h-16 bg-white rounded-full shadow-xl border border-slate-100 flex items-center justify-center text-slate-300 hover:text-slate-900 hover:scale-110 active:scale-90 transition-all duration-300 group"
              >
                <RefreshCw size={24} className="group-hover:rotate-180 transition-transform duration-500" />
              </button>
            </div>
          </div>
          
          <div className="pt-14 text-center">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              9 colecionadores online com interesses mútuos
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

const InfoIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </svg>
);

export default TradingView;
