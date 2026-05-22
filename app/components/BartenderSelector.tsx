'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/app/context/AppContext';
import { BARTENDERS, type Bartender } from '@/lib/bartenders';

interface BartenderSelectorProps {
  selectedId: string;
  onSelect: (bartender: Bartender) => void;
}

export default function BartenderSelector({ selectedId, onSelect }: BartenderSelectorProps) {
  const { isDark, locale } = useApp();
  const isEs = locale === 'es';

  return (
    <div className="mb-5">
      <p className={`text-xs font-semibold mb-3 uppercase tracking-wider
        ${isDark ? 'text-[#f5c842]/50' : 'text-[#8B6914]/55'}`}>
        {isEs ? '🍸 Elige tu bartender' : '🍸 Choose your bartender'}
      </p>

      {/* Grid de cards — scroll horizontal en móvil */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {BARTENDERS.map((b, i) => {
          const isSelected = selectedId === b.id;
          return (
            <motion.button
              key={b.id}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onSelect(b)}
              className="relative text-left rounded-xl border transition-all duration-200 overflow-hidden p-3"
              style={{
                background: isSelected
                  ? `linear-gradient(135deg, ${b.colorFrom}, ${b.colorTo})`
                  : isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.7)',
                borderColor: isSelected ? b.borderColor : isDark ? 'rgba(245,200,66,0.12)' : 'rgba(139,105,20,0.15)',
                boxShadow: isSelected ? `0 0 18px ${b.glowColor}, inset 0 0 20px ${b.glowColor}` : 'none',
              }}
            >
              {/* Indicador activo */}
              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-2 right-2 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold"
                    style={{ background: b.borderColor, color: '#000' }}
                  >
                    ✓
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Emoji grande */}
              <div className="text-2xl mb-1.5">{b.emoji}</div>

              {/* Nombre */}
              <p className={`text-sm font-bold leading-tight
                ${isSelected ? 'text-white' : isDark ? 'text-[#f5c842]/85' : 'text-[#6b4f0a]'}`}>
                {b.name}
              </p>

              {/* Estilo badge */}
              <span
                className="inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded-full mt-1"
                style={{
                  background: isSelected ? `${b.borderColor}30` : isDark ? 'rgba(245,200,66,0.08)' : 'rgba(139,105,20,0.08)',
                  color: isSelected ? b.borderColor : isDark ? 'rgba(245,200,66,0.55)' : 'rgba(139,105,20,0.6)',
                  border: `1px solid ${isSelected ? b.borderColor + '50' : 'transparent'}`,
                }}
              >
                {isEs ? b.styleEs : b.styleEn}
              </span>

              {/* Tagline — solo en selected */}
              <AnimatePresence>
                {isSelected && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-[10px] mt-2 leading-tight italic"
                    style={{ color: `${b.borderColor}bb` }}
                  >
                    {isEs ? b.taglineEs : b.taglineEn}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
