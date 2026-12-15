import React, { useState } from 'react';
import { PACKAGES } from '../constants';
import { Package } from '../types';
import { ChevronLeft, ChevronRight, Check, MessageCircle, Sparkles } from 'lucide-react';
import LuxuryImage from './LuxuryImage';
import RevealOnScroll from './RevealOnScroll';

interface PackagesProps {
  onSelect: (pkg: Package) => void;
  isDarkMode: boolean;
  isLargeText: boolean;
}

interface PackageCardProps {
  pkg: Package;
  styles: {
    border: string;
    accent: string;
    bg: string;
    glow: string;
    btn: string;
    label: string;
  };
  isDarkMode: boolean;
  isLargeText: boolean;
  onSelect: (pkg: Package) => void;
}

const PackageCard: React.FC<PackageCardProps> = ({ pkg, styles, isDarkMode, isLargeText, onSelect }) => {
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  const imagesList = pkg.images && pkg.images.length > 0 ? pkg.images : (pkg.image ? [pkg.image] : []);
  const hasMultipleImages = imagesList.length > 1;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev === 0 ? imagesList.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev === imagesList.length - 1 ? 0 : prev + 1));
  };

  return (
    <div 
      className={`relative flex flex-col rounded-[2.2rem] md:rounded-[2.5rem] border shadow-2xl transition-all duration-500 hover:-translate-y-2 glass-panel text-center border-t-[8px] ${styles.border} ${styles.bg} ${isDarkMode ? 'border-white/5 bg-gradient-to-b from-white/[0.04] to-transparent shadow-black/60' : 'border-black/5 bg-gradient-to-b from-black/[0.02] to-transparent shadow-xl'} overflow-hidden group h-full`}
    >
      {/* Header Image with fixed horizontal aspect ratio & skeleton loader */}
      {imagesList.length > 0 && (
        <div className="aspect-[16/10] w-full relative overflow-hidden group/slider">
          <LuxuryImage
            src={imagesList[activeImgIndex]}
            alt={`${pkg.name} ${activeImgIndex + 1}`}
            isDarkMode={isDarkMode}
            fallbackTitle={pkg.name}
            className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none z-10"></div>
          
          {pkg.id === 'damasco' && (
            <div className="absolute top-3 left-3 z-20">
              <span className="bg-gradient-to-r from-amber-600 to-amber-500 text-white text-[9px] md:text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-lg backdrop-blur-md border border-white/20">
                Novo Pacote
              </span>
            </div>
          )}

          {pkg.id === 'label' && (
            <div className="absolute top-3 left-3 z-20">
              <span className="bg-amber-500/95 text-white text-[9px] md:text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-lg backdrop-blur-md border border-white/20">
                Mais Escolhido
              </span>
            </div>
          )}

          {pkg.id === 'rubi' && (
            <div className="absolute top-3 left-3 z-20">
              <span className="bg-red-600/95 text-white text-[9px] md:text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-lg backdrop-blur-md border border-white/20">
                Experiência VIP
              </span>
            </div>
          )}
          
          {hasMultipleImages && (
            <>
              <button 
                type="button"
                onClick={handlePrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-gold hover:text-white text-white/80 flex items-center justify-center transition-all duration-300 opacity-90 md:opacity-0 md:group-hover/slider:opacity-100 backdrop-blur-sm z-20 hover:scale-110 active:scale-95 cursor-pointer"
                aria-label="Foto anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                type="button"
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-gold hover:text-white text-white/80 flex items-center justify-center transition-all duration-300 opacity-90 md:opacity-0 md:group-hover/slider:opacity-100 backdrop-blur-sm z-20 hover:scale-110 active:scale-95 cursor-pointer"
                aria-label="Próxima foto"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {hasMultipleImages && (
            <div className="absolute bottom-11 left-0 w-full flex justify-center gap-1 z-20">
              {imagesList.map((_, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setActiveImgIndex(i); }}
                  className={`h-1 cursor-pointer rounded-full transition-all duration-300 ${i === activeImgIndex ? 'w-4 bg-gold' : 'w-1.5 bg-white/40 hover:bg-white/75'}`}
                  aria-label={`Ver foto ${i + 1}`}
                />
              ))}
            </div>
          )}

          <div className="absolute bottom-3 left-0 w-full text-center px-4 z-20">
             <span className={`inline-block px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg backdrop-blur-md border border-white/10 ${styles.label}`}>
              {pkg.tagline}
             </span>
          </div>
        </div>
      )}

      <div className="p-6 md:p-8 flex flex-col flex-grow">
        <div className="mb-6">
          <h3 className={`text-xl md:text-2xl font-serif font-bold tracking-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{pkg.name}</h3>
          {pkg.location && (
            <div className="flex items-center justify-center gap-1.5 mt-3 bg-gold/10 py-1.5 px-3 rounded-full border border-gold/20">
              <svg className="w-3.5 h-3.5 text-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-gold leading-tight line-clamp-1">{pkg.location}</span>
            </div>
          )}
        </div>
        
        <div className="mb-6 py-4 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5">
          <div className="flex items-baseline justify-center gap-1.5 tabular-nums">
            <span className={`text-gold font-bold ${isLargeText ? 'text-xl' : 'text-sm md:text-base'}`}>{pkg.currency}</span>
            <span className={`font-black tracking-tight transition-all duration-500 ${isLargeText ? 'text-4xl md:text-5xl' : 'text-3xl md:text-4xl'} ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{pkg.price}</span>
          </div>
          <span className={`${isLargeText ? 'text-xs' : 'text-[10px]'} uppercase tracking-widest font-bold text-gray-400 dark:text-gray-500 mt-1.5 block`}>{pkg.id === 'salao' ? 'Valor Total do Aluguer' : 'Por Pessoa'}</span>
        </div>

        <div className="flex-grow space-y-3.5 mb-8 text-left">
          {pkg.features.map((feat, i) => (
            <div key={i} className="flex items-start gap-3 group/item">
              <div className={`mt-0.5 p-0.5 rounded-full ${styles.glow} flex-shrink-0`}>
                <svg className={`w-3.5 h-3.5 transition-transform group-hover/item:scale-125 ${styles.accent}`} fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
              </div>
              <span className={`leading-relaxed transition-all duration-500 ${isLargeText ? 'text-base md:text-lg font-medium' : 'text-xs md:text-sm'} ${isDarkMode ? 'text-gray-300 group-hover/item:text-white' : 'text-gray-700 group-hover/item:text-black'}`}>{feat}</span>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <button 
            type="button"
            onClick={() => onSelect(pkg)}
            className={`w-full py-4 md:py-5 rounded-2xl font-bold uppercase tracking-widest text-[11px] transition-all duration-300 active:scale-[0.98] shadow-lg border-2 cursor-pointer ${styles.btn} ${isDarkMode ? 'border-white/10 text-white bg-white/5 hover:bg-gold hover:border-gold hover:text-white' : 'border-black/5 text-gray-900 bg-white hover:bg-gold hover:text-white hover:border-gold'}`}
          >
            Solicitar Reserva
          </button>
          <a
            href={`https://wa.me/244948757808?text=${encodeURIComponent(`Olá Avaeventos! Gostaria de solicitar um orçamento para o *${pkg.name}* (${pkg.currency} ${pkg.price} ${pkg.id === 'salao' ? 'valor base' : 'por pessoa'}).`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full py-3 rounded-2xl font-bold uppercase tracking-widest text-[10px] transition-all duration-300 flex items-center justify-center gap-2 border ${isDarkMode ? 'border-white/10 text-gray-300 hover:border-gold hover:text-gold' : 'border-black/10 text-gray-600 hover:border-gold hover:text-gold'}`}
          >
            Orçamento pelo WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

interface FeaturedPremiumCardProps {
  pkg: Package;
  isDarkMode: boolean;
  isLargeText: boolean;
  onSelect: (pkg: Package) => void;
}

const FeaturedPremiumCard: React.FC<FeaturedPremiumCardProps> = ({ pkg, isDarkMode, isLargeText, onSelect }) => {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const imagesList = pkg.images && pkg.images.length > 0 ? pkg.images : (pkg.image ? [pkg.image] : []);
  const hasMultipleImages = imagesList.length > 1;

  const whatsappUrl = `https://wa.me/244948757808?text=${encodeURIComponent(
    `Olá Avaeventos! Gostaria de solicitar um orçamento para o *${pkg.name}* (${pkg.currency} ${pkg.price} por pessoa).`
  )}`;

  return (
    <RevealOnScroll delayMs={100} className="mt-10 md:mt-14">
      <div
        className={`relative glass-panel rounded-[2.2rem] md:rounded-[3rem] border-t-[8px] border-t-gold overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-stretch transition-all duration-700 ${
          isDarkMode
            ? 'border-white/10 bg-gradient-to-br from-[#1b1710]/90 via-white/[0.03] to-transparent shadow-black/70'
            : 'border-black/5 bg-gradient-to-br from-white/95 via-amber-50/35 to-white/70 shadow-xl'
        }`}
      >
        {/* Visual Gallery Column */}
        <div className="lg:col-span-5 relative min-h-[290px] sm:min-h-[360px] lg:min-h-full overflow-hidden group/slider">
          {imagesList.length > 0 && (
            <LuxuryImage
              src={imagesList[activeImgIndex]}
              alt={`${pkg.name} ${activeImgIndex + 1}`}
              isDarkMode={isDarkMode}
              fallbackTitle={pkg.name}
              className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover/slider:scale-105 lg:absolute lg:inset-0"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10 pointer-events-none z-10" />

          <div className="absolute top-5 left-5 z-20">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gold text-white text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg">
              <Sparkles className="w-3 h-3" />
              Novo Pacote · Tudo Incluído
            </span>
          </div>

          {hasMultipleImages && (
            <>
              <button
                type="button"
                onClick={() => setActiveImgIndex((prev) => (prev === 0 ? imagesList.length - 1 : prev - 1))}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-gold text-white flex items-center justify-center transition-all duration-300 opacity-90 md:opacity-0 md:group-hover/slider:opacity-100 backdrop-blur-sm z-20 cursor-pointer"
                aria-label="Foto anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveImgIndex((prev) => (prev === imagesList.length - 1 ? 0 : prev + 1))}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-gold text-white flex items-center justify-center transition-all duration-300 opacity-90 md:opacity-0 md:group-hover/slider:opacity-100 backdrop-blur-sm z-20 cursor-pointer"
                aria-label="Próxima foto"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="absolute bottom-14 left-0 w-full flex justify-center gap-1.5 z-20">
                {imagesList.map((_, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => setActiveImgIndex(i)}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${i === activeImgIndex ? 'w-5 bg-gold' : 'w-2 bg-white/40 hover:bg-white/80'}`}
                    aria-label={`Ver foto ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}

          <div className="absolute bottom-5 left-6 right-6 z-20">
            <span className="text-[11px] uppercase tracking-[0.25em] text-gold font-bold block">
              {pkg.tagline}
            </span>
            {pkg.location && (
              <span className="text-xs text-white/85 block mt-1">{pkg.location}</span>
            )}
          </div>
        </div>

        {/* Content Column */}
        <div className="lg:col-span-7 p-6 sm:p-8 md:p-12 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-gold uppercase tracking-[0.25em] text-[10px] font-bold block mb-1">
                  Curadoria Especial Avaeventos
                </span>
                <h3 className={`text-2xl sm:text-3xl md:text-4xl font-serif font-bold tracking-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {pkg.name}
                </h3>
              </div>
            </div>

            {/* Highlighted Per-Person Price Card */}
            <div
              className={`p-6 md:p-7 rounded-3xl border mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
                isDarkMode
                  ? 'bg-gradient-to-r from-gold/10 via-white/[0.03] to-transparent border-gold/25'
                  : 'bg-gradient-to-r from-gold/10 via-white to-amber-50/40 border-gold/30'
              }`}
            >
              <div>
                <span className="text-gold uppercase tracking-[0.25em] text-[10px] font-bold block mb-1">
                  Investimento por Pessoa
                </span>
                <div className="flex items-baseline gap-2 tabular-nums">
                  <span className={`text-gold font-bold ${isLargeText ? 'text-xl' : 'text-base md:text-lg'}`}>{pkg.currency}</span>
                  <span className={`font-serif font-black tracking-tight ${isLargeText ? 'text-4xl md:text-5xl' : 'text-3xl sm:text-4xl md:text-5xl'} ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {pkg.price}
                  </span>
                </div>
              </div>
              <div className={`sm:text-right border-t sm:border-t-0 sm:border-l pt-3 sm:pt-0 sm:pl-6 ${isDarkMode ? 'border-white/10' : 'border-black/10'}`}>
                <span className="text-gold font-bold text-xs uppercase tracking-widest block">
                  Por Pessoa
                </span>
                <span className={`text-xs block mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Welcome drink 2h · Cocktails 5h
                </span>
              </div>
            </div>

            {/* Services Included Grid */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h4 className={`text-xs font-bold uppercase tracking-[0.25em] ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Serviços Incluídos no Pacote
                </h4>
                <span className="text-[11px] font-semibold text-gold tabular-nums">
                  {pkg.features.length} serviços
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pkg.features.map((feat, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-3 p-3 rounded-2xl border transition-colors duration-300 ${
                      isDarkMode
                        ? 'bg-white/[0.02] border-white/5 hover:border-gold/30'
                        : 'bg-white/60 border-black/5 hover:border-gold/40'
                    }`}
                  >
                    <div className="mt-0.5 p-1 rounded-full bg-gold/15 text-gold flex-shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className={`leading-snug ${isLargeText ? 'text-base md:text-lg font-medium' : 'text-sm'} ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3.5 pt-5 border-t border-gold/15">
            <button
              type="button"
              onClick={() => onSelect(pkg)}
              className="flex-1 bg-gold text-white py-4 md:py-5 px-6 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-black transition-all duration-300 shadow-xl hover:shadow-gold/20 active:scale-[0.98] cursor-pointer text-center"
            >
              Solicitar Reserva
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex-1 py-4 md:py-5 px-6 rounded-2xl font-bold uppercase tracking-widest text-xs transition-all duration-300 active:scale-[0.98] border-2 flex items-center justify-center gap-2 text-center ${
                isDarkMode
                  ? 'border-gold/40 text-gold hover:bg-gold hover:text-white'
                  : 'border-gold text-gold hover:bg-gold hover:text-white'
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              Orçamento pelo WhatsApp
            </a>
          </div>
        </div>
      </div>
    </RevealOnScroll>
  );
};

const Packages: React.FC<PackagesProps> = ({ onSelect, isDarkMode, isLargeText }) => {
  const getPackageStyles = (id: string) => {
    switch(id) {
      case 'damasco':
        return { 
          border: 'border-t-amber-600', 
          accent: 'text-amber-600', 
          bg: 'hover:bg-amber-600/5', 
          glow: 'bg-amber-600/10', 
          btn: 'hover:bg-amber-600 hover:border-amber-600', 
          label: 'bg-amber-600/15 text-amber-500 border border-amber-600/30' 
        };
      case 'rubi':
        return { 
          border: 'border-t-red-600', 
          accent: 'text-red-500', 
          bg: 'hover:bg-red-500/5', 
          glow: 'bg-red-500/10', 
          btn: 'hover:bg-red-600 hover:border-red-600', 
          label: 'bg-red-500/15 text-red-500 border border-red-500/30' 
        };
      case 'label':
        return { 
          border: 'border-t-amber-500', 
          accent: 'text-amber-500', 
          bg: 'hover:bg-amber-500/5', 
          glow: 'bg-amber-500/10', 
          btn: 'hover:bg-amber-500 hover:border-amber-500', 
          label: 'bg-amber-500/15 text-amber-500 border border-amber-500/30' 
        };
      case 'buffet':
        return { 
          border: 'border-t-emerald-600', 
          accent: 'text-emerald-500', 
          bg: 'hover:bg-emerald-500/5', 
          glow: 'bg-emerald-500/10', 
          btn: 'hover:bg-emerald-600 hover:border-emerald-600', 
          label: 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30' 
        };
      case 'salao':
        return { 
          border: 'border-t-blue-600', 
          accent: 'text-blue-500', 
          bg: 'hover:bg-blue-500/5', 
          glow: 'bg-blue-500/10', 
          btn: 'hover:bg-blue-600 hover:border-blue-600', 
          label: 'bg-blue-500/15 text-blue-500 border border-blue-500/30' 
        };
      default:
        return { 
          border: 'border-t-gold', 
          accent: 'text-gold', 
          bg: 'hover:bg-gold/5', 
          glow: 'bg-gold/10', 
          btn: 'hover:bg-gold hover:border-gold', 
          label: 'bg-gold/15 text-gold border border-gold/30' 
        };
    }
  };

  const standardPackages = PACKAGES.filter((pkg) => pkg.id !== 'experiencia-premium');
  const featuredPremium = PACKAGES.find((pkg) => pkg.id === 'experiencia-premium');

  return (
    <section id="pacotes" className="py-20 md:py-32 relative z-10 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <RevealOnScroll className="text-center mb-16 md:mb-24">
          <span className="text-gold uppercase tracking-[0.3em] font-bold mb-4 block text-xs">Curadoria Exclusiva</span>
          <h2 className={`text-5xl md:text-8xl font-bold mb-6 transition-colors duration-700 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            Planos de <span className="italic font-serif text-gold">Luxo</span>
          </h2>
          <p className={`max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Soluções completas e transparentes com a assinatura de alta qualidade e sofisticação da Avaeventos.
          </p>
        </RevealOnScroll>

        {/* Balanced Responsive Grid for the 5 standard cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 md:gap-8">
          {standardPackages.map((pkg, idx) => {
            const styles = getPackageStyles(pkg.id);
            // First 3 cards take 2 cols each on lg (3 across), last 2 cards take 3 cols each on lg (2 across)
            const colSpanClass =
              idx < 3
                ? 'lg:col-span-2'
                : idx === 4
                  ? 'md:col-span-2 lg:col-span-3'
                  : 'lg:col-span-3';
            return (
              <RevealOnScroll key={pkg.id} delayMs={idx * 70} className={colSpanClass}>
                <PackageCard
                  pkg={pkg}
                  styles={styles}
                  isDarkMode={isDarkMode}
                  isLargeText={isLargeText}
                  onSelect={onSelect}
                />
              </RevealOnScroll>
            );
          })}
        </div>

        {/* Special Featured Cinematic Card for PACOTE EXPERIÊNCIA PREMIUM */}
        {featuredPremium && (
          <FeaturedPremiumCard
            pkg={featuredPremium}
            isDarkMode={isDarkMode}
            isLargeText={isLargeText}
            onSelect={onSelect}
          />
        )}
      </div>
    </section>
  );
};

export default Packages;
