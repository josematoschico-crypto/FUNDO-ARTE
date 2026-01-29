
import React, { useState, useMemo } from 'react';
import { MOCK_ARTS } from '../constants';
import { Search, SlidersHorizontal, ShieldCheck, X, Check } from 'lucide-react';
import SmartRecibo from './SmartRecibo';
import { Artwork } from '../types';

const MarketplaceView: React.FC = () => {
  const [selectedArt, setSelectedArt] = useState<Artwork | null>(null);
  const [activeCategory, setActiveCategory] = useState('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Estados dos Filtros Avançados
  const [filterArtist, setFilterArtist] = useState<string>('Todos');
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(1000000);
  const [saleType, setSaleType] = useState<'Todas' | 'Total' | 'Fracionada'>('Todas');

  const categories = ['Todas', 'Fracionada', 'Total', 'Arte Contemporânea'];
  const artists = useMemo(() => {
    const list = Array.from(new Set(MOCK_ARTS.map(a => a.artist)));
    return ['Todos', ...list];
  }, []);

  const filteredArts = useMemo(() => {
    return MOCK_ARTS.filter((art) => {
      // 1. Filtro de Busca (Texto)
      const matchesSearch = 
        art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        art.artist.toLowerCase().includes(searchQuery.toLowerCase());
      if (!matchesSearch) return false;

      // 2. Filtro de Categoria (Abas)
      if (activeCategory !== 'Todas') {
        if (activeCategory === 'Fracionada' && art.type !== 'Fracionada') return false;
        if (activeCategory === 'Total' && art.type !== 'Total') return false;
        if (activeCategory === 'Arte Contemporânea' && !art.tags.includes('Arte Contemporânea')) return false;
      }

      // 3. Filtro por Artista
      if (filterArtist !== 'Todos' && art.artist !== filterArtist) return false;

      // 4. Filtro por Tipo de Venda (Avançado)
      if (saleType !== 'Todas' && art.type !== saleType) return false;

      // 5. Filtro por Preço (Usa o fractionalValue para fracionadas e totalValue para total)
      const relevantPrice = art.type === 'Total' ? art.totalValue : art.fractionalValue;
      if (relevantPrice < minPrice || relevantPrice > maxPrice) return false;

      return true;
    });
  }, [activeCategory, searchQuery, filterArtist, minPrice, maxPrice, saleType]);

  const resetFilters = () => {
    setFilterArtist('Todos');
    setMinPrice(0);
    setMaxPrice(1000000);
    setSaleType('Todas');
    setSearchQuery('');
  };

  return (
    <div className="p-6 space-y-6 animate-in slide-in-from-right duration-500 relative">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-3xl font-serif">Fundo de Arte</h1>
        
        {/* Search Bar com Botão de Filtro */}
        <div className="flex gap-3">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-slate-900" size={20} />
            <input 
              type="text" 
              placeholder="Buscar artista ou obra..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all shadow-sm"
            />
          </div>
          <button 
            onClick={() => setIsFilterOpen(true)}
            className={`p-4 rounded-2xl border transition-all ${isFilterOpen ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 text-slate-500 hover:border-slate-400'}`}
          >
            <SlidersHorizontal size={20} />
          </button>
        </div>

        {/* Categories Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeCategory === cat ? 'bg-slate-900 text-white shadow-md scale-105' : 'bg-white border border-slate-100 text-slate-500 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid de Resultados */}
      <div className="space-y-8 min-h-[400px]">
        {filteredArts.length > 0 ? (
          filteredArts.map((art) => (
            <div 
              key={art.id} 
              className="bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer border border-slate-100 animate-in fade-in zoom-in-95 duration-300"
              onClick={() => setSelectedArt(art)}
            >
              <div className="relative aspect-[4/5]">
                <img 
                  src={art.imageUrl} 
                  alt={art.title} 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm border border-emerald-50">
                  <ShieldCheck className="text-emerald-500" size={16} />
                  <span className="text-[10px] font-bold text-slate-800 uppercase tracking-tighter">Garantia Ativa</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-serif">{art.title}</h3>
                    <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">{art.artist}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">
                      {art.type === 'Fracionada' ? 'Fração desde' : 'Valor Total'}
                    </p>
                    <p className="text-lg font-bold text-slate-900">
                      {(art.type === 'Fracionada' ? art.fractionalValue : art.totalValue).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 mt-4 pt-4 border-t border-slate-50">
                  <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter">
                    {art.type}
                  </span>
                  {art.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="bg-slate-50 text-slate-400 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-4">
            <Search size={48} strokeWidth={1} />
            <p className="font-medium">Nenhuma obra compatível.</p>
            <button 
              onClick={resetFilters}
              className="text-slate-900 font-bold text-xs underline underline-offset-4"
            >
              Limpar todos os filtros
            </button>
          </div>
        )}
      </div>

      {/* Drawer de Filtros Avançados */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsFilterOpen(false)} />
          <div className="relative w-[85%] max-w-sm bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="p-6 flex justify-between items-center border-b border-slate-100">
              <h2 className="text-xl font-serif">Filtros</h2>
              <button onClick={() => setIsFilterOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar">
              {/* Venda Type */}
              <FilterSection title="Tipo de Venda">
                <div className="grid grid-cols-3 gap-2">
                  {['Todas', 'Total', 'Fracionada'].map(type => (
                    <button
                      key={type}
                      onClick={() => setSaleType(type as any)}
                      className={`py-2 rounded-xl text-[10px] font-bold transition-all border ${
                        saleType === type ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-100 text-slate-400'
                      }`}
                    >
                      {type.toUpperCase()}
                    </button>
                  ))}
                </div>
              </FilterSection>

              {/* Artist Select */}
              <FilterSection title="Artista">
                <div className="space-y-2">
                  {artists.map(artist => (
                    <button
                      key={artist}
                      onClick={() => setFilterArtist(artist)}
                      className="w-full flex justify-between items-center p-3 rounded-2xl hover:bg-slate-50 transition-colors group"
                    >
                      <span className={`text-sm ${filterArtist === artist ? 'font-bold text-slate-900' : 'text-slate-500'}`}>{artist}</span>
                      {filterArtist === artist && <Check size={16} className="text-emerald-500" />}
                    </button>
                  ))}
                </div>
              </FilterSection>

              {/* Price Range */}
              <FilterSection title="Faixa de Preço (R$)">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <PriceInput label="Mínimo" value={minPrice} onChange={setMinPrice} />
                    <PriceInput label="Máximo" value={maxPrice} onChange={setMaxPrice} />
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="100000" 
                    step="500"
                    value={maxPrice > 100000 ? 100000 : maxPrice}
                    onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-slate-900"
                  />
                  <p className="text-[10px] text-slate-400 text-center italic">Para obras fracionadas, o filtro aplica-se ao valor da cota.</p>
                </div>
              </FilterSection>
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50/50">
              <div className="flex gap-3">
                <button 
                  onClick={resetFilters}
                  className="flex-1 py-4 rounded-2xl text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
                >
                  LIMPAR
                </button>
                <button 
                  onClick={() => setIsFilterOpen(false)}
                  className="flex-2 px-8 bg-slate-900 text-white py-4 rounded-2xl text-xs font-bold shadow-lg shadow-slate-200"
                >
                  APLICAR
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Detalhes */}
      {selectedArt && (
        <SmartRecibo artwork={selectedArt} onClose={() => setSelectedArt(null)} />
      )}
    </div>
  );
};

const FilterSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="space-y-4">
    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">{title}</h3>
    {children}
  </div>
);

const PriceInput: React.FC<{ label: string; value: number; onChange: (v: number) => void }> = ({ label, value, onChange }) => (
  <div className="space-y-1">
    <label className="text-[9px] font-black text-slate-400 uppercase">{label}</label>
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[10px]">R$</span>
      <input 
        type="number" 
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value) || 0)}
        className="w-full bg-slate-50 border-none rounded-xl py-3 pl-8 pr-3 text-xs font-bold focus:ring-1 focus:ring-slate-200"
      />
    </div>
  </div>
);

export default MarketplaceView;
