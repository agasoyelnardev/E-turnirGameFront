import React from 'react';
import { 
  Trophy, 
  Award, 
  ShieldAlert, 
  Users, 
  User, 
  Tv, 
  LogOut, 
  Cpu,
  Layers,
  Sparkles,
  ShoppingBag,
  BookOpen,
  Newspaper,
  Menu,
  X,
  Handshake,
  MessageSquare
} from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  userRole: 'public' | 'admin' | 'player';
  onChangeRole: (role: 'public' | 'admin' | 'player') => void;
  userEmail: string | null;
  onLogout: () => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
}

export default function Sidebar({ 
  currentTab, 
  setCurrentTab, 
  userRole, 
  onChangeRole, 
  userEmail, 
  onLogout,
  isSidebarOpen,
  setIsSidebarOpen
}: SidebarProps) {
  
  // Custom navigation structure based on role-based views
  const navItems = [
    {
      id: 'live-center',
      label: 'Canlı Matç Mərkəzi',
      desc: 'Canlı oyunlar və mötərizələr',
      icon: Tv,
      roles: ['public', 'admin', 'player'],
      color: 'text-rose-400',
      glow: 'shadow-rose-500/25'
    },
    {
      id: 'leaderboard',
      label: 'Liderlər Lövhəsi',
      desc: 'Qlobal sıralama və medallar',
      icon: Award,
      roles: ['public', 'admin', 'player'],
      color: 'text-amber-400',
      glow: 'shadow-amber-500/25'
    },
    {
      id: 'admin-hub',
      label: 'Təşkilatçı Paneli',
      desc: 'Turnir mühərriki və nəzarət',
      icon: ShieldAlert,
      roles: ['admin'],
      color: 'text-violet-400',
      glow: 'shadow-violet-500/25'
    },
    {
      id: 'player-profile',
      label: 'Gamer Profili & Stats',
      desc: 'Şəxsi kart və radar qrafik',
      icon: User,
      roles: ['player', 'admin'],
      color: 'text-emerald-400',
      glow: 'shadow-emerald-500/25'
    },
    {
      id: 'squad-manage',
      label: 'Komanda İdarəetməsi',
      desc: 'Klan yarat və idarə et',
      icon: Users,
      roles: ['player', 'admin'],
      color: 'text-cyan-400',
      glow: 'shadow-cyan-500/25'
    },
    {
      id: 'transfer-market',
      label: 'Transfer Bazarı',
      desc: 'Oyunçu qiymətləri və klub elanları',
      icon: Handshake,
      roles: ['player', 'admin'],
      color: 'text-amber-400',
      glow: 'shadow-amber-500/25'
    },
    {
      id: 'chat-room',
      label: 'Dostlar & Mesajlaşma',
      desc: 'Söhbətlər, klan kanalı və oyun dəvətləri',
      icon: MessageSquare,
      roles: ['player', 'admin'],
      color: 'text-violet-400',
      glow: 'shadow-violet-500/25'
    },
    {
      id: 'arena-reg',
      label: 'Arena Qeydiyyatı',
      desc: 'Aktiv kuboklar və turnirlər',
      icon: Trophy,
      roles: ['player', 'admin'],
      color: 'text-fuchsia-400',
      glow: 'shadow-fuchsia-500/25'
    },
    {
      id: 'strategy-center',
      label: 'Taktika & Akademiya',
      desc: 'Xəritə planları və dərsliklər',
      icon: BookOpen,
      roles: ['public', 'admin', 'player'],
      color: 'text-teal-400',
      glow: 'shadow-teal-500/25'
    },
    {
      id: 'esports-shop',
      label: 'Kiber Bazar Store',
      desc: 'Xal mükafat mağazası',
      icon: ShoppingBag,
      roles: ['public', 'admin', 'player'],
      color: 'text-amber-500',
      glow: 'shadow-amber-500/25'
    },
    {
      id: 'news-feed',
      label: 'Xəbərlər & Media Lenti',
      desc: 'Son kiberidman yenilikləri',
      icon: Newspaper,
      roles: ['public', 'admin', 'player'],
      color: 'text-pink-400',
      glow: 'shadow-pink-500/25'
    }
  ];

  const getRoleBadgeStyle = () => {
    switch(userRole) {
      case 'admin':
        return 'from-amber-500 to-red-500 text-amber-950 border-amber-400/50 shadow-amber-500/20';
      case 'player':
        return 'from-violet-600 to-fuchsia-600 text-violet-100 border-violet-400/50 shadow-violet-500/20';
      default:
        return 'from-slate-700 to-slate-800 text-slate-200 border-slate-600/50 shadow-black/20';
    }
  };

  const getRoleName = () => {
    switch(userRole) {
      case 'admin': return 'BAŞ TƏŞKİLATÇI';
      case 'player': return 'PEŞƏKAR GAMER';
      default: return 'QONAQ İZLƏYİCİ';
    }
  };

  return (
    <aside 
      id="global-sidebar"
      className={`fixed top-0 left-0 bottom-0 w-80 bg-[#12141c] border-r border-slate-800 z-40 flex flex-col justify-between overflow-y-auto font-sans transition-transform duration-300 ${
        isSidebarOpen ? 'translate-x-0 shadow-2xl shadow-purple-500/10' : '-translate-x-full lg:translate-x-0'
      }`}
    >
      {/* Top Brand Logo Section */}
      <div>
        <div className="p-6 border-b border-slate-800 bg-[#090a0f]/40 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="p-2 rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#c084fc] shadow-lg shadow-purple-500/20">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-[#090a0f] animate-ping" />
            </div>
            <div>
              <span className="text-xl font-black tracking-wider bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent font-display">
                E-TURNİR
              </span>
              <div className="text-[9px] text-gray-500 font-mono tracking-widest uppercase">
                Pro Tournament System
              </div>
            </div>
          </div>

          {/* Close button on mobile */}
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Active Role Highlight Card */}
        <div className="p-4 mx-4 my-5 rounded-2xl bg-[#090a0f] border border-slate-800 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-1">
            <Sparkles className="w-3.5 h-3.5 text-violet-400/30" />
          </div>
          <div className="text-[10px] text-gray-500 font-mono tracking-widest mb-1.5 uppercase">Aktiv Rol</div>
          <div className="flex items-center gap-2.5">
            <div className={`text-[10px] font-bold px-2 py-0.5 rounded-md bg-gradient-to-r border shadow-sm ${getRoleBadgeStyle()}`}>
              {getRoleName()}
            </div>
          </div>
          {userEmail && (
            <div className="text-xs text-gray-400 mt-2 truncate font-mono">
              {userEmail}
            </div>
          )}

          {/* Quick Role Switcher for Graduation Presentation */}
          <div className="mt-3 pt-3 border-t border-slate-800">
            <div className="text-[9px] text-gray-500 font-mono tracking-wider mb-2">Sürətli Rol Keçidi (Nümayiş üçün):</div>
            <div className="grid grid-cols-3 gap-1">
              <button 
                onClick={() => { onChangeRole('public'); setCurrentTab('live-center'); setIsSidebarOpen(false); }}
                className={`text-[9px] py-1 rounded transition cursor-pointer ${userRole === 'public' ? 'bg-rose-500/20 text-rose-300 font-bold border border-rose-500/40' : 'bg-[#12141c] text-gray-500 hover:text-gray-300 border border-transparent hover:border-slate-800'}`}
              >
                Qonaq
              </button>
              <button 
                onClick={() => { onChangeRole('player'); setCurrentTab('player-profile'); setIsSidebarOpen(false); }}
                className={`text-[9px] py-1 rounded transition cursor-pointer ${userRole === 'player' ? 'bg-violet-500/20 text-violet-300 font-bold border border-violet-500/40' : 'bg-[#12141c] text-gray-500 hover:text-gray-300 border border-transparent hover:border-slate-800'}`}
              >
                Oyunçu
              </button>
              <button 
                onClick={() => { onChangeRole('admin'); setCurrentTab('admin-hub'); setIsSidebarOpen(false); }}
                className={`text-[9px] py-1 rounded transition cursor-pointer ${userRole === 'admin' ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40' : 'bg-[#12141c] text-gray-500 hover:text-gray-300 border border-transparent hover:border-slate-800'}`}
              >
                Admin
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Link Area */}
        <nav className="px-4 space-y-2">
          {navItems.map((item) => {
            const isVisible = item.roles.includes(userRole);
            if (!isVisible) return null;

            const isActive = currentTab === item.id;
            const IconComponent = item.icon;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-300 group text-left relative cursor-pointer ${
                  isActive 
                    ? 'bg-purple-500/10 text-[#7c3aed] border border-purple-500/20 shadow-lg shadow-purple-500/5' 
                    : 'text-slate-400 hover:bg-[#090a0f] hover:text-white border border-transparent hover:border-slate-800'
                }`}
              >
                {/* Active link side indicator */}
                {isActive && (
                  <div className="absolute right-3 w-1.5 h-1.5 rounded-full bg-[#7c3aed] shadow-sm shadow-purple-500" />
                )}

                {/* Animated Hover Icon status */}
                <div className={`p-1.5 rounded-lg transition-transform duration-300 group-hover:scale-110 shrink-0 ${
                  isActive ? 'bg-[#090a0f] text-[#7c3aed] border border-purple-500/20' : 'text-slate-500 group-hover:text-slate-300'
                }`}>
                  <IconComponent className="w-4 h-4" />
                </div>

                <div className="truncate">
                  <div className={`text-xs font-semibold ${isActive ? 'text-[#7c3aed]' : 'text-slate-300 group-hover:text-white'}`}>
                    {item.label}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5 truncate group-hover:text-slate-400 font-sans">
                    {item.desc}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Logout / Bottom Section */}
      <div className="p-4 border-t border-slate-800 bg-[#090a0f]/40">
        <button
          id="btn-sidebar-logout"
          onClick={onLogout}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-red-950/20 hover:bg-[#ef4444]/20 border border-red-500/10 hover:border-[#ef4444]/30 text-[#ef4444] hover:text-red-300 text-xs font-bold transition-all duration-300 cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Sistemdən Çıxış</span>
          </div>
          <span className="text-[9px] bg-red-500/15 text-red-400 px-1.5 py-0.5 rounded border border-red-500/20 uppercase font-mono">
            Exit
          </span>
        </button>

        <div className="text-center text-[9px] text-slate-500 mt-4 font-mono">
          E-TURNİR v1.4.0 — BURAXILIŞ DEMO
          <br />
          Azerbaijan Esports League © 2026
        </div>
      </div>
    </aside>
  );
}
