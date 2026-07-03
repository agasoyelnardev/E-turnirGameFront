import React, { useState, useEffect } from 'react';
import { 
  INITIAL_LEADERBOARD, 
  INITIAL_TEAMS, 
  INITIAL_MATCHES, 
  INITIAL_CUPS, 
  INITIAL_TICKETS, 
  INITIAL_USER_PROFILE,
  SERVER_STATUS_LOGS,
  INITIAL_TRANSFER_ADS
} from './data/mockData';
import { MatchNode, DisputeTicket, TournamentCup, Team, PlayerProfile, LeaderboardEntry, TransferAd, GameInvite, GameCategory } from './types';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import PublicPortal from './components/PublicPortal';
import AdminPortal from './components/AdminPortal';
import PlayerPortal from './components/PlayerPortal';
import LoginScreen from './components/LoginScreen';
import EsportsShop from './components/EsportsShop';
import StrategyCenter from './components/StrategyCenter';
import NewsFeed from './components/NewsFeed';
import ChatModule from './components/ChatModule';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, ShieldCheck, CheckCircle2, AlertTriangle, XCircle, Gamepad2 } from 'lucide-react';

export default function App() {
  // 1. Simulated Token-Based Authentication States
  const [token, setToken] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  
  // 2. Active Role-Based Navigation States (public, admin, player)
  const [userRole, setUserRole] = useState<'public' | 'admin' | 'player'>('public');
  const [currentTab, setCurrentTab] = useState<string>('live-center');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  // Dynamic Theme State (violet, gold, red)
  const [activeTheme, setActiveTheme] = useState<'violet' | 'gold' | 'red'>(() => {
    return (localStorage.getItem('esports-portal-theme') as 'violet' | 'gold' | 'red') || 'violet';
  });

  // Apply theme-related custom CSS properties dynamically
  useEffect(() => {
    const root = document.documentElement;
    localStorage.setItem('esports-portal-theme', activeTheme);
    
    if (activeTheme === 'gold') {
      root.style.setProperty('--theme-accent', '#f59e0b');
      root.style.setProperty('--theme-accent-hover', '#d97706');
      root.style.setProperty('--theme-accent-glow', 'rgba(245, 158, 11, 0.25)');
      root.style.setProperty('--theme-accent-muted', 'rgba(245, 158, 11, 0.08)');
      
      // Override violet, fuchsia, and purple shades with beautiful gold/amber/orange shades
      const goldColors = {
        '400': '#fbbf24',
        '500': '#f59e0b',
        '600': '#d97706',
        '700': '#b45309',
        '800': '#92400e',
        '900': '#78350f',
        '950': '#451a03'
      };

      Object.entries(goldColors).forEach(([shade, hex]) => {
        root.style.setProperty(`--theme-violet-${shade}`, hex);
        root.style.setProperty(`--color-violet-${shade}`, hex);
        root.style.setProperty(`--color-fuchsia-${shade}`, hex);
        root.style.setProperty(`--color-purple-${shade}`, hex);
      });
    } else if (activeTheme === 'red') {
      root.style.setProperty('--theme-accent', '#ef4444');
      root.style.setProperty('--theme-accent-hover', '#dc2626');
      root.style.setProperty('--theme-accent-glow', 'rgba(239, 68, 68, 0.25)');
      root.style.setProperty('--theme-accent-muted', 'rgba(239, 68, 68, 0.08)');
      
      // Override violet, fuchsia, and purple shades with powerful red/crimson/rose shades
      const redColors = {
        '400': '#f87171',
        '500': '#ef4444',
        '600': '#dc2626',
        '700': '#b91c1c',
        '800': '#991b1b',
        '900': '#7f1d1d',
        '950': '#450a0a'
      };

      Object.entries(redColors).forEach(([shade, hex]) => {
        root.style.setProperty(`--theme-violet-${shade}`, hex);
        root.style.setProperty(`--color-violet-${shade}`, hex);
        root.style.setProperty(`--color-fuchsia-${shade}`, hex);
        root.style.setProperty(`--color-purple-${shade}`, hex);
      });
    } else {
      // violet (default)
      root.style.setProperty('--theme-accent', '#7c3aed');
      root.style.setProperty('--theme-accent-hover', '#6d28d9');
      root.style.setProperty('--theme-accent-glow', 'rgba(124, 58, 237, 0.25)');
      root.style.setProperty('--theme-accent-muted', 'rgba(124, 58, 237, 0.08)');
      
      // Reset to original violet, fuchsia, and purple shades
      const violetColors = {
        '400': '#a78bfa',
        '500': '#8b5cf6',
        '600': '#7c3aed',
        '700': '#6d28d9',
        '800': '#5b21b6',
        '900': '#4c1d95',
        '950': '#2e1065'
      };

      Object.entries(violetColors).forEach(([shade, hex]) => {
        root.style.setProperty(`--theme-violet-${shade}`, hex);
        root.style.setProperty(`--color-violet-${shade}`, hex);
        // Let Tailwind resolve defaults for fuchsia and purple by removing our direct overrides
        root.style.removeProperty(`--color-fuchsia-${shade}`);
        root.style.removeProperty(`--color-purple-${shade}`);
      });
    }
  }, [activeTheme]);

  // 3. Centralized Interactive State Engine
  const [matches, setMatches] = useState<MatchNode[]>(INITIAL_MATCHES);
  const [disputeTickets, setDisputeTickets] = useState<DisputeTicket[]>(INITIAL_TICKETS);
  const [cups, setCups] = useState<TournamentCup[]>(INITIAL_CUPS);
  const [teams, setTeams] = useState<Team[]>(INITIAL_TEAMS);
  const [userProfile, setUserProfile] = useState<PlayerProfile>(INITIAL_USER_PROFILE);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(INITIAL_LEADERBOARD);
  const [transferAds, setTransferAds] = useState<TransferAd[]>(INITIAL_TRANSFER_ADS);

  // 3.5 Game Invitation System States
  const [gameInvites, setGameInvites] = useState<GameInvite[]>([
    {
      id: 'invite-1',
      sender: {
        username: 'Spitfire',
        avatarUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150',
        clanTag: 'AZE',
        rankTier: 'Global Elite'
      },
      recipient: 'AzeGladiator',
      game: 'CS2',
      status: 'pending',
      timestamp: '12:45',
      isIncoming: true
    },
    {
      id: 'invite-2',
      sender: {
        username: 'X-Treme',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        clanTag: 'FIRE',
        rankTier: 'Radiant'
      },
      recipient: 'AzeGladiator',
      game: 'Valorant',
      status: 'declined',
      timestamp: '11:20',
      isIncoming: true
    }
  ]);

  const [incomingInviteModal, setIncomingInviteModal] = useState<GameInvite | null>(null);
  const [sendInviteModalTarget, setSendInviteModalTarget] = useState<string | null>(null);
  const [sendInviteModalGame, setSendInviteModalGame] = useState<GameCategory>('CS2');

  useEffect(() => {
    if (!token) return;
    
    // Simulate periodic incoming online game invitations to keep the environment interactive and lively
    const timer = setTimeout(() => {
      const senders = [
        { username: 'Spitfire', clanTag: 'AZE', rankTier: 'Global Elite', avatarUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150' },
        { username: 'X-Treme', clanTag: 'FIRE', rankTier: 'Radiant', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
        { username: 'Viper_AZ', clanTag: 'WIN', rankTier: 'Immortal', avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150' }
      ];
      const randomSender = senders[Math.floor(Math.random() * senders.length)];
      const games: GameCategory[] = ['CS2', 'Valorant', 'Dota 2', 'LoL'];
      const randomGame = games[Math.floor(Math.random() * games.length)];
      
      const newInvite: GameInvite = {
        id: `invite-sim-${Date.now()}`,
        sender: randomSender,
        recipient: userProfile.username,
        game: randomGame,
        status: 'pending',
        timestamp: new Date().toLocaleTimeString('az-AZ', { hour: '2-digit', minute: '2-digit' }),
        isIncoming: true
      };

      setGameInvites(prev => [newInvite, ...prev]);
      setIncomingInviteModal(newInvite);
      triggerToast(
        "Yeni Oyun Dəvəti! 🎮",
        `${randomSender.username} sizi ${randomGame} oynamağa dəvət edir!`,
        "success"
      );
    }, 15000); // Trigger 15 seconds after app loads

    return () => clearTimeout(timer);
  }, [token, userProfile.username]);

  const handleAcceptInvite = (id: string) => {
    setGameInvites(prev => prev.map(inv => inv.id === id ? { ...inv, status: 'accepted' as const } : inv));
    
    // Find invitation
    const inv = gameInvites.find(i => i.id === id) || gameInvites[0];
    if (inv) {
      triggerToast(
        "Dəvət Qəbul Edildi!",
        `${inv.sender.username} ilə ${inv.game} lobbisi yaradılır. Səsləndirmə kanallarına qoşulursunuz!`,
        "success"
      );
    }
    setIncomingInviteModal(null);
  };

  const handleDeclineInvite = (id: string) => {
    setGameInvites(prev => prev.map(inv => inv.id === id ? { ...inv, status: 'declined' as const } : inv));
    const inv = gameInvites.find(i => i.id === id) || gameInvites[0];
    if (inv) {
      triggerToast(
        "Dəvət Rədd Edildi",
        `${inv.sender.username} oyunçusunun dəvəti rədd edildi.`,
        "warning"
      );
    }
    setIncomingInviteModal(null);
  };

  const handleInvitePlayerClick = (username: string) => {
    setSendInviteModalTarget(username);
  };

  const handleSendInviteSubmit = () => {
    if (!sendInviteModalTarget) return;

    const newInvite: GameInvite = {
      id: `invite-sent-${Date.now()}`,
      sender: {
        username: userProfile.username,
        avatarUrl: userProfile.avatarUrl,
        clanTag: userProfile.clanTag,
        rankTier: userProfile.rankTier
      },
      recipient: sendInviteModalTarget,
      game: sendInviteModalGame,
      status: 'pending',
      timestamp: new Date().toLocaleTimeString('az-AZ', { hour: '2-digit', minute: '2-digit' }),
      isIncoming: false
    };

    setGameInvites(prev => [newInvite, ...prev]);
    const recipient = sendInviteModalTarget;
    const gameSelected = sendInviteModalGame;
    setSendInviteModalTarget(null);

    triggerToast(
      "Dəvət Göndərildi",
      `${recipient} kiberidmançısına ${gameSelected} dəvəti göndərildi. Cavab gözlənilir...`,
      "success"
    );

    // Simulate response in 5 seconds
    setTimeout(() => {
      const willAccept = Math.random() > 0.35; // 65% accept rate
      setGameInvites(prev => prev.map(inv => inv.id === newInvite.id ? { ...inv, status: willAccept ? 'accepted' : 'declined' } : inv));
      
      if (willAccept) {
        triggerToast(
          "Dəvət Təsdiqləndi! ✅",
          `${recipient} sizin ${gameSelected} dəvətinizi qəbul etdi. Komanda quraşdırılır!`,
          "success"
        );
      } else {
        triggerToast(
          "Dəvət Rədd Edildi ✖",
          `${recipient} hazırda məşğuldur və dəvətinizi rədd etdi.`,
          "error"
        );
      }
    }, 5000);
  };

  // 4. Custom Notification Alerts (Toast)
  const [toastAlert, setToastAlert] = useState<{
    show: boolean;
    title: string;
    body: string;
    type: 'success' | 'warning' | 'error';
  } | null>(null);

  // Trigger Toast Notification
  const triggerToast = (title: string, body: string, type: 'success' | 'warning' | 'error' = 'success') => {
    setToastAlert({ show: true, title, body, type });
  };

  // Automatically dismiss toast after 5 seconds
  useEffect(() => {
    if (toastAlert?.show) {
      const timer = setTimeout(() => {
        setToastAlert(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toastAlert]);

  // Handle Login Handshake
  const handleLoginSuccess = (
    userToken: string, 
    email: string, 
    customProfile?: { username: string; clanTag: string; mainGame: 'CS2' | 'Valorant' | 'Dota 2' | 'LoL' }
  ) => {
    setToken(userToken);
    setUserEmail(email);

    // Auto-detect role based on email address to show premium role setups
    if (email.toLowerCase().includes('admin')) {
      setUserRole('admin');
      setCurrentTab('admin-hub');
      triggerToast(
        "Təşkilatçı Girişi Təsdiqləndi", 
        "Baş İdarəetmə Hub-ına tam inzibatçı girişi təmin edildi. Bütün hüquqlar aktivdir.", 
        "success"
      );
    } else {
      setUserRole('player');
      setCurrentTab('player-profile');

      if (customProfile) {
        setUserProfile({
          username: customProfile.username,
          fullName: customProfile.username,
          clanTag: customProfile.clanTag,
          avatarUrl: `https://images.unsplash.com/photo-${1535713875002 + Math.floor(Math.random() * 10000)}?w=150`,
          role: "Peşəkar Kiberidmançı",
          contractStatus: "Müqaviləsiz",
          teamName: "Klan Tapılmayıb",
          earnings: 0,
          winLossRatio: 0.50,
          mvpTitles: 0,
          rankTier: "Diamond",
          mainGame: customProfile.mainGame,
          stats: {
            aim: 75,
            tactics: 70,
            teamwork: 80,
            consistency: 75
          }
        });
        triggerToast(
          "Qeydiyyat Uğurludur!", 
          `Xoş gəldiniz, ${customProfile.username}! Sizin yeni profiliniz və Liderlər Lövhəsi vəsiqəniz yaradıldı.`, 
          "success"
        );
      } else {
        // Normal login as standard demo player
        const fallbackName = email.split('@')[0];
        const formattedName = fallbackName.charAt(0).toUpperCase() + fallbackName.slice(1);
        
        setUserProfile(prev => ({
          ...prev,
          username: prev.username === "AzeGladiator" ? formattedName : prev.username,
          fullName: prev.fullName === "Elnar Ağasoy" ? formattedName : prev.fullName,
          mainGame: prev.mainGame || "CS2"
        }));

        triggerToast(
          "Xoş Gəldiniz, Oyunçu!", 
          "Sizin kiberidmançı profiliniz uğurla sinxronizasiya edildi.", 
          "success"
        );
      }
    }
  };

  // Synchronize player profile changes to the leaderboard dynamically
  useEffect(() => {
    if (userRole === 'player' && userProfile && userProfile.username) {
      setLeaderboard(prev => {
        const lowerName = userProfile.username.toLowerCase();
        const exists = prev.some(entry => entry.username.toLowerCase() === lowerName);
        
        let updated: LeaderboardEntry[];
        if (exists) {
          updated = prev.map(entry => {
            if (entry.username.toLowerCase() === lowerName) {
              return {
                ...entry,
                username: userProfile.username,
                clanTag: userProfile.clanTag || 'IND',
                tier: userProfile.rankTier || 'Diamond',
                game: userProfile.mainGame || entry.game || 'CS2',
                winRate: Math.round(userProfile.winLossRatio * 100) || 50,
                mvpCount: userProfile.mvpTitles || 0,
                earnings: userProfile.earnings || 0,
              };
            }
            return entry;
          });
        } else {
          // Add new registered player to leaderboard
          const newEntry: LeaderboardEntry = {
            rank: prev.length + 1,
            username: userProfile.username,
            clanTag: userProfile.clanTag || 'IND',
            avatarUrl: userProfile.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
            game: userProfile.mainGame || 'CS2',
            earnings: userProfile.earnings || 0,
            winRate: Math.round(userProfile.winLossRatio * 100) || 50,
            mvpCount: userProfile.mvpTitles || 0,
            tier: userProfile.rankTier || 'Diamond'
          };
          updated = [...prev, newEntry];
        }

        // Sort by earnings, then by winRate
        return updated
          .sort((a, b) => {
            if (b.earnings !== a.earnings) return b.earnings - a.earnings;
            return b.winRate - a.winRate;
          })
          .map((item, idx) => ({ ...item, rank: idx + 1 }));
      });
    }
  }, [userProfile, userRole]);

  // Handle Logout Reset
  const handleLogout = () => {
    setToken(null);
    setUserEmail(null);
    setUserRole('public');
    setCurrentTab('live-center');
    setSearchTerm('');
    triggerToast(
      "Sistemdən Çıxış Edildi", 
      "Sizin təhlükəsiz sessiyanız başa çatdı. Token sıfırlandı.", 
      "warning"
    );
  };

  // Render correct workspace child screen depending on selectedTab
  const renderWorkspaceContent = () => {
    switch (currentTab) {
      case 'live-center':
      case 'leaderboard':
        return (
          <PublicPortal 
            matches={matches} 
            leaderboard={leaderboard} 
            searchTerm={searchTerm} 
            activeView={currentTab}
            onShowAlert={triggerToast}
            onInvitePlayer={handleInvitePlayerClick}
          />
        );
      case 'admin-hub':
        if (userRole !== 'admin') {
          return (
            <div className="flex flex-col items-center justify-center p-12 text-center bg-[#12141c] border border-white/[0.04] rounded-3xl min-h-[400px]">
              <XCircle className="w-12 h-12 text-red-500 mb-4 animate-pulse" />
              <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display">Giriş Qadağandır</h3>
              <p className="text-xs text-gray-400 mt-2 max-w-sm">Bu hissə yalnız Baş Təşkilatçılar (Admin) üçün nəzərdə tutulmuşdur. Sol paneldən rolunuzu dəyişə bilərsiniz.</p>
            </div>
          );
        }
        return (
          <AdminPortal 
            matches={matches} 
            setMatches={setMatches}
            disputeTickets={disputeTickets}
            setDisputeTickets={setDisputeTickets}
            servers={SERVER_STATUS_LOGS}
            onShowAlert={triggerToast}
            teams={teams}
            setTeams={setTeams}
            leaderboard={leaderboard}
            setLeaderboard={setLeaderboard}
          />
        );
      case 'player-profile':
      case 'squad-manage':
      case 'arena-reg':
      case 'transfer-market':
        if (userRole === 'public') {
          return (
            <div className="flex flex-col items-center justify-center p-12 text-center bg-[#12141c] border border-white/[0.04] rounded-3xl min-h-[400px]">
              <AlertTriangle className="w-12 h-12 text-amber-500 mb-4 animate-bounce" />
              <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display">Avtorizasiya Lazımdır</h3>
              <p className="text-xs text-gray-400 mt-2 max-w-sm">Oyunçu və klan portallarına daxil olmaq üçün "Oyunçu" roluna keçin və ya daxil olun.</p>
            </div>
          );
        }
        return (
          <PlayerPortal 
            userProfile={userProfile}
            setUserProfile={setUserProfile}
            teams={teams}
            setTeams={setTeams}
            cups={cups}
            setCups={setCups}
            onShowAlert={triggerToast}
            activeTab={currentTab}
            transferAds={transferAds}
            setTransferAds={setTransferAds}
          />
        );
      case 'chat-room':
        if (userRole === 'public') {
          return (
            <div className="flex flex-col items-center justify-center p-12 text-center bg-[#12141c] border border-white/[0.04] rounded-3xl min-h-[400px]">
              <AlertTriangle className="w-12 h-12 text-amber-500 mb-4 animate-bounce" />
              <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display">Avtorizasiya Lazımdır</h3>
              <p className="text-xs text-gray-400 mt-2 max-w-sm">Dostlar siyahısı və daxili mesajlaşmadan istifadə etmək üçün "Oyunçu" roluna keçin və ya daxil olun.</p>
            </div>
          );
        }
        return (
          <ChatModule 
            userProfile={userProfile}
            onShowAlert={triggerToast}
            setCurrentTab={setCurrentTab}
          />
        );
      case 'strategy-center':
        return (
          <StrategyCenter onShowAlert={triggerToast} />
        );
      case 'esports-shop':
        return (
          <EsportsShop onShowAlert={triggerToast} />
        );
      case 'news-feed':
        return (
          <NewsFeed onShowAlert={triggerToast} />
        );
      default:
        return (
          <div className="text-center py-20 text-gray-500 text-xs font-mono">
            SƏHİFƏ TAPILMADI // KOORDINATLAR İTİB
          </div>
        );
    }
  };

  // If no token exists, force the gatekeeper Login screen as specified in rules
  if (!token) {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-[#090a0f] text-gray-300 font-sans relative antialiased flex">
      {/* Absolute Cinematic Dark Mode Glowing Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_top_right,var(--theme-accent-muted,rgba(124,58,237,0.06))_0%,transparent_70%)] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_bottom_left,rgba(239,68,68,0.03)_0%,transparent_70%)] pointer-events-none z-0" />
      
      {/* Left fixed sidebar */}
      <Sidebar 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        userRole={userRole} 
        onChangeRole={setUserRole} 
        userEmail={userEmail}
        onLogout={handleLogout}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      {/* Mobile Drawer Overlay Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-30 lg:hidden cursor-pointer"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Workspace Frame container (Pushed right by sidebar width = 80rem / 320px) */}
      <div className="flex-1 min-w-0 pl-0 lg:pl-80 flex flex-col min-h-screen">
        {/* Top Navbar */}
        <Navbar 
          currentTab={currentTab} 
          userRole={userRole} 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          activeTheme={activeTheme}
          setActiveTheme={setActiveTheme}
          gameInvites={gameInvites}
          onAcceptInvite={handleAcceptInvite}
          onDeclineInvite={handleDeclineInvite}
        />

        {/* Dynamic central workspace */}
        <main 
          id="central-workspace"
          className="flex-1 p-4 sm:p-8 overflow-y-auto"
        >
          {renderWorkspaceContent()}
        </main>
      </div>

      {/* 5. FLOATING CINEMATIC TOAST NOTIFICATIONS */}
      <AnimatePresence>
        {toastAlert && (
          <motion.div
            initial={{ opacity: 0, x: 50, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
            className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-[#12141c]/95 border border-white/[0.08] p-4 rounded-2xl shadow-2xl backdrop-blur-md flex gap-3.5"
          >
            {/* Toast Icon */}
            <div className="shrink-0">
              {toastAlert.type === 'success' ? (
                <div className="p-2 bg-emerald-500/10 border border-emerald-500/25 rounded-xl text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
              ) : toastAlert.type === 'warning' ? (
                <div className="p-2 bg-amber-500/10 border border-amber-500/25 rounded-xl text-amber-400">
                  <AlertTriangle className="w-5 h-5 animate-pulse" />
                </div>
              ) : (
                <div className="p-2 bg-red-500/10 border border-red-500/25 rounded-xl text-red-400">
                  <XCircle className="w-5 h-5" />
                </div>
              )}
            </div>

            {/* Toast content */}
            <div className="flex-1 min-w-0 text-left">
              <h4 className="text-xs font-bold text-white uppercase tracking-wide font-display">
                {toastAlert.title}
              </h4>
              <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                {toastAlert.body}
              </p>
            </div>

            {/* Close button */}
            <button 
              onClick={() => setToastAlert(null)}
              className="text-gray-500 hover:text-white shrink-0 h-min p-1 rounded"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5.5 GAME INVITATION SYSTEM MODALS */}
      <AnimatePresence>
        {/* Choose Game Modal for Outgoing Invitation */}
        {sendInviteModalTarget && (
          <>
            <div className="fixed inset-0 bg-black/80 z-50 backdrop-blur-sm" onClick={() => setSendInviteModalTarget(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm bg-[#12141c] border border-slate-800 shadow-2xl rounded-3xl p-6 z-55 text-left font-sans"
            >
              <div className="flex justify-between items-center border-b border-slate-800/60 pb-3 mb-4">
                <div className="flex items-center gap-2 text-violet-400">
                  <Gamepad2 className="w-5 h-5 animate-pulse" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white">Oyun Dəvəti Göndər</h3>
                </div>
                <button
                  onClick={() => setSendInviteModalTarget(null)}
                  className="text-slate-500 hover:text-white p-1 rounded transition cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="text-center mb-5">
                <div className="w-16 h-16 rounded-full bg-violet-950/40 border border-violet-800/50 flex items-center justify-center text-lg text-violet-400 font-black mx-auto mb-2.5">
                  {sendInviteModalTarget.substring(0, 2).toUpperCase()}
                </div>
                <h4 className="text-sm font-bold text-white">{sendInviteModalTarget}</h4>
                <p className="text-[10px] text-slate-400 mt-1">Dəvət etmək istədiyiniz kiberidman intizamını seçin:</p>
              </div>

              {/* Game discipline options */}
              <div className="grid grid-cols-2 gap-2.5 mb-5">
                {(['CS2', 'Valorant', 'Dota 2', 'LoL'] as GameCategory[]).map((game) => (
                  <button
                    key={game}
                    type="button"
                    onClick={() => setSendInviteModalGame(game)}
                    className={`p-3.5 rounded-xl border text-center transition cursor-pointer flex flex-col items-center gap-1.5 ${
                      sendInviteModalGame === game
                        ? 'bg-violet-950/40 border-violet-500 text-white shadow-lg shadow-violet-500/10'
                        : 'bg-[#090a0f] border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span className="text-lg">
                      {game === 'CS2' ? '🎯' : game === 'Valorant' ? '🛡️' : game === 'Dota 2' ? '⚔️' : '👑'}
                    </span>
                    <span className="text-xs font-bold tracking-wide">{game}</span>
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setSendInviteModalTarget(null)}
                  className="flex-1 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-850 text-slate-400 hover:text-white font-bold text-xs uppercase transition cursor-pointer"
                >
                  Ləğv Et
                </button>
                <button
                  onClick={handleSendInviteSubmit}
                  className="flex-1 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-500 hover:from-violet-700 hover:to-purple-600 text-white font-bold text-xs uppercase tracking-wider transition cursor-pointer shadow-lg shadow-violet-600/30"
                >
                  Dəvəti Uçur ➜
                </button>
              </div>
            </motion.div>
          </>
        )}

        {/* Incoming Invite Modal (Dəvət Qəbul/Rədd Et) */}
        {incomingInviteModal && (
          <>
            <div className="fixed inset-0 bg-black/90 z-55 backdrop-blur-md" />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-[#12141c] border border-violet-500/30 shadow-2xl rounded-3xl p-6 z-60 text-center font-sans overflow-hidden"
            >
              {/* Decorative animated corner lasers */}
              <div className="absolute top-0 left-0 w-2 h-2 bg-violet-500 shadow-[0_0_15px_#8b5cf6]" />
              <div className="absolute top-0 right-0 w-2 h-2 bg-purple-500 shadow-[0_0_15px_#a78bfa]" />
              <div className="absolute bottom-0 left-0 w-2 h-2 bg-rose-500 shadow-[0_0_15px_#f43f5e]" />
              <div className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 shadow-[0_0_15px_#10b981]" />

              <div className="mb-4">
                <span className="text-[10px] font-mono text-violet-400 tracking-widest uppercase font-bold bg-violet-950/40 border border-violet-500/20 px-3 py-1 rounded-full inline-block animate-pulse">
                  ⚡ Yeni Canlı Oyun Dəvəti ⚡
                </span>
              </div>

              {/* Sender Details */}
              <div className="bg-[#090a0f] p-5 rounded-2xl border border-slate-800 mb-6 relative">
                <img
                  src={incomingInviteModal.sender.avatarUrl}
                  alt={incomingInviteModal.sender.username}
                  className="w-20 h-20 rounded-full border-4 border-violet-500/40 mx-auto object-cover shadow-xl shadow-violet-500/5 mb-3"
                  referrerPolicy="no-referrer"
                />
                <h3 className="text-lg font-black text-white font-display">
                  {incomingInviteModal.sender.username}
                </h3>
                <span className="text-xs text-slate-400 font-mono font-medium">
                  Teq: [{incomingInviteModal.sender.clanTag}] • Liqa: {incomingInviteModal.sender.rankTier}
                </span>

                <div className="mt-4 pt-4 border-t border-slate-800/50 flex flex-col items-center">
                  <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest mb-1.5">Məqsəd</span>
                  <div className="flex items-center gap-2 bg-[#12141c] px-4 py-2 rounded-xl border border-white/[0.02]">
                    <Gamepad2 className="w-5 h-5 text-violet-400 shrink-0" />
                    <div className="text-left">
                      <span className="text-xs font-extrabold text-white font-mono block">
                        {incomingInviteModal.game} PRO DUEL
                      </span>
                      <span className="text-[10px] text-slate-400 block leading-tight">
                        Canlı lobbi yaradılıb, komanda qurulur.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-400 mb-6 px-2 leading-relaxed">
                Bu oyunçu sizi dərhal online matça qoşulmağa dəvət edir. Hazırsınız? Rədd etsəniz, qarşı tərəfə imtina cavabı göndəriləcək.
              </p>

              {/* Accept/Decline Big Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleDeclineInvite(incomingInviteModal.id)}
                  className="py-3 rounded-xl bg-red-950/20 border border-red-500/30 hover:bg-red-950/40 text-red-400 hover:text-red-300 font-extrabold text-xs uppercase tracking-wider transition cursor-pointer"
                >
                  Yox, Rədd Et ✖
                </button>
                <button
                  onClick={() => handleAcceptInvite(incomingInviteModal.id)}
                  className="py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-650 text-white font-extrabold text-xs uppercase tracking-wider transition cursor-pointer shadow-lg shadow-emerald-500/20"
                >
                  HƏ, QƏBUL ET ✔
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
