import React, { useState } from 'react';
import { Shield, KeyRound, Mail, AlertTriangle, Cpu, CircleCheck, User, Tag, Gamepad2 } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginScreenProps {
  onLoginSuccess: (
    token: string, 
    email: string, 
    customProfile?: { username: string; clanTag: string; mainGame: 'CS2' | 'Valorant' | 'Dota 2' | 'LoL' }
  ) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [clanTag, setClanTag] = useState('');
  const [mainGame, setMainGame] = useState<'CS2' | 'Valorant' | 'Dota 2' | 'LoL'>('CS2');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Zəhmət olmasa, e-poçt ünvanınızı daxil edin.');
      return;
    }
    if (!password) {
      setError('Zəhmət olmasa, şifrənizi daxil edin.');
      return;
    }

    // Basic email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Düzgün e-poçt formatı daxil edin (məs: kiber@eturnir.az).');
      return;
    }

    if (password.length < 6) {
      setError('Şifrə ən azı 6 simvoldan ibarət olmalıdır.');
      return;
    }

    if (isRegister) {
      if (!username || username.trim().length < 3) {
        setError('Oyunçu adı ən azı 3 simvoldan ibarət olmalıdır.');
        return;
      }
      if (clanTag && clanTag.trim().length > 4) {
        setError('Klan taqı maksimum 4 simvoldan ibarət olmalıdır.');
        return;
      }
    }

    setLoading(true);

    // Simulate token-based authentication state
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        // Generate mock JWT token
        const mockToken = `eyKiberidmanToken_${btoa(email)}_${Date.now()}`;
        if (isRegister) {
          onLoginSuccess(mockToken, email, {
            username: username.trim(),
            clanTag: clanTag.trim().toUpperCase() || 'IND',
            mainGame
          });
        } else {
          onLoginSuccess(mockToken, email);
        }
      }, 1000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#090a0f] flex flex-col justify-center items-center px-4 relative overflow-hidden font-sans">
      {/* Decorative Cinematic Background Grid/Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.15)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-[#7c3aed] to-[#c084fc] rounded-full blur-[160px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-[#ef4444] to-[#f59e0b] rounded-full blur-[160px] opacity-10 pointer-events-none" />

      {/* Cyber Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-[#12141c] border border-slate-800 shadow-lg shadow-violet-500/10 mb-4">
            <Cpu className="w-10 h-10 text-violet-400 animate-pulse" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-wider bg-gradient-to-r from-violet-400 via-fuchsia-400 to-amber-400 bg-clip-text text-transparent font-display">
            E-TURNİR
          </h1>
          <p className="text-slate-400 text-sm mt-2 uppercase tracking-widest font-mono">
            Kiberidman İdarəetmə Portalı
          </p>
        </div>

        {/* Login/Register Card */}
        <div className="bg-[#12141c] border border-slate-800 shadow-2xl rounded-2xl p-8 relative overflow-hidden">
          {/* Top glow strip */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#7c3aed] via-[#c084fc] to-[#f59e0b]" />

          {/* Form Tabs */}
          <div className="flex border-b border-slate-800/80 mb-6">
            <button 
              type="button"
              onClick={() => { setIsRegister(false); setError(''); }}
              className={`flex-1 pb-3 text-xs uppercase tracking-widest font-bold font-mono border-b-2 transition duration-300 cursor-pointer ${!isRegister ? 'border-violet-500 text-white' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
            >
              Portala Giriş
            </button>
            <button 
              type="button"
              onClick={() => { setIsRegister(true); setError(''); }}
              className={`flex-1 pb-3 text-xs uppercase tracking-widest font-bold font-mono border-b-2 transition duration-300 cursor-pointer ${isRegister ? 'border-violet-500 text-white' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
            >
              Yeni Qeydiyyat
            </button>
          </div>

          <div className="mb-6 text-center">
            <h2 className="text-xl font-bold text-white font-display">
              {isRegister ? 'Oyunçu Qeydiyyatı' : 'Giriş Qapısı'}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              {isRegister ? 'Kiberidmançı olaraq qeydiyyatdan keçin və Liderlər Lövhəsinə qoşulun' : 'Platformaya daxil olmaq üçün məlumatları doldurun'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" id="login-form">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5 font-mono">
                E-POÇT ÜNVANI
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading || success}
                  className="w-full bg-[#090a0f] text-white pl-10 pr-4 py-2.5 rounded-xl border border-slate-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 focus:outline-none transition-all duration-300 font-mono text-sm"
                  placeholder="kiberidmanci@eturnir.az"
                />
              </div>
            </div>

            {/* Registration fields */}
            {isRegister && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-4"
              >
                {/* Username Field */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5 font-mono">
                    OYUNÇU ADI / NICKNAME
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      disabled={loading || success}
                      className="w-full bg-[#090a0f] text-white pl-10 pr-4 py-2.5 rounded-xl border border-slate-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 focus:outline-none transition-all duration-300 font-mono text-sm"
                      placeholder="Məs: AzeGladiator"
                    />
                  </div>
                </div>

                {/* Clan Tag & Main Game in Two Columns */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Clan Tag */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5 font-mono">
                      KLAN TAĞI
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                        <Tag className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        value={clanTag}
                        onChange={(e) => setClanTag(e.target.value.substring(0, 4))}
                        disabled={loading || success}
                        className="w-full bg-[#090a0f] text-white pl-10 pr-4 py-2.5 rounded-xl border border-slate-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 focus:outline-none transition-all duration-300 font-mono text-sm uppercase"
                        placeholder="Məs: GNJ"
                      />
                    </div>
                  </div>

                  {/* Main Game Selection */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5 font-mono">
                      ƏSAS OYUN
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                        <Gamepad2 className="w-4 h-4" />
                      </div>
                      <select
                        value={mainGame}
                        onChange={(e) => setMainGame(e.target.value as any)}
                        disabled={loading || success}
                        className="w-full bg-[#090a0f] text-white pl-10 pr-4 py-2.5 rounded-xl border border-slate-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 focus:outline-none transition-all duration-300 font-mono text-sm cursor-pointer appearance-none"
                      >
                        <option value="CS2">CS2</option>
                        <option value="Valorant">Valorant</option>
                        <option value="Dota 2">Dota 2</option>
                        <option value="LoL">LoL</option>
                      </select>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Password Field */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                  ŞİFRƏ
                </label>
                {!isRegister && (
                  <span className="text-[10px] text-violet-400 hover:underline cursor-pointer font-medium font-mono">
                    Şifrəni unutmusunuz?
                  </span>
                )}
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading || success}
                  className="w-full bg-[#090a0f] text-white pl-10 pr-4 py-2.5 rounded-xl border border-slate-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 focus:outline-none transition-all duration-300 font-mono text-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Error Notification */}
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-red-950/40 border border-red-500/30 rounded-xl flex items-start gap-2.5 text-xs text-red-300"
              >
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{error}</span>
              </motion.div>
            )}

            {/* Success Animation */}
            {success && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3 bg-emerald-950/40 border border-emerald-500/30 rounded-xl flex items-center gap-2.5 text-xs text-emerald-300 font-medium"
              >
                <CircleCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{isRegister ? 'Qeydiyyat uğurludur! Kiberidmançı profiliniz yaradıldı. Yönləndirilirsiniz...' : 'Giriş uğurludur! Token generasiya edildi. Yönləndirilirsiniz...'}</span>
              </motion.div>
            )}

            {/* Submit Button */}
            <button
              id="btn-login-submit"
              type="submit"
              disabled={loading || success}
              className="w-full relative group overflow-hidden py-3 px-4 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#c084fc] text-white font-bold text-sm uppercase tracking-wider transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/25 active:scale-[0.98] cursor-pointer disabled:opacity-50 font-display"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Sistem yoxlanılır...</span>
                </div>
              ) : (
                <span>{isRegister ? 'Qeydiyyatı Tamamla' : 'Portala Daxil Ol'}</span>
              )}
              {/* Glowing hover border */}
              <div className="absolute inset-0 w-full h-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </form>

          {/* Bottom Security Info */}
          <div className="mt-6 pt-5 border-t border-slate-800 text-center text-[11px] text-slate-500 flex items-center justify-center gap-1.5 font-mono">
            <Shield className="w-3.5 h-3.5 text-violet-400/60" />
            <span>Anti-Cheat & SSL Şifrələmə Aktivdir</span>
          </div>
        </div>


      </motion.div>
    </div>
  );
}
