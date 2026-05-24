'use client';

import { motion } from 'framer-motion';
import { useApp } from '@/app/context/AppContext';
import type { Bartender } from '@/lib/i18n';

interface BartenderSelectorProps {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}

export default function BartenderSelector({ selectedId, onSelect }: BartenderSelectorProps) {
  const { t, tc, isDark } = useApp();
  const bartenders: Bartender[] = t.app.bartenders;

  return (
    <div className="mb-5">
      <p className={`text-xs font-medium mb-3 tracking-wide uppercase ${tc.textFaint}`}>
        {t.app.bartenderLabel}
      </p>

      <div className="grid grid-cols-3 gap-2">
        {bartenders.map((b: Bartender, i: number) => {
          const isSel = selectedId === b.id;
          return (
            <motion.button
              key={b.id}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.3, ease: 'easeOut' }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelect(isSel ? null : b.id)}
              className={`
                relative flex flex-col items-center gap-1 px-2 py-3
                rounded-xl border text-center transition-all duration-200
                ${isSel
                  ? isDark
                    ? 'border-[#f5c842] bg-[#f5c842]/15 shadow-md shadow-[#f5c842]/15'
                    : 'border-[#8B6914] bg-[#8B6914]/12 shadow-md shadow-[#8B6914]/10'
                  : isDark
                    ? 'border-[#f5c842]/12 bg-white/3 hover:border-[#f5c842]/35 hover:bg-[#f5c842]/8'
                    : 'border-[#8B6914]/15 bg-white/60 hover:border-[#8B6914]/40 hover:bg-white/90'
                }
              `}
            >
              {isSel && (
                <motion.div
                  layoutId="bartender-active"
                  className={`absolute inset-0 rounded-xl ${isDark ? 'bg-[#f5c842]/8' : 'bg-[#8B6914]/8'}`}
                />
              )}

              <span className="text-xl relative z-10">{b.emoji}</span>
              <span className={`text-[11px] font-bold leading-tight relative z-10 ${
                isSel ? isDark ? 'text-[#f5c842]' : 'text-[#6b4f0a]' : tc.textPrimary
              }`}>{b.name}</span>
              <span className={`text-[10px] leading-tight relative z-10 ${
                isSel ? isDark ? 'text-[#f5c842]/75' : 'text-[#8B6914]/80' : tc.textFaint
              }`}>{b.title}</span>

              {isSel && (
                <motion.div
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  className={`absolute top-1.5 right-1.5 w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                    isDark ? 'bg-[#f5c842] text-[#000308]' : 'bg-[#8B6914] text-white'
                  }`}
                >✓</motion.div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Descripción del bartender seleccionado */}
      {selectedId && (() => {
        const b = bartenders.find(x => x.id === selectedId);
        if (!b) return null;
        return (
          <motion.p
            key={b.id}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-[11px] mt-2.5 px-3 py-2 rounded-lg border leading-relaxed
              ${isDark
                ? 'border-[#f5c842]/12 bg-[#f5c842]/5 text-[#f5c842]/65'
                : 'border-[#8B6914]/12 bg-[#8B6914]/5 text-[#6b4f0a]/70'}`}
          >
            {b.emoji} <strong>{b.name}</strong> — {b.desc}
          </motion.p>
        );
      })()}
    </div>
  );
}
