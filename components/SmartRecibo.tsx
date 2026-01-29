
import React, { useEffect, useState } from 'react';
import { Artwork } from '../types';
import { ShieldCheck, FileText, ExternalLink, X, Sparkles, Loader2, Info, Calendar, FileSearch, Store, CheckCircle } from 'lucide-react';
import { getArtInsight } from '../services/geminiService';

interface SmartReciboProps {
  artwork: Artwork;
  onClose: () => void;
}

const SmartRecibo: React.FC<SmartReciboProps> = ({ artwork, onClose }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);
  const [showTechnical, setShowTechnical] = useState(false);

  const fetchInsight = async () => {
    setLoadingInsight(true);
    const result = await getArtInsight(artwork.title, artwork.artist);
    setInsight(result);
    setLoadingInsight(false);
  };

  const openExternalLink = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const samplePdfUrl = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";
  const sampleReportUrl = artwork.technicalReportUrl !== '#' ? artwork.technicalReportUrl : "https://example.com/laudo-tecnico-exemplo";
  const verifyGuaranteesUrl = "https://example.com/verificar-garantias";

  const handleBuyNow = () => {
    alert('Funcionalidade de compra ainda não implementada');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-lg rounded-[32px] overflow-hidden shadow-2xl flex flex-col max-h-[92vh] border border-slate-200">
        {/* Header Visual */}
        <div className="relative h-72 w-full flex-shrink-0">
          <img 
            src={artwork.imageUrl} 
            alt={artwork.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 bg-black/20 hover:bg-black/40 p-2 rounded-full text-white backdrop-blur-md transition-colors"
          >
            <X size={20} />
          </button>
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
            <div>
              <span className="bg-emerald-500 text-white text-[10px] font-black px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-xl mb-2 w-fit">
                <ShieldCheck size={14} strokeWidth={3} /> GARANTIA VERIFICADA
              </span>
              <h2 className="text-2xl font-serif text-white leading-tight">{artwork.title}</h2>
            </div>
            <div className="text-right">
                <p className="text-white/70 text-[10px] font-bold uppercase tracking-wider">Valor de Mercado</p>
                <p className="text-xl font-bold text-white">
                  {artwork.totalValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </p>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto no-scrollbar space-y-6 bg-slate-50/30">
          
          {/* Main Info Chips */}
          <div className="flex gap-2">
            <div className="bg-white px-4 py-3 rounded-2xl border border-slate-100 flex-1 shadow-sm">
                <p className="text-[9px] text-slate-400 uppercase font-black mb-1">Artista</p>
                <p className="text-sm font-bold text-slate-800">{artwork.artist}</p>
            </div>
            <div className="bg-white px-4 py-3 rounded-2xl border border-slate-100 flex-1 shadow-sm">
                <p className="text-[9px] text-slate-400 uppercase font-black mb-1">Ano</p>
                <p className="text-sm font-bold text-slate-800">{artwork.year}</p>
            </div>
          </div>

          {/* Descrição e Ação de Compra */}
          <div className="space-y-3">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Sobre a Obra</h3>
            <div className="bg-white p-5 rounded-[24px] border border-slate-100 shadow-sm space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                {artwork.description}
              </p>
              <button 
                onClick={handleBuyNow}
                className="w-full py-4 bg-black text-white text-[14px] font-bold rounded-[24px] hover:bg-slate-900 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md animate-subtle-pulse"
              >
                <Store size={18} /> COMPRAR AGORA
              </button>
            </div>
          </div>

          {/* Insurance Section */}
          <div className="space-y-3">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 px-1">
              <ShieldCheck className="text-emerald-500" size={16} /> Certificado de Seguro
            </h3>
            <div className="bg-white p-5 rounded-[24px] border border-emerald-100 shadow-sm space-y-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-full -mr-12 -mt-12 opacity-40"></div>
              <div className="flex justify-between items-start relative z-10">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Seguradora</p>
                  <p className="text-sm font-bold text-slate-800">{artwork.insuranceCompany}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Apólice</p>
                  <p className="text-sm font-mono font-bold text-slate-800">{artwork.policyNumber}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 py-2 border-y border-slate-50">
                <Calendar size={14} className="text-slate-400" />
                <p className="text-[11px] font-medium text-slate-600">
                  Vigência: <span className="font-bold">{artwork.policyValidity || 'Consultar Atendimento'}</span>
                </p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => openExternalLink(samplePdfUrl)}
                  className="flex-1 py-3 bg-slate-100 text-slate-900 text-[10px] font-bold rounded-xl hover:bg-slate-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <FileText size={14} /> VER APÓLICE PDF
                </button>
                <button 
                  onClick={() => openExternalLink(verifyGuaranteesUrl)}
                  className="flex-1 py-3 bg-slate-100 text-slate-900 text-[10px] font-bold rounded-xl hover:bg-slate-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle size={14} /> Verificar Garantias
                </button>
              </div>
            </div>
          </div>

          {/* Technical Sheet */}
          <div className="space-y-3">
             <button 
                onClick={() => setShowTechnical(!showTechnical)}
                className="w-full flex items-center justify-between text-xs font-black text-slate-400 uppercase tracking-widest px-1 hover:text-slate-600 transition-colors"
             >
              <div className="flex items-center gap-2">
                <Info className="text-slate-400" size={16} /> Ficha Catalográfica
              </div>
              <ChevronIcon active={showTechnical} />
            </button>
            
            {showTechnical && artwork.technicalDetails && (
              <div className="bg-white p-5 rounded-[24px] border border-slate-100 shadow-sm space-y-4 animate-in slide-in-from-top-2">
                <div className="grid grid-cols-2 gap-y-4 gap-x-6">
                  <DetailItem label="Dimensões" value={artwork.technicalDetails.dimensions} />
                  <DetailItem label="Técnica/Material" value={artwork.technicalDetails.material} />
                  <DetailItem label="Procedência" value={artwork.technicalDetails.provenance} />
                  <DetailItem label="Nº Catálogo" value={artwork.technicalDetails.catalogNumber} />
                </div>
                <div className="pt-3 border-t border-slate-50 space-y-4">
                   <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Estado de Conservação</p>
                    <p className="text-xs font-medium text-slate-700">{artwork.technicalDetails.condition || 'Verificado na entrada'}</p>
                   </div>
                   
                   <div className="flex gap-2">
                     <button 
                      onClick={() => openExternalLink(sampleReportUrl)}
                      className="flex-1 py-3 border border-slate-200 text-slate-600 text-[10px] font-bold rounded-xl hover:bg-slate-50 hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-md active:scale-95 transition-all flex items-center justify-center gap-2"
                     >
                      <FileSearch size={14} /> VER LAUDO TÉCNICO
                     </button>
                     <button 
                      onClick={() => openExternalLink(verifyGuaranteesUrl)}
                      className="flex-1 py-3 border border-slate-200 text-slate-600 text-[10px] font-bold rounded-xl hover:bg-slate-50 hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-md active:scale-95 transition-all flex items-center justify-center gap-2"
                     >
                      <CheckCircle size={14} /> Verificar Garantias
                     </button>
                   </div>
                </div>
              </div>
            )}
          </div>

          {/* AI Insight */}
          <div className="space-y-3">
            <div className="flex justify-between items-center px-1">
               <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="text-amber-500" size={16} /> Análise do Curador (AI)
              </h3>
              {!insight && !loadingInsight && (
                 <button 
                  onClick={fetchInsight}
                  className="text-[9px] bg-slate-900 text-white px-3 py-1.5 rounded-full hover:opacity-80 transition-opacity font-black tracking-widest"
                 >
                   GERAR RELATÓRIO
                 </button>
              )}
            </div>
           
            <div className="bg-amber-50/30 p-5 rounded-[24px] border border-amber-100 italic text-xs text-slate-600 leading-relaxed shadow-inner">
              {loadingInsight ? (
                <div className="flex items-center justify-center gap-3 text-amber-600 font-bold py-2">
                  <Loader2 className="animate-spin" size={18} /> <span>Analisando documentos...</span>
                </div>
              ) : insight ? (
                insight
              ) : (
                "Solicite uma análise instantânea baseada no histórico desta obra."
              )}
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="p-6 bg-white border-t border-slate-100 flex-shrink-0">
          <button className="w-full bg-slate-900 text-white font-black text-sm py-5 rounded-[20px] hover:bg-slate-800 active:scale-[0.98] transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-3">
             {artwork.ownedFraction === 1 ? 'RENEGOCIAR ATIVO' : 'ADQUIRIR FRAÇÃO'} <ExternalLink size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

const DetailItem = ({ label, value }: { label: string, value?: string }) => (
  <div>
    <p className="text-[9px] text-slate-400 font-black uppercase mb-0.5">{label}</p>
    <p className="text-xs font-bold text-slate-800">{value || 'N/A'}</p>
  </div>
);

const ChevronIcon = ({ active }: { active: boolean }) => (
  <svg 
    className={`w-4 h-4 transition-transform duration-300 ${active ? 'rotate-180' : ''}`} 
    fill="none" 
    stroke="currentColor" 
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
  </svg>
);

export default SmartRecibo;
