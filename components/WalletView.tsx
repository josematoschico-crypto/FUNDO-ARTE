
import React from 'react';
import { MOCK_TRANSACTIONS } from '../constants';
import { Download, Upload, ArrowUpRight, ChevronRight, CreditCard } from 'lucide-react';

const WalletView: React.FC = () => {
  const balance = 12450.60;

  return (
    <div className="p-6 space-y-8 animate-in slide-in-from-left duration-500">
      <div className="space-y-4">
        <h1 className="text-3xl font-serif">Carteira</h1>
        
        {/* Balance Card */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[32px] p-8 text-white shadow-xl space-y-6">
          <div className="space-y-1">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Saldo Disponível</p>
            <h2 className="text-4xl font-bold">R$ {balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h2>
          </div>
          
          <div className="flex gap-4">
            <button className="flex-1 bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-md rounded-2xl py-3 flex items-center justify-center gap-2 text-xs font-bold">
              <Upload size={16} /> DEPÓSITO
            </button>
            <button className="flex-1 bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 rounded-2xl py-3 flex items-center justify-center gap-2 text-xs font-bold">
              <Download size={16} /> SACAR (CASH OUT)
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-4">
        <QuickAction icon={<CreditCard size={20}/>} label="Cartão" />
        <QuickAction icon={<ArrowUpRight size={20}/>} label="Transferir" />
        <QuickAction icon={<ChevronRight size={20}/>} label="Histórico" />
      </div>

      {/* History */}
      <div className="space-y-4">
        <h3 className="text-xl font-serif">Últimas Movimentações</h3>
        <div className="space-y-3">
          {MOCK_TRANSACTIONS.map((tx) => (
            <div key={tx.id} className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between group cursor-pointer hover:border-slate-300 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  tx.type === 'Compra' ? 'bg-amber-50 text-amber-600' : 
                  tx.type === 'Depósito' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-600'
                }`}>
                  {tx.type === 'Compra' ? <Upload size={20} /> : <Download size={20} />}
                </div>
                <div>
                  <h5 className="text-sm font-bold text-slate-800">{tx.assetName}</h5>
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{tx.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-bold ${tx.type === 'Depósito' ? 'text-emerald-600' : 'text-slate-900'}`}>
                  {tx.type === 'Depósito' ? '+' : '-'} R$ {tx.amount.toLocaleString('pt-BR')}
                </p>
                <p className="text-[10px] text-emerald-500 font-bold">{tx.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const QuickAction: React.FC<{icon: React.ReactNode, label: string}> = ({icon, label}) => (
  <button className="bg-white border border-slate-100 p-4 rounded-2xl flex flex-col items-center gap-2 text-slate-600 hover:border-slate-300 hover:text-slate-900 transition-all">
    {icon}
    <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
  </button>
)

export default WalletView;
