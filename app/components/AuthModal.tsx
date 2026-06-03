'use client';

import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useApp } from '@/app/context/AppContext';

interface AuthModalProps {
  onAuthSuccess: () => void;
}

// ── Icono ojo para mostrar/ocultar contraseña ────────────────────────────────
function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
      <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  );
}

// ── Fortaleza de contraseña ──────────────────────────────────────────────────
function passwordStrength(pwd: string): 0 | 1 | 2 | 3 {
  if (!pwd) return 0;
  if (pwd.length < 6) return 1;
  const hasUpper   = /[A-Z]/.test(pwd);
  const hasLower   = /[a-z]/.test(pwd);
  const hasNumber  = /[0-9]/.test(pwd);
  const hasSpecial = /[^A-Za-z0-9]/.test(pwd);
  const score = [hasUpper, hasLower, hasNumber, hasSpecial].filter(Boolean).length;
  if (pwd.length >= 10 && score >= 3) return 3;
  if (pwd.length >= 8  && score >= 2) return 2;
  return 1;
}

// ── Componente principal ─────────────────────────────────────────────────────
export default function AuthModal({ onAuthSuccess }: AuthModalProps) {
  const { t, tc, isDark, toggleTheme, locale, setLocale } = useApp();
  const a    = t.auth;
  const isEs = locale === 'es';

  const [tab,             setTab]             = useState<'login' | 'register'>('login');
  const [email,           setEmail]           = useState('');
  const [password,        setPassword]        = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass,        setShowPass]        = useState(false);
  const [showConfirm,     setShowConfirm]     = useState(false);
  const [loading,         setLoading]         = useState(false);
  const [error,           setError]           = useState('');
  const [successMsg,      setSuccessMsg]      = useState('');

  // ── Helpers ────────────────────────────────────────────────────────────────
  const resetForm = useCallback(() => {
    setEmail(''); setPassword(''); setConfirmPassword('');
    setError(''); setSuccessMsg('');
    setShowPass(false); setShowConfirm(false);
  }, []);

  const switchTab = (next: 'login' | 'register') => { setTab(next); resetForm(); };

  const translateError = (msg: string): string => {
    const e = a.errors;
    if (msg.includes('Invalid login credentials')) return e.invalidCredentials;
    if (msg.includes('Email not confirmed'))        return e.emailNotConfirmed;
    if (msg.includes('User already registered'))    return e.alreadyRegistered;
    if (msg.includes('Password should be'))         return e.weakPassword;
    if (msg.includes('Unable to validate'))         return e.invalidEmail;
    return msg;
  };

  // ── Validación en tiempo real ──────────────────────────────────────────────
  const emailValid    = email.trim().length === 0 || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const passesMatch   = tab === 'register' && confirmPassword.length > 0 && password !== confirmPassword;
  const strength      = tab === 'register' ? passwordStrength(password) : 0;
  const strengthLabel = isEs
    ? ['', 'Débil', 'Regular', 'Fuerte'][strength]
    : ['', 'Weak', 'Fair', 'Strong'][strength];
  const strengthColor = ['', 'bg-red-500', 'bg-amber-400', 'bg-emerald-500'][strength];

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) return;
    setLoading(true); setError('');
    const { error: err } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });
    setLoading(false);
    if (err) { setError(translateError(err.message)); return; }
    onAuthSuccess();
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) return;
    if (password !== confirmPassword) { setError(a.errors.passwordMismatch); return; }
    if (password.length < 6)          { setError(a.errors.passwordTooShort);  return; }
    setLoading(true); setError('');
    const { data, error: err } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
    });
    setLoading(false);
    if (err) { setError(translateError(err.message)); return; }
    // Si la confirmación de email está desactivada en Supabase → sesión inmediata
    if (data.session) { onAuthSuccess(); return; }
    // Si requiere confirmación → mostrar instrucciones claras
    setSuccessMsg(a.accountCreated);
  };

  // ── Clases de tema reutilizables ───────────────────────────────────────────
  const accent     = isDark ? '#f5c842' : '#8B6914';
  const inputBase  = `w-full px-4 py-3 rounded-xl border-2 outline-none text-sm transition-all duration-150 ${tc.inputBg}`;
  const labelBase  = `block text-xs font-semibold uppercase tracking-wider mb-1.5 ${tc.textMuted}`;
  const divider    = isDark ? 'border-[#f5c842]/10' : 'border-[#8B6914]/12';

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 ${tc.pageBg}`}>

      {/* ── Toggles flotantes ── */}
      <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
        <button
          onClick={() => setLocale(locale === 'es' ? 'en' : 'es')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${tc.btnToggle}`}
        >
          {locale === 'es' ? '🇬🇧 EN' : '🇪🇸 ES'}
        </button>
        <button
          onClick={toggleTheme}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${tc.btnToggle}`}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>

      <div className="w-full max-w-md">

        {/* ── Header ── */}
        <div className="text-center mb-8">
          <div className="text-7xl mb-4 animate-bounce">🍸</div>
          <h1 className={`text-4xl font-bold font-serif ${tc.textTitle} ${tc.titleGlow}`}>
            {t.app.title}
          </h1>
          <p className={`mt-2 text-sm ${tc.textTagline}`}>{a.tagline}</p>
        </div>

        {/* ── Card ── */}
        <div className={`rounded-2xl shadow-2xl overflow-hidden ${tc.cardBg}`}>

          {/* Tabs */}
          <div className={`flex border-b ${divider}`}>
            {(['login', 'register'] as const).map((tabId) => (
              <button
                key={tabId}
                onClick={() => switchTab(tabId)}
                className={`
                  flex-1 py-4 text-sm font-bold transition-all duration-200
                  ${tab === tabId
                    ? `border-b-2 ${isDark
                        ? 'border-[#f5c842] text-[#f5c842] bg-[#f5c842]/8'
                        : 'border-[#8B6914] text-[#6b4f0a] bg-[#8B6914]/6'}`
                    : `border-b-2 border-transparent ${tc.textFaint} hover:${tc.textMuted}`
                  }
                `}
              >
                {tabId === 'login' ? a.signIn : a.createAccount}
              </button>
            ))}
          </div>

          {/* ── Estado de éxito (registro con confirmación de email) ── */}
          {successMsg ? (
            <div className="p-8 text-center space-y-5">
              <div className="text-6xl">📬</div>
              <div>
                <p className={`font-bold text-base mb-1 ${tc.textTitle}`}>
                  {isEs ? '¡Casi listo!' : 'Almost there!'}
                </p>
                <p className={`text-sm leading-relaxed ${tc.textMuted}`}>{successMsg}</p>
              </div>
              <p className={`text-xs ${tc.textFaint}`}>
                {isEs
                  ? 'Revisa también la carpeta de spam si no ves el correo.'
                  : 'Also check your spam folder if you don\'t see the email.'}
              </p>
              <button
                onClick={() => { setSuccessMsg(''); setTab('login'); setEmail(''); setPassword(''); }}
                className={`w-full font-bold py-3 rounded-xl text-sm transition-all ${tc.btnPrimary}`}
              >
                {a.signIn}
              </button>
            </div>

          ) : (

            /* ── Formulario ── */
            <div className="p-8">

              {/* Error */}
              {error && (
                <div className={`mb-5 flex items-start gap-3 px-4 py-3 rounded-xl text-sm border ${tc.errorBox}`}>
                  <span className="mt-0.5 shrink-0">⚠</span>
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={tab === 'login' ? handleLogin : handleRegister} className="space-y-5" noValidate>

                {/* Email */}
                <div>
                  <label htmlFor="auth-email" className={labelBase}>{a.email}</label>
                  <input
                    id="auth-email"
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    placeholder={a.emailPlaceholder}
                    required
                    disabled={loading}
                    autoComplete="email"
                    autoFocus
                    style={{ borderColor: !emailValid ? '#ef4444' : undefined }}
                    className={inputBase}
                  />
                  {!emailValid && (
                    <p className="mt-1.5 text-xs text-red-500">
                      {isEs ? 'Formato de email inválido.' : 'Invalid email format.'}
                    </p>
                  )}
                </div>

                {/* Contraseña */}
                <div>
                  <label htmlFor="auth-password" className={labelBase}>{a.password}</label>
                  <div className="relative">
                    <input
                      id="auth-password"
                      type={showPass ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => { setPassword(e.target.value); setError(''); }}
                      placeholder="••••••••"
                      required
                      disabled={loading}
                      autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
                      className={`${inputBase} pr-11`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(v => !v)}
                      tabIndex={-1}
                      aria-label={showPass
                        ? (isEs ? 'Ocultar contraseña' : 'Hide password')
                        : (isEs ? 'Mostrar contraseña' : 'Show password')}
                      style={{ color: accent }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-90 transition-opacity"
                    >
                      <EyeIcon open={showPass} />
                    </button>
                  </div>

                  {/* Indicador de fortaleza (solo en registro) */}
                  {tab === 'register' && password.length > 0 && (
                    <div className="mt-2 space-y-1">
                      <div className="flex gap-1">
                        {[1, 2, 3].map((level) => (
                          <div
                            key={level}
                            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                              strength >= level
                                ? strengthColor
                                : isDark ? 'bg-white/10' : 'bg-black/10'
                            }`}
                          />
                        ))}
                      </div>
                      <p className={`text-xs ${
                        strength === 1 ? 'text-red-500'
                        : strength === 2 ? 'text-amber-500'
                        : 'text-emerald-500'
                      }`}>
                        {strengthLabel}
                        {strength < 2 && (
                          <span className={`ml-1 ${tc.textFaint}`}>
                            — {isEs ? 'añade mayúsculas, números o símbolos' : 'add uppercase, numbers or symbols'}
                          </span>
                        )}
                      </p>
                    </div>
                  )}
                </div>

                {/* Confirmar contraseña (solo registro) */}
                {tab === 'register' && (
                  <div>
                    <label htmlFor="auth-confirm" className={labelBase}>{a.confirmPassword}</label>
                    <div className="relative">
                      <input
                        id="auth-confirm"
                        type={showConfirm ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => { setConfirmPassword(e.target.value); setError(''); }}
                        placeholder="••••••••"
                        required
                        disabled={loading}
                        autoComplete="new-password"
                        style={{ borderColor: passesMatch ? '#ef4444' : undefined }}
                        className={`${inputBase} pr-11`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm(v => !v)}
                        tabIndex={-1}
                        aria-label={showConfirm
                          ? (isEs ? 'Ocultar contraseña' : 'Hide password')
                          : (isEs ? 'Mostrar contraseña' : 'Show password')}
                        style={{ color: accent }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-90 transition-opacity"
                      >
                        <EyeIcon open={showConfirm} />
                      </button>
                    </div>
                    {passesMatch && (
                      <p className="mt-1.5 text-xs text-red-500">
                        {a.errors.passwordMismatch}
                      </p>
                    )}
                    {!passesMatch && confirmPassword.length > 0 && password === confirmPassword && (
                      <p className="mt-1.5 text-xs text-emerald-500">
                        ✓ {isEs ? 'Las contraseñas coinciden' : 'Passwords match'}
                      </p>
                    )}
                  </div>
                )}

                {/* Botón submit */}
                <button
                  type="submit"
                  disabled={loading || !emailValid || (tab === 'register' && passesMatch)}
                  className={`
                    w-full font-bold py-3.5 px-6 rounded-xl text-sm
                    transition-all duration-200
                    disabled:opacity-50 disabled:cursor-not-allowed
                    ${tc.btnPrimary}
                  `}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      {tab === 'login' ? a.signingIn : a.creatingAccount}
                    </span>
                  ) : (
                    tab === 'login' ? a.enterBar : a.createMyAccount
                  )}
                </button>
              </form>

              {/* Enlace cambio de tab */}
              <p className={`mt-5 text-center text-xs ${tc.textFaint}`}>
                {tab === 'login' ? (
                  <>
                    {a.noAccount}{' '}
                    <button
                      onClick={() => switchTab('register')}
                      style={{ color: accent }}
                      className="underline font-medium hover:opacity-80 transition-opacity"
                    >
                      {a.signUpFree}
                    </button>
                  </>
                ) : (
                  <>
                    {a.haveAccount}{' '}
                    <button
                      onClick={() => switchTab('login')}
                      style={{ color: accent }}
                      className="underline font-medium hover:opacity-80 transition-opacity"
                    >
                      {a.signInLink}
                    </button>
                  </>
                )}
              </p>

              {/* Nota de privacidad */}
              <p className={`mt-4 text-center text-xs leading-relaxed ${tc.textFaint} opacity-70`}>
                {isEs
                  ? 'Tu email solo se usa para acceder a tu cuenta. No enviamos spam.'
                  : 'Your email is only used to access your account. No spam, ever.'}
              </p>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}
