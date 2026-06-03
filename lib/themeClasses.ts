/** Devuelve el conjunto de clases Tailwind según el tema activo */
export function getThemeClasses(isDark: boolean) {
  return {
    // ────────────────────────────────────────────────────────────────────────
    // FONDOS
    // ────────────────────────────────────────────────────────────────────────

    /** Fondo de toda la página */
    pageBg: isDark
      ? 'bg-gradient-to-br from-[#000308] via-[#000c1f] to-[#000614]'
      : 'bg-gradient-to-br from-[#7a4206] via-[#a06010] to-[#7a3e04]',

    /** Tarjeta principal (formulario + receta) */
    cardBg: isDark
      ? 'bg-[#000510]/70 backdrop-blur-md border border-[#f5c842]/20'
      : 'bg-[#fef7e8]/96 backdrop-blur-xl border border-[#c9a227]/30 shadow-2xl shadow-[#7a4206]/30',

    /** Panel lateral del catálogo */
    catalogBg: isDark
      ? 'bg-[#00050f]/75 backdrop-blur-sm border border-[#f5c842]/20'
      : 'bg-[#fef9f0]/97 backdrop-blur-sm border border-[#c9a227]/22 shadow-xl shadow-[#7a4206]/20',

    /** Campo de texto */
    inputBg: isDark
      ? 'bg-[#00061a] text-[#f5c842] placeholder-[#f5c842]/40 border-[#1a3a6a] focus:border-[#f5c842]'
      : 'bg-white/90 text-[#2d1600] placeholder-[#a07820]/45 border-[#c9a227]/35 focus:border-[#a06010] shadow-inner',

    /** Caja de la receta */
    recipeBox: isDark
      ? 'bg-[#000308]/60 border border-[#f5c842]/20'
      : 'bg-[#fdf5e0]/80 border border-[#c9a227]/25',

    /** Caja de error */
    errorBox: isDark
      ? 'bg-red-900/40 border-red-500/30 text-red-300'
      : 'bg-red-50 border-red-300/60 text-red-700',

    // ────────────────────────────────────────────────────────────────────────
    // TEXTO
    // ────────────────────────────────────────────────────────────────────────

    textPrimary:     isDark ? 'text-[#f5c842]'    : 'text-[#2d1600]',
    textTitle:       isDark ? 'text-[#f5c842]'    : 'text-[#2d1600]',
    textTagline:     isDark ? 'text-[#f5c842]/85' : 'text-[#6b3e08]',
    textLabel:       isDark ? 'text-[#f5c842]'    : 'text-[#4a2a04]',
    textMuted:       isDark ? 'text-[#f5c842]/60' : 'text-[#7a5010]',
    textFaint:       isDark ? 'text-[#f5c842]/40' : 'text-[#9d7030]/80',
    textSub:         isDark ? 'text-[#f5c842]/50' : 'text-[#7a5010]/85',
    textRecipe:      isDark ? 'text-[#f5c842]/90' : 'text-[#2d1600]/88',
    textSpinner:     isDark ? 'text-[#f5c842]/75' : 'text-[#a06010]',
    textRecommTitle: isDark ? 'text-[#f5c842]'    : 'text-[#2d1600]',

    // ────────────────────────────────────────────────────────────────────────
    // BORDES
    // ────────────────────────────────────────────────────────────────────────

    borderAccent:  isDark ? 'border-[#f5c842]/20' : 'border-[#c9a227]/30',
    borderDivider: isDark ? 'border-[#f5c842]/10' : 'border-[#c9a227]/20',
    borderImg:     isDark ? 'border-[#f5c842]/40' : 'border-[#c9a227]/45',
    borderThumb:   isDark ? 'border-[#f5c842]/20' : 'border-[#c9a227]/25',

    // ────────────────────────────────────────────────────────────────────────
    // BOTONES
    // ────────────────────────────────────────────────────────────────────────

    /** CTA principal — pedir cóctel */
    btnPrimary: isDark
      ? 'bg-gradient-to-r from-[#f5c842] to-[#d4a832] hover:from-[#e6b830] hover:to-[#c49628] border border-[#f5c842]/50 text-[#000510] shadow-lg shadow-[#f5c842]/20'
      : 'bg-gradient-to-r from-[#a06010] to-[#7a4206] hover:from-[#8c520a] hover:to-[#6a3604] border border-[#c9a227]/40 text-[#fef7e8] font-bold tracking-wide shadow-xl shadow-[#7a4206]/40',

    /** Botón cerrar sesión */
    btnSignOut: isDark
      ? 'border-[#f5c842]/20 text-[#f5c842]/60 hover:border-[#f5c842]/50 hover:text-[#f5c842]'
      : 'border-[#c9a227]/35 text-[#7a5010] hover:border-[#a06010]/60 hover:text-[#2d1600] hover:bg-[#f5e8c0]/50',

    /** Botón toggle tema/idioma */
    btnToggle: isDark
      ? 'bg-[#f5c842]/10 border border-[#f5c842]/25 text-[#f5c842]/80 hover:bg-[#f5c842]/20 hover:text-[#f5c842]'
      : 'bg-[#fef0c8]/80 border border-[#c9a227]/35 text-[#6b3e08] hover:bg-[#fde8a8] hover:text-[#2d1600] hover:border-[#a06010]/60',

    // ────────────────────────────────────────────────────────────────────────
    // AVATAR & SPINNER
    // ────────────────────────────────────────────────────────────────────────

    avatar: isDark
      ? 'bg-[#f5c842]/20 border border-[#f5c842]/40 text-[#f5c842]'
      : 'bg-[#f5e8c0] border border-[#c9a227]/50 text-[#6b3e08] font-bold',

    spinner: isDark ? 'border-[#f5c842]' : 'border-[#a06010]',

    // ────────────────────────────────────────────────────────────────────────
    // CATÁLOGO — tarjetas individuales
    // ────────────────────────────────────────────────────────────────────────

    catalogCard: (isActive: boolean) => isDark
      ? isActive
        ? 'border-[#f5c842]/60 bg-[#f5c842]/10 shadow-md shadow-[#f5c842]/10'
        : 'border-[#f5c842]/15 bg-black/30 hover:border-[#f5c842]/35 hover:bg-black/50'
      : isActive
        ? 'border-[#a06010]/55 bg-[#fdf0d0] shadow-md shadow-[#7a4206]/15'
        : 'border-[#c9a227]/20 bg-white/70 hover:border-[#a06010]/45 hover:bg-[#fef7e8]',

    thumbBg: isDark ? 'bg-[#000c1f]' : 'bg-[#f5ead5]',

    catalogCardTitle: (isActive: boolean) => isDark
      ? isActive ? 'text-[#f5c842]' : 'text-[#f5c842]/85'
      : isActive ? 'text-[#2d1600]' : 'text-[#4a2a04]',

    btnView: (isActive: boolean) => isDark
      ? isActive
        ? 'bg-[#f5c842]/20 text-[#f5c842]'
        : 'text-[#f5c842]/70 hover:bg-[#f5c842]/10 hover:text-[#f5c842]'
      : isActive
        ? 'bg-[#f0e0b0] text-[#2d1600] font-semibold'
        : 'text-[#7a5010] hover:bg-[#fef0c8]/70 hover:text-[#2d1600]',

    // ────────────────────────────────────────────────────────────────────────
    // EFECTOS
    // ────────────────────────────────────────────────────────────────────────

    titleGlow: isDark
      ? 'drop-shadow-[0_0_18px_#f5c84240]'
      : 'drop-shadow-[0_2px_20px_#7a420640]',
  };
}

export type ThemeClasses = ReturnType<typeof getThemeClasses>;
