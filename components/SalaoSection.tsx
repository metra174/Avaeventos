import React from 'react';
import { PACOTE_SALAO_PACKAGE } from '../constants';
import { Package } from '../types';
import { Check, MapPin, Users, MessageCircle, Sparkles } from 'lucide-react';
import LuxuryImage from './LuxuryImage';
import RevealOnScroll from './RevealOnScroll';

interface SalaoSectionProps {
  onSelect: (pkg: Package) => void;
  isDarkMode: boolean;
  isLargeText: boolean;
}

const SalaoSection: React.FC<SalaoSectionProps> = ({ onSelect, isDarkMode, isLargeText }) => {
  const whatsappNumber = "244948757808";

  const whatsappDirectUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Olá Avaeventos! Gostaria de solicitar informações e orçamento para o *${PACOTE_SALAO_PACKAGE.name}* (Valor total: ${PACOTE_SALAO_PACKAGE.currency} ${PACOTE_SALAO_PACKAGE.price} · ${PACOTE_SALAO_PACKAGE.capacity}).`
  )}`;

  return (
    <section id="pacote-salao" className="py-16 md:py-28 relative z-10 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <RevealOnScroll className="text-center mb-12 md:mb-16">
          <span className="text-gold uppercase tracking-[0.3em] font-bold mb-4 block text-xs">
            Oferta Especial · {PACOTE_SALAO_PACKAGE.capacity}
          </span>
          <h2 className={`text-4xl md:text-7xl font-bold mb-4 transition-colors duration-700 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            PACOTE <span className="italic font-serif text-gold">SALÃO</span>
          </h2>
          <p className={`max-w-2xl mx-auto text-base md:text-lg font-light leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Uma solução completa e exclusiva para celebrações até 200 convidados, com salão, decoração de tecto, equipa completa e estrutura de alto padrão.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delayMs={120}>
          <div
            className={`relative glass-panel rounded-[2.2rem] md:rounded-[3rem] border-t-[8px] border-t-gold overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-stretch transition-all duration-700 ${
              isDarkMode
                ? 'border-white/10 bg-gradient-to-br from-[#1a1610]/90 via-white/[0.03] to-transparent shadow-black/70'
                : 'border-black/5 bg-gradient-to-br from-white/90 via-amber-50/30 to-white/60 shadow-xl'
            }`}
          >
            {/* Reference Photography Column */}
            <div className="lg:col-span-5 relative min-h-[300px] sm:min-h-[360px] lg:min-h-full overflow-hidden group">
              <LuxuryImage
                src={PACOTE_SALAO_PACKAGE.image}
                alt="Fotografia de referência do Pacote Salão Avaeventos"
                isDarkMode={isDarkMode}
                fallbackTitle="PACOTE SALÃO"
                className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105 lg:absolute lg:inset-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10 pointer-events-none z-10" />

              {/* Top Editorial Label */}
              <div className="absolute top-5 left-5 z-20">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-gold/40 text-gold text-[10px] font-bold uppercase tracking-[0.2em]">
                  <Sparkles className="w-3 h-3" />
                  Edição Exclusiva
                </span>
              </div>

              {/* Bottom Venue & Capacity Overlay */}
              <div className="absolute bottom-6 left-6 right-6 z-20 space-y-2.5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/20 backdrop-blur-md border border-gold/30 text-gold text-xs font-bold uppercase tracking-widest">
                  <Users className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{PACOTE_SALAO_PACKAGE.capacity}</span>
                </div>
                <div className="flex items-center gap-2 text-white/90 text-xs font-medium">
                  <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
                  <span>{PACOTE_SALAO_PACKAGE.location}</span>
                </div>
              </div>
            </div>

            {/* Details & Pricing Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 md:p-12 flex flex-col justify-between">
              <div>
                {/* Cinematic Total Price Showcase */}
                <div
                  className={`p-6 md:p-8 rounded-3xl border mb-8 relative overflow-hidden ${
                    isDarkMode
                      ? 'bg-gradient-to-r from-gold/10 via-white/[0.03] to-transparent border-gold/25'
                      : 'bg-gradient-to-r from-gold/10 via-white to-amber-50/40 border-gold/30'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <span className="text-gold uppercase tracking-[0.25em] text-[10px] font-bold block mb-1.5">
                        Valor Total do Pacote
                      </span>
                      <div className="flex items-baseline gap-2.5 tabular-nums">
                        <span className={`text-gold font-bold ${isLargeText ? 'text-xl' : 'text-base md:text-lg'}`}>
                          {PACOTE_SALAO_PACKAGE.currency}
                        </span>
                        <span className={`font-serif font-black tracking-tight ${isLargeText ? 'text-4xl md:text-5xl' : 'text-3xl sm:text-4xl md:text-5xl'} ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                          {PACOTE_SALAO_PACKAGE.price}
                        </span>
                      </div>
                    </div>

                    <div className={`sm:text-right border-t sm:border-t-0 sm:border-l pt-3 sm:pt-0 sm:pl-6 ${isDarkMode ? 'border-white/10' : 'border-black/10'}`}>
                      <span className={`text-[10px] uppercase tracking-[0.2em] font-bold block ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Capacidade Indicada
                      </span>
                      <span className="text-gold font-bold text-sm md:text-base block mt-1">
                        Até 200 convidados
                      </span>
                      <span className={`text-[11px] block mt-0.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Preço fechado do pacote
                      </span>
                    </div>
                  </div>
                </div>

                {/* Organized Services Grid */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className={`text-xs font-bold uppercase tracking-[0.25em] ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Serviços e Estruturas Incluídas
                    </h3>
                    <span className="text-[11px] font-semibold text-gold tabular-nums">
                      {PACOTE_SALAO_PACKAGE.features.length} itens
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PACOTE_SALAO_PACKAGE.features.map((feat, idx) => (
                      <div
                        key={idx}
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

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3.5 pt-5 border-t border-gold/15">
                <button
                  type="button"
                  onClick={() => onSelect(PACOTE_SALAO_PACKAGE)}
                  className="flex-1 bg-gold text-white py-4 md:py-5 px-6 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-black transition-all duration-300 shadow-xl hover:shadow-gold/20 active:scale-[0.98] cursor-pointer text-center"
                >
                  Solicitar Reserva do Pacote
                </button>
                <a
                  href={whatsappDirectUrl}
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
      </div>
    </section>
  );
};

export default SalaoSection;
