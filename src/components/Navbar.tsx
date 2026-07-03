import React, { useState, useEffect } from 'react';
import { Bell, Search, Clock, Cpu, Users2, Shield, Sparkles, X, Check, Menu, Palette, Gamepad2, AlertTriangle, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GameInvite } from '../types';

interface AlertMessage {
  id: string;
  title: string;
  body: string;
  time: string;
  type: 'live' | 'dispute' | 'system' | 'general';
  unread: boolean;
}

interface NavbarProps {
  currentTab: string;
  userRole: 'public' | 'admin' | 'player';
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onAlertTriggered?: (title: string, body: string) => void;
  onToggleSidebar?: () => void;
  activeTheme: 'violet' | 'gold' | 'red';
  setActiveTheme: (theme: 'violet' | 'gold' | 'red') => void;
  gameInvites?: GameInvite[];
  onAcceptInvite?: (id: string) => void;
  onDeclineInvite?: (id: string) => void;
}

export default function Navbar({ 
  currentTab, 
  userRole, 
  searchTerm, 
  setSearchTerm,
  onToggleSidebar,
  activeTheme,
  setActiveTheme,
  gameInvites = [],
  onAcceptInvite,
  onDeclineInvite
}: NavbarProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showThemeSelector, setShowThemeSelector] = useState(false);
  const [activeNotifTab, setActiveNotifTab] = useState<'system' | 'invites'>('system');
  const [alerts, setAlerts] = useState<AlertMessage[]>([
    {
      id: 'n-1',
      title: '🔴 CANLI MATÇ BAŞLADI',
      body: 'Qarabağ Sparks vs Baku Firebirds yarımfinal qarşılaşması (Sunset xəritəsi) başladı!',
      time: 'İndi',
      type: 'live',
      unread: true
    },
    {
      id: 'n-2',
      title: '⚠️ MÜBAHİSƏ BİLETİ (TKT-101)',
      body: 'Sumqayıt Synth kapitanı Elixir tərəfindən "Hacking/Cheat" şikayəti qeydə alındı.',
      time: '3 dəq əvvəl',
      type: 'dispute',
      unread: true
    },
    {
      id: 'n-3',
      title: '⚡ SERVER GECEKƏSİ NORMAL',
      body: 'Baku-Edge-01 serverinin gecikməsi stabil 4ms olaraq ölçülür.',
      time: '12 dəq əvvəl',
      type: 'system',
      unread: false
    },
    {
      id: 'n-4',
      title: '🏆 TURNİR QEYDİYYATI',
      body: 'Baku Masters: CS2 Arena turnirinə qeydiyyat 54/64 komandaya çatdı.',
      time: '1 saat əvvəl',
      type: 'general',
      unread: false
    }
  ]);

  const [timeStr, setTimeStr] = useState('');

  // Clock simulation
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString('az-AZ', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const unreadCount = alerts.filter(a => a.unread).length;
  const pendingInvitesCount = gameInvites.filter(i => i.status === 'pending' && i.isIncoming).length;
  const totalUnreadCount = unreadCount + pendingInvitesCount;

  const markAllRead = () => {
    setAlerts(alerts.map(a => ({ ...a, unread: false })));
  };

  const deleteAlert = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setAlerts(alerts.filter(a => a.id !== id));
  };

  const getPageTitle = () => {
    switch (currentTab) {
      case 'live-center': return 'Canlı Matç Mərkəzi';
      case 'leaderboard': return 'Qlobal Liderlər Lövhəsi';
      case 'admin-hub': return 'Təşkilatçı və Admin Hub-ı';
      case 'player-profile': return 'Pro Gamer Profili';
      case 'squad-manage': return 'Klan və Squad Meneceri';
      case 'arena-reg': return 'Arena Turnirləri & Qeydiyyat';
      case 'strategy-center': return 'Taktiki Mərkəz & Akademiya';
      case 'esports-shop': return 'ETP Mükafat Mağazası';
      case 'news-feed': return 'Kiberidman Media Lenti';
      default: return 'Esports Portal';
    }
  };

  return (
    <header 
      id="global-navbar"
      className="h-20 bg-[#090a0f] border-b border-slate-800 sticky top-0 right-0 z-20 flex items-center justify-between px-4 lg:px-8 gap-3 font-sans"
    >
      {/* Mobile Hamburger menu */}
      <button
        onClick={onToggleSidebar}
        className="lg:hidden p-2 rounded-lg bg-[#12141c] border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors shrink-0 cursor-pointer"
        aria-label="Menyu"
      >
        <Menu className="w-4.5 h-4.5" />
      </button>

      {/* Title / Current Tab Indicator */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
        <div className="h-4 w-1 bg-accent rounded-full shrink-0 shadow-[0_0_8px_var(--theme-accent-glow)]" />
        <div className="min-w-0">
          <h2 className="text-xs sm:text-sm md:text-md font-bold text-white tracking-wide uppercase font-display whitespace-nowrap overflow-hidden text-ellipsis max-w-[110px] xs:max-w-[160px] sm:max-w-[240px] md:max-w-none">
            {getPageTitle()}
          </h2>
          <span className="text-[9px] sm:text-[10px] text-slate-500 font-mono tracking-wider whitespace-nowrap block truncate">
            SİSTEM // PANEL // {userRole.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Global Live Statistics Center - Only visible on very wide displays (2xl) to prevent layout squeezes */}
      <div className="hidden 2xl:flex items-center gap-6 text-slate-400 text-xs border-x border-slate-800 px-6 shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          <span className="font-mono text-white">12,450+</span>
          <span className="text-[10px] text-slate-500">CANLI İZLƏYİCİ</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-emerald-400">4 ms</span>
          <span className="text-[10px] text-slate-500">SERVLƏR GECİKMƏSİ</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Shield className="w-3.5 h-3.5 text-violet-400 animate-pulse" />
          <span className="font-mono text-white text-[11px]">VACNET 3.0</span>
          <span className="text-[10px] text-slate-500">ANTİ-CHEAT AKTİVDİR</span>
        </div>
      </div>

      {/* Control Tools (Search, Clock, Notification Dropdown) */}
      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        {/* Search Input bar */}
        <div className="relative hidden sm:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
            <Search className="w-3.5 h-3.5" />
          </div>
          <input
            id="global-search"
            type="text"
            placeholder="Axtarış..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-[#12141c] text-white pl-9 pr-3 py-1.5 rounded-lg border border-slate-800 text-[11px] focus:outline-none focus:border-violet-500 w-28 xs:w-36 sm:w-44 md:w-52 focus:w-36 sm:focus:w-56 md:focus:w-64 transition-all duration-300 font-mono"
          />
        </div>

        {/* Real-time Server Clock widget */}
        <div className="flex items-center gap-1.5 sm:gap-2 bg-[#12141c] border border-slate-800 px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg text-slate-400 shrink-0 select-none">
          <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400 shrink-0" />
          <span className="text-[10px] sm:text-xs font-mono font-medium text-white">
            {timeStr || "Yüklənir..."}
          </span>
          <span className="text-[8px] sm:text-[9px] text-slate-500 font-mono uppercase">AZT</span>
        </div>

        {/* Dynamic Theme Selector */}
        <div className="relative shrink-0">
          <button
            onClick={() => setShowThemeSelector(!showThemeSelector)}
            className="p-2 rounded-lg bg-[#12141c] border border-slate-800 hover:bg-white/[0.03] transition-all text-slate-300 hover:text-white cursor-pointer flex items-center gap-1.5"
            title="Dinamik Mövzu Seçimi"
          >
            <Palette className="w-3.5 h-3.5 text-[var(--theme-accent,#7c3aed)] animate-pulse" />
            <span className="text-[10px] font-mono uppercase hidden xs:inline text-slate-400">Mövzu</span>
          </button>

          <AnimatePresence>
            {showThemeSelector && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowThemeSelector(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-3 w-56 bg-[#12141c] border border-slate-800 shadow-2xl rounded-2xl p-3.5 z-50 font-sans text-left"
                >
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1.5 mb-2.5 font-mono">Dinamik Mövzu</h4>
                  
                  <div className="space-y-1">
                    {/* Neon Violet */}
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTheme('violet');
                        setShowThemeSelector(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between cursor-pointer transition ${
                        activeTheme === 'violet' ? 'bg-violet-600/10 border border-violet-500/20 text-white font-bold' : 'text-slate-400 hover:bg-white/[0.02] hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-violet-500 shadow-[0_0_8px_rgba(124,58,237,0.6)]" />
                        <span>Neon Bənövşəyi</span>
                      </div>
                      {activeTheme === 'violet' && <Check className="w-3.5 h-3.5 text-violet-400" />}
                    </button>

                    {/* Phoenix Gold */}
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTheme('gold');
                        setShowThemeSelector(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between cursor-pointer transition ${
                        activeTheme === 'gold' ? 'bg-amber-600/10 border border-amber-500/20 text-white font-bold' : 'text-slate-400 hover:bg-white/[0.02] hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
                        <span>Phoenix Qızılı</span>
                      </div>
                      {activeTheme === 'gold' && <Check className="w-3.5 h-3.5 text-amber-400" />}
                    </button>

                    {/* Pulse Red */}
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTheme('red');
                        setShowThemeSelector(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between cursor-pointer transition ${
                        activeTheme === 'red' ? 'bg-red-600/10 border border-red-500/20 text-white font-bold' : 'text-slate-400 hover:bg-white/[0.02] hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]" />
                        <span>Pulse Qırmızı</span>
                      </div>
                      {activeTheme === 'red' && <Check className="w-3.5 h-3.5 text-red-400" />}
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Notification center trigger */}
        <div className="relative shrink-0">
          <button
            id="btn-navbar-notif"
            onClick={() => setShowNotifications(!showNotifications)}
            className={`p-2 rounded-lg bg-[#12141c] border border-slate-800 hover:bg-white/[0.03] transition-all relative cursor-pointer text-slate-300 hover:text-white ${
              totalUnreadCount > 0 ? 'border-violet-500/30' : ''
            }`}
          >
            <Bell className={`w-3.5 h-3.5 ${totalUnreadCount > 0 ? 'animate-bounce text-violet-400' : ''}`} />
            {totalUnreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#7c3aed] text-white font-bold text-[8px] px-1 rounded-full animate-pulse border border-[#090a0f]">
                {totalUnreadCount}
              </span>
            )}
          </button>

          {/* Alerts & Invites Dropdown Drawer */}
          <AnimatePresence>
            {showNotifications && (
              <>
                {/* Click outside backdrop to close */}
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setShowNotifications(false)} 
                />
                
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-3 w-[420px] bg-[#12141c] border border-slate-800 shadow-2xl rounded-2xl overflow-hidden z-50 font-sans"
                >
                  {/* Top Header */}
                  <div className="p-4 bg-[#090a0f] border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-violet-400" />
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Kiberidman Bildiriş Mərkəzi</h4>
                    </div>
                    {activeNotifTab === 'system' && unreadCount > 0 && (
                      <button
                        onClick={markAllRead}
                        className="text-[10px] text-violet-400 hover:text-violet-300 flex items-center gap-1 cursor-pointer font-semibold"
                      >
                        <Check className="w-3 h-3" /> Hamısını oxundu et
                      </button>
                    )}
                  </div>

                  {/* Tab Selector Segmented Bar */}
                  <div className="grid grid-cols-2 p-1.5 bg-[#0e1017] border-b border-slate-800/80">
                    <button
                      onClick={() => setActiveNotifTab('system')}
                      className={`py-1.5 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                        activeNotifTab === 'system'
                          ? 'bg-gradient-to-r from-violet-600 to-purple-500 text-white shadow-md'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Bell className="w-3.5 h-3.5" />
                      <span>Sistem ({unreadCount})</span>
                    </button>
                    <button
                      onClick={() => setActiveNotifTab('invites')}
                      className={`py-1.5 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                        activeNotifTab === 'invites'
                          ? 'bg-gradient-to-r from-violet-600 to-purple-500 text-white shadow-md'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Gamepad2 className="w-3.5 h-3.5" />
                      <span>Oyun Dəvətləri ({gameInvites.length})</span>
                      {pendingInvitesCount > 0 && (
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                      )}
                    </button>
                  </div>

                  {/* Body list based on selected Tab */}
                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-800" id="notif-dropdown-list">
                    {activeNotifTab === 'system' ? (
                      alerts.length === 0 ? (
                        <div className="p-8 text-center text-slate-500 text-xs">
                          Yeni bildiriş tapılmadı.
                        </div>
                      ) : (
                        alerts.map((alert) => (
                          <div 
                            key={alert.id}
                            className={`p-4 transition-all hover:bg-white/[0.02] ${
                              alert.unread ? 'bg-violet-950/10 border-l-2 border-[#7c3aed]' : ''
                            }`}
                          >
                            <div className="flex justify-between items-start gap-2 mb-1">
                              <span className="text-xs font-bold text-white tracking-tight">
                                {alert.title}
                              </span>
                              <div className="flex items-center gap-1.5">
                                <span className="text-[9px] text-slate-500 font-mono shrink-0">{alert.time}</span>
                                <button 
                                  onClick={(e) => deleteAlert(alert.id, e)}
                                  className="text-slate-600 hover:text-red-400 p-0.5 rounded transition cursor-pointer"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed font-sans">
                              {alert.body}
                            </p>
                          </div>
                        ))
                      )
                    ) : (
                      /* Game invitations list */
                      gameInvites.length === 0 ? (
                        <div className="p-10 text-center text-slate-500 text-xs font-sans">
                          <Gamepad2 className="w-8 h-8 text-slate-700 mx-auto mb-2.5 animate-pulse" />
                          Gələn və ya göndərilən oyun dəvəti yoxdur.
                        </div>
                      ) : (
                        gameInvites.map((invite) => (
                          <div key={invite.id} className="p-4 hover:bg-white/[0.01] transition-all flex flex-col gap-2.5">
                            <div className="flex items-start justify-between gap-2">
                              {/* Left profile/recipient */}
                              <div className="flex items-center gap-2.5">
                                {invite.isIncoming ? (
                                  <>
                                    <img
                                      src={invite.sender.avatarUrl}
                                      alt={invite.sender.username}
                                      className="w-8.5 h-8.5 rounded-full border border-slate-700 object-cover"
                                      referrerPolicy="no-referrer"
                                    />
                                    <div>
                                      <div className="flex items-center gap-1">
                                        <span className="text-xs font-bold text-white">{invite.sender.username}</span>
                                        <span className="text-[9px] text-slate-500 font-mono">[{invite.sender.clanTag}]</span>
                                      </div>
                                      <span className="text-[10px] text-slate-400 block font-mono font-medium text-left">
                                        Dəvət göndərdi: <span className="text-violet-400">{invite.game}</span>
                                      </span>
                                    </div>
                                  </>
                                ) : (
                                  <>
                                    <div className="w-8.5 h-8.5 rounded-full bg-violet-950/40 border border-violet-800/50 flex items-center justify-center text-xs text-violet-400 font-black">
                                      {invite.recipient.substring(0, 2).toUpperCase()}
                                    </div>
                                    <div>
                                      <div className="flex items-center gap-1">
                                        <span className="text-xs font-bold text-white">{invite.recipient}</span>
                                        <span className="text-[9px] text-slate-400 font-sans">(Oyunçu)</span>
                                      </div>
                                      <span className="text-[10px] text-slate-400 block font-mono font-medium text-left">
                                        Dəvət etdiniz: <span className="text-violet-400">{invite.game}</span>
                                      </span>
                                    </div>
                                  </>
                                )}
                              </div>

                              {/* Right game badge & timestamp */}
                              <div className="text-right">
                                <span className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded border block mb-1 ${
                                  invite.game === 'CS2' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                                  invite.game === 'Valorant' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                                  invite.game === 'Dota 2' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                  'bg-blue-500/10 text-blue-400 border-blue-500/20'
                                }`}>
                                  {invite.game}
                                </span>
                                <span className="text-[9px] text-slate-500 font-mono block">{invite.timestamp}</span>
                              </div>
                            </div>

                            {/* Status and interactive actions row */}
                            <div className="flex items-center justify-between border-t border-slate-800/50 pt-2 mt-1">
                              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">
                                {invite.isIncoming ? "Gələn Dəvət" : "Göndərilən Dəvət"}
                              </span>

                              <div className="flex gap-2">
                                {invite.status === 'pending' ? (
                                  invite.isIncoming ? (
                                    <>
                                      <button
                                        onClick={() => onDeclineInvite && onDeclineInvite(invite.id)}
                                        className="px-2.5 py-1 rounded bg-red-950/20 border border-red-500/30 hover:bg-red-950/40 text-red-400 hover:text-red-300 font-bold text-[10px] uppercase transition cursor-pointer"
                                      >
                                        Rədd Et
                                      </button>
                                      <button
                                        onClick={() => onAcceptInvite && onAcceptInvite(invite.id)}
                                        className="px-2.5 py-1 rounded bg-emerald-950/20 border border-emerald-500/30 hover:bg-emerald-950/40 text-emerald-400 hover:text-emerald-300 font-bold text-[10px] uppercase transition cursor-pointer flex items-center gap-1"
                                      >
                                        <Check className="w-3 h-3" /> Qəbul Et
                                      </button>
                                    </>
                                  ) : (
                                    <span className="text-[10px] text-amber-400 font-semibold font-mono flex items-center gap-1">
                                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                                      Cavab gözlənilir...
                                    </span>
                                  )
                                ) : invite.status === 'accepted' ? (
                                  <span className="text-[10px] text-emerald-400 font-bold font-mono flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                                    <CheckCircle className="w-3.5 h-3.5" /> Qəbul Edildi
                                  </span>
                                ) : (
                                  <span className="text-[10px] text-slate-500 font-bold font-mono flex items-center gap-1 bg-slate-850 px-2 py-0.5 rounded border border-slate-800">
                                    <AlertTriangle className="w-3.5 h-3.5" /> Rədd Edildi
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        ))
                      )
                    )}
                  </div>

                  {/* Footer */}
                  <div className="p-3 bg-[#090a0f] border-t border-slate-800 text-center">
                    <span className="text-[10px] text-slate-500 font-mono">E-TURNİR REAL-TIME STREAM FEED</span>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
