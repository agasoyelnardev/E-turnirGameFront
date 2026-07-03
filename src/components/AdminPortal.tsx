import React, { useState } from 'react';
import { 
  MatchNode, 
  DisputeTicket, 
  ServerStatusLog, 
  GameCategory,
  Team,
  LeaderboardEntry
} from '../types';
import { 
  Layers, 
  DollarSign, 
  Activity, 
  AlertOctagon, 
  Play, 
  Pause, 
  ChevronRight, 
  ShieldCheck, 
  Wrench, 
  GanttChart, 
  Info,
  Clock,
  Ban,
  CheckCircle2,
  XCircle,
  Trophy,
  TrendingUp,
  BarChart3,
  PieChart as PieIcon,
  Users,
  Plus,
  Edit2,
  Trash2,
  UserPlus,
  Gamepad2,
  User,
  Shield,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

// Recharts Mock Data for Admin Dashboard
const gameHoursData = [
  { day: 'B.ertəsi', hours: 140 },
  { day: 'Ç.axşamı', hours: 185 },
  { day: 'Çərşənbə', hours: 210 },
  { day: 'C.axşamı', hours: 195 },
  { day: 'Cümə', hours: 320 },
  { day: 'Şənbə', hours: 480 },
  { day: 'Bazar', hours: 420 },
];

const teamWinRatesData = [
  { name: 'Fireborn', winRate: 78 },
  { name: 'GigaSquad', winRate: 72 },
  { name: 'Alpha9', winRate: 65 },
  { name: 'Karabakh Knights', winRate: 61 },
  { name: 'Baku Sharks', winRate: 58 },
];

const playerDistributionData = [
  { name: 'CS2', value: 450, color: '#8b5cf6' }, // Violet
  { name: 'Valorant', value: 380, color: '#f43f5e' }, // Rose
  { name: 'Dota 2', value: 240, color: '#f59e0b' }, // Amber
  { name: 'LoL', value: 180, color: '#10b981' }, // Emerald
];

interface AdminPortalProps {
  matches: MatchNode[];
  setMatches: React.Dispatch<React.SetStateAction<MatchNode[]>>;
  disputeTickets: DisputeTicket[];
  setDisputeTickets: React.Dispatch<React.SetStateAction<DisputeTicket[]>>;
  servers: ServerStatusLog[];
  onShowAlert: (title: string, body: string, type?: 'success' | 'warning' | 'error') => void;
  teams: Team[];
  setTeams: React.Dispatch<React.SetStateAction<Team[]>>;
  leaderboard: LeaderboardEntry[];
  setLeaderboard: React.Dispatch<React.SetStateAction<LeaderboardEntry[]>>;
}

export default function AdminPortal({ 
  matches, 
  setMatches, 
  disputeTickets, 
  setDisputeTickets, 
  servers,
  onShowAlert,
  teams,
  setTeams,
  leaderboard,
  setLeaderboard
}: AdminPortalProps) {
  
  // Admin Portal Sub-Tabs
  const [activeSubTab, setActiveSubTab] = useState<'matches' | 'players' | 'teams'>('matches');

  // Search Filters
  const [playerSearch, setPlayerSearch] = useState('');
  const [teamSearch, setTeamSearch] = useState('');

  // Player Management State
  const [editingPlayer, setEditingPlayer] = useState<LeaderboardEntry | null>(null);
  const [isCreatingPlayer, setIsCreatingPlayer] = useState(false);
  const [playerForm, setPlayerForm] = useState({
    username: '',
    clanTag: 'IND',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
    game: 'CS2' as GameCategory,
    earnings: 1000,
    winRate: 50,
    mvpCount: 0,
    tier: 'Diamond' as 'Radiant' | 'Global Elite' | 'Immortal' | 'Legend' | 'Diamond'
  });

  // Team Management State
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);
  const [isCreatingTeam, setIsCreatingTeam] = useState(false);
  const [teamForm, setTeamForm] = useState({
    id: '',
    name: '',
    logoUrl: '🛡️',
    clanTag: '',
    captain: '',
    members: [] as string[]
  });
  const [newMemberInput, setNewMemberInput] = useState('');

  // 1. Tournament Engine Form States
  const [selectedGame, setSelectedGame] = useState<GameCategory>('CS2');
  const [bracketFormat, setBracketFormat] = useState<'Double' | 'Swiss' | 'Single'>('Double');
  const [rulebook, setRulebook] = useState('1. Hack və hər hansı üçüncü tərəf proqramlarından istifadə qəti qadağandır.\n2. Oyunçular matç başlamazdan 15 dəqiqə əvvəl serverdə hazır olmalıdırlar.\n3. Texniki fasilə hüququ hər komanda üçün 10 dəqiqə ilə məhdudlaşır.');
  const [antiCheatOn, setAntiCheatOn] = useState(true);
  const [prizeA, setPrizeA] = useState(60);
  const [prizeB, setPrizeB] = useState(30);
  const [prizeC, setPrizeC] = useState(10);

  // 2. State for controlling match scoring inline
  const [editingMatchId, setEditingMatchId] = useState<string | null>(null);
  const [tempScores, setTempScores] = useState<{scoreA: number, scoreB: number}>({scoreA: 0, scoreB: 0});
  const [mapNameInput, setMapNameInput] = useState('Sunset');
  const [mapScoreA, setMapScoreA] = useState(13);
  const [mapScoreB, setMapScoreB] = useState(11);

  // Save the custom Tournament configuration
  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    const sum = Number(prizeA) + Number(prizeB) + Number(prizeC);
    if (sum !== 100) {
      onShowAlert(
        "Konfiqurasiya Səhvi", 
        `Mükafat bölgüsü cəmi 100% olmalıdır. Hal-hazırda: ${sum}%`, 
        'error'
      );
      return;
    }
    onShowAlert(
      "Turnir Mühərriki Yeniləndi", 
      `Oyun: ${selectedGame} | Struktur: ${bracketFormat === 'Double' ? 'İkiqat Məğlubiyyət (Double Elimination)' : bracketFormat === 'Swiss' ? 'İsveçrə Sistemi (Swiss)' : 'Tək Məğlubiyyət (Single)'}. VACNET 3.0 qaydaları tətbiq edildi.`,
      'success'
    );
  };

  // Toggle Pause on an active match
  const handleTogglePause = (matchId: string) => {
    setMatches(prev => prev.map(m => {
      if (m.id === matchId) {
        const newStatus = m.status === 'PAUSED' ? 'LIVE' : 'PAUSED';
        onShowAlert(
          "Matç Statusu Dəyişdi", 
          `"${m.teamA?.name} vs ${m.teamB?.name}" matçı ${newStatus === 'PAUSED' ? 'DURDURULDU' : 'YENİDƏN BAŞLADI'}.`,
          'warning'
        );
        return { ...m, status: newStatus };
      }
      return m;
    }));
  };

  // Issue Technical Penalty (reduces score or adds alert)
  const handleTechnicalPenalty = (matchId: string, teamName: string) => {
    onShowAlert(
      "Texniki Cərimə Şərti", 
      `"${teamName}" komandasına turnir nizam-intizam qaydalarını pozduğu üçün rəsmi rəhbərlik tərəfindən sarı vərəqə (Warning) verildi.`,
      'warning'
    );
  };

  // Resolve Dispute Tickets
  const handleResolveTicket = (ticketId: string, action: 'Həll edilib' | 'İmtina edilib') => {
    setDisputeTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        return { ...t, status: action };
      }
      return t;
    }));
    onShowAlert(
      "Bilet Yeniləndi", 
      `"${ticketId}" nömrəli şikayət müraciəti "${action}" statusuna keçirildi.`,
      'success'
    );
  };

  // Trigger editing a match map-by-map scores
  const startEditingScores = (match: MatchNode) => {
    setEditingMatchId(match.id);
    setTempScores({ scoreA: match.scoreA, scoreB: match.scoreB });
    setMapScoreA(13);
    setMapScoreB(11);
    setMapNameInput(`Xəritə ${match.liveMapScores ? match.liveMapScores.length + 1 : 1}`);
  };

  // Add new map score to match
  const handleAddMapScore = (matchId: string) => {
    setMatches(prev => prev.map(m => {
      if (m.id === matchId) {
        const currentMaps = m.liveMapScores || [];
        const updatedMaps = [...currentMaps, { mapName: mapNameInput, scoreA: mapScoreA, scoreB: mapScoreB }];
        
        // Calculate matches BO score based on map winners
        let finalScoreA = 0;
        let finalScoreB = 0;
        updatedMaps.forEach(map => {
          if (map.scoreA > map.scoreB) finalScoreA += 1;
          else if (map.scoreB > map.scoreA) finalScoreB += 1;
        });

        // Determine if someone won the BO3 / BO5
        let status = m.status;
        if (finalScoreA >= 2 && m.boFormat === 'BO3') {
          status = 'COMPLETED';
          onShowAlert("Matç Başa Çatdı", `"${m.teamA?.name}" komandası ${finalScoreA}:${finalScoreB} hesabı ilə qalib gəldi!`, 'success');
        } else if (finalScoreB >= 2 && m.boFormat === 'BO3') {
          status = 'COMPLETED';
          onShowAlert("Matç Başa Çatdı", `"${m.teamB?.name}" komandası ${finalScoreB}:${finalScoreA} hesabı ilə qalib gəldi!`, 'success');
        }

        return {
          ...m,
          scoreA: finalScoreA,
          scoreB: finalScoreB,
          liveMapScores: updatedMaps,
          status: status
        };
      }
      return m;
    }));
    setEditingMatchId(null);
  };

  // Advance Winners Directly
  const handleAdvanceWinner = (match: MatchNode, teamName: string) => {
    setMatches(prev => prev.map(m => {
      if (m.id === match.id) {
        return { ...m, status: 'COMPLETED', scoreA: teamName === m.teamA?.name ? 2 : m.scoreA, scoreB: teamName === m.teamB?.name ? 2 : m.scoreB };
      }
      // If it's the Grand Finals or semi winner, we can simulate seeding it
      if (m.stage === 'Finals') {
        if (match.id === 'match-s1') {
          return { ...m, teamA: { name: teamName, logoUrl: '🔥', clanTag: 'WIN' } };
        }
      }
      return m;
    }));
    onShowAlert(
      "Uğurlu Təsnifat", 
      `"${teamName}" rəsmən qalib elan edildi və növbəti mərhələyə irəlilədi!`, 
      'success'
    );
  };

  // --- PLAYER MANAGEMENT HANDLERS ---
  const handleSavePlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerForm.username.trim()) {
      onShowAlert("Xəta", "Oyunçu adı boş ola bilməz!", "error");
      return;
    }

    if (isCreatingPlayer) {
      if (leaderboard.some(p => p.username.toLowerCase() === playerForm.username.trim().toLowerCase())) {
        onShowAlert("Xəta", "Bu istifadəçi adı artıq mövcuddur!", "error");
        return;
      }

      const newPlayer: LeaderboardEntry = {
        rank: leaderboard.length + 1,
        username: playerForm.username.trim(),
        clanTag: playerForm.clanTag || 'IND',
        avatarUrl: playerForm.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
        game: playerForm.game,
        earnings: Number(playerForm.earnings) || 0,
        winRate: Number(playerForm.winRate) || 50,
        mvpCount: Number(playerForm.mvpCount) || 0,
        tier: playerForm.tier
      };

      setLeaderboard(prev => {
        const updated = [...prev, newPlayer];
        return updated
          .sort((a, b) => b.earnings - a.earnings)
          .map((item, idx) => ({ ...item, rank: idx + 1 }));
      });

      onShowAlert("Oyunçu Əlavə Edildi", `"${playerForm.username}" uğurla sistemə daxil edildi.`, "success");
      setIsCreatingPlayer(false);
    } else if (editingPlayer) {
      setLeaderboard(prev => {
        const updated = prev.map(p => {
          if (p.username === editingPlayer.username) {
            return {
              ...p,
              clanTag: playerForm.clanTag,
              avatarUrl: playerForm.avatarUrl,
              game: playerForm.game,
              earnings: Number(playerForm.earnings),
              winRate: Number(playerForm.winRate),
              mvpCount: Number(playerForm.mvpCount),
              tier: playerForm.tier
            };
          }
          return p;
        });
        return updated
          .sort((a, b) => b.earnings - a.earnings)
          .map((item, idx) => ({ ...item, rank: idx + 1 }));
      });

      onShowAlert("Oyunçu Yeniləndi", `"${playerForm.username}" məlumatları uğurla yeniləndi.`, "success");
      setEditingPlayer(null);
    }

    setPlayerForm({
      username: '',
      clanTag: 'IND',
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      game: 'CS2',
      earnings: 1000,
      winRate: 50,
      mvpCount: 0,
      tier: 'Diamond'
    });
  };

  const handleStartEditPlayer = (player: LeaderboardEntry) => {
    setEditingPlayer(player);
    setIsCreatingPlayer(false);
    setPlayerForm({
      username: player.username,
      clanTag: player.clanTag,
      avatarUrl: player.avatarUrl,
      game: player.game,
      earnings: player.earnings,
      winRate: player.winRate,
      mvpCount: player.mvpCount,
      tier: player.tier
    });
  };

  const handleDeletePlayer = (username: string) => {
    if (window.confirm(`"${username}" adlı oyunçunu sistemdən silmək istədiyinizə əminsiniz?`)) {
      setLeaderboard(prev => prev.filter(p => p.username !== username).map((p, idx) => ({ ...p, rank: idx + 1 })));
      onShowAlert("Oyunçu Silindi", `"${username}" uğurla sistemdən çıxarıldı.`, "warning");
    }
  };

  const handleBanPlayer = (username: string) => {
    onShowAlert("Oyunçu Sistemdən Kənarlaşdırıldı (Banned)", `"${username}" oyunçusu qaydaları pozduğu üçün rəsmi rəhbərlik tərəfindən rəsmən BAN olundu!`, "error");
    setLeaderboard(prev => prev.filter(p => p.username !== username).map((p, idx) => ({ ...p, rank: idx + 1 })));
  };

  // --- TEAM MANAGEMENT HANDLERS ---
  const handleSaveTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamForm.name.trim()) {
      onShowAlert("Xəta", "Klan adı boş ola bilməz!", "error");
      return;
    }
    if (!teamForm.clanTag.trim()) {
      onShowAlert("Xəta", "Klan Tagı boş ola bilməz!", "error");
      return;
    }

    if (isCreatingTeam) {
      const newTeam: Team = {
        id: `team-${Date.now()}`,
        name: teamForm.name.trim(),
        logoUrl: teamForm.logoUrl || '🛡️',
        clanTag: teamForm.clanTag.trim().toUpperCase(),
        captain: teamForm.captain.trim() || 'Təyin edilməyib',
        membersCount: teamForm.members.length,
        members: teamForm.members,
        createdDate: new Date().toISOString().split('T')[0]
      };

      setTeams(prev => [...prev, newTeam]);
      onShowAlert("Klan Yaradıldı", `"${teamForm.name}" klanı uğurla təsis edildi!`, "success");
      setIsCreatingTeam(false);
    } else if (editingTeam) {
      setTeams(prev => prev.map(t => {
        if (t.id === editingTeam.id) {
          return {
            ...t,
            name: teamForm.name.trim(),
            logoUrl: teamForm.logoUrl,
            clanTag: teamForm.clanTag.trim().toUpperCase(),
            captain: teamForm.captain.trim(),
            membersCount: teamForm.members.length,
            members: teamForm.members
          };
        }
        return t;
      }));

      onShowAlert("Klan Yeniləndi", `"${teamForm.name}" klan məlumatları yeniləndi.`, "success");
      setEditingTeam(null);
    }

    setTeamForm({
      id: '',
      name: '',
      logoUrl: '🛡️',
      clanTag: '',
      captain: '',
      members: []
    });
  };

  const handleStartEditTeam = (team: Team) => {
    setEditingTeam(team);
    setIsCreatingTeam(false);
    setTeamForm({
      id: team.id,
      name: team.name,
      logoUrl: team.logoUrl,
      clanTag: team.clanTag,
      captain: team.captain,
      members: team.members
    });
  };

  const handleDeleteTeam = (id: string, name: string) => {
    if (window.confirm(`"${name}" klanını birdəfəlik silmək istədiyinizə əminsiniz?`)) {
      setTeams(prev => prev.filter(t => t.id !== id));
      onShowAlert("Klan Silindi", `"${name}" klanı uğurla silindi.`, "warning");
    }
  };

  const handleAddMemberToForm = () => {
    if (!newMemberInput.trim()) return;
    if (teamForm.members.includes(newMemberInput.trim())) {
      onShowAlert("Xəbərdarlıq", "Bu oyunçu artıq klandadır!", "warning");
      return;
    }
    setTeamForm(prev => ({
      ...prev,
      members: [...prev.members, newMemberInput.trim()]
    }));
    setNewMemberInput('');
  };

  const handleRemoveMemberFromForm = (username: string) => {
    setTeamForm(prev => ({
      ...prev,
      members: prev.members.filter(m => m !== username)
    }));
  };

  // Computed values for Analytics Cards
  const totalSquads = teams.length; // Dynamic registered squads count
  const activePrizePools = 90000; // sum of cup prize pools
  const averageLatency = Math.round(servers.reduce((acc, s) => acc + s.latencyMs, 0) / servers.length);
  const activeDisputes = disputeTickets.filter(t => t.status === 'Açıq').length;

  return (
    <div className="space-y-10 font-sans pb-16">
      
      {/* 1. ANALYTICS PANEL */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Registered squads */}
        <div className="bg-[#12141c] border border-slate-800 p-5 rounded-2xl relative overflow-hidden group hover:border-violet-500/30 transition-all duration-300 shadow-lg">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-violet-400 group-hover:scale-110 transition-transform">
            <GanttChart className="w-12 h-12" />
          </div>
          <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase block mb-1">Qeydiyyatlı Komandalar</span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white font-display">54</span>
            <span className="text-xs text-emerald-400 font-mono font-bold">+12% bu həftə</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-2 font-sans">Aktiv lisenziyalı klan və komandaların ümumi sayı.</p>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#7c3aed] to-[#c084fc]" />
        </div>

        {/* Card 2: Prize Pools */}
        <div className="bg-[#12141c] border border-slate-800 p-5 rounded-2xl relative overflow-hidden group hover:border-amber-500/30 transition-all duration-300 shadow-lg">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-amber-400 group-hover:scale-110 transition-transform">
            <DollarSign className="w-12 h-12" />
          </div>
          <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase block mb-1">Aktiv Mükafat Fondları</span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white font-display">$90,000</span>
            <span className="text-xs text-amber-400 font-mono font-bold font-display">Rəsmi Sponsorlu</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-2 font-sans">Cari ay üzrə bütün turnirlərin cəmlənmiş mükafat fondu.</p>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-yellow-500" />
        </div>

        {/* Card 3: Latency Logs */}
        <div className="bg-[#12141c] border border-slate-800 p-5 rounded-2xl relative overflow-hidden group hover:border-emerald-500/30 transition-all duration-300 shadow-lg">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-emerald-400 group-hover:scale-110 transition-transform">
            <Activity className="w-12 h-12" />
          </div>
          <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase block mb-1">Ortalama Gecikmə / Ping</span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-emerald-400 font-mono">{averageLatency} ms</span>
            <span className="text-xs text-emerald-400 font-mono font-bold">MÜKƏMMƏL</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-2 font-sans">Bütün daxili edge serverlərinin real-time status ortalaması.</p>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500" />
        </div>

        {/* Card 4: Dispute Tickets */}
        <div className="bg-[#12141c] border border-slate-800 p-5 rounded-2xl relative overflow-hidden group hover:border-rose-500/30 transition-all duration-300 shadow-lg">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-rose-400 group-hover:scale-110 transition-transform">
            <AlertOctagon className="w-12 h-12" />
          </div>
          <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase block mb-1">Mübahisə Biletləri</span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white font-display">{activeDisputes} Açıq</span>
            <span className={`text-xs font-mono font-bold ${activeDisputes > 0 ? 'text-red-400 animate-pulse' : 'text-slate-400'}`}>
              {activeDisputes > 0 ? 'Müdaxilə Gözləyir' : 'Problem Yoxdur'}
            </span>
          </div>
          <p className="text-[10px] text-slate-400 mt-2 font-sans">Oyunçular tərəfindən açılan aktiv hakim şikayətləri.</p>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-500 to-red-600" />
        </div>
      </section>

      {/* 1.5. RECHARTS VİZUALLAŞDIRMA PANELİ */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white font-display">Analitika və Statistik Göstəricilər</h3>
            <p className="text-xs text-gray-400">Portalın ümumi oyun fəaliyyəti, komanda qələbə dərəcələri və oyunçu kütləsi üzrə analitik qrafiklər.</p>
          </div>
          <span className="text-[10px] bg-emerald-500/15 text-emerald-400 font-mono font-bold border border-emerald-500/30 px-2 py-1 rounded">
            LIVE STATISTICS
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart 1: Oyun Saatları */}
          <div className="bg-[#12141c] border border-slate-800 p-5 rounded-2xl relative overflow-hidden shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-violet-500/10 rounded-lg text-violet-400">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Həftəlik Aktiv Oyun Saatları</h4>
                  <p className="text-[10px] text-slate-400">Günlər üzrə serverlərdə keçirilən ümumi vaxt (saatla)</p>
                </div>
              </div>
              
              <div className="h-60 w-full mt-2 font-mono text-[10px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={gameHoursData} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#7c3aed" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="day" stroke="#64748b" tickLine={false} />
                    <YAxis stroke="#64748b" tickLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#090a0f', borderColor: '#334155', borderRadius: '12px' }}
                      itemStyle={{ color: '#a78bfa' }}
                      labelStyle={{ color: '#94a3b8', fontWeight: 'bold' }}
                    />
                    <Area type="monotone" dataKey="hours" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorHours)" name="Oyun Saatı" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Chart 2: Komandaların Qələbə Faizləri */}
          <div className="bg-[#12141c] border border-slate-800 p-5 rounded-2xl relative overflow-hidden shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Top Komandaların Qələbə Faizləri</h4>
                  <p className="text-[10px] text-slate-400">Ən yüksək performansa malik 5 klanın qələbə faizi (%)</p>
                </div>
              </div>

              <div className="h-60 w-full mt-2 font-mono text-[10px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={teamWinRatesData} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="name" stroke="#64748b" tickLine={false} />
                    <YAxis stroke="#64748b" tickLine={false} domain={[0, 100]} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#090a0f', borderColor: '#334155', borderRadius: '12px' }}
                      itemStyle={{ color: '#f59e0b' }}
                      labelStyle={{ color: '#94a3b8', fontWeight: 'bold' }}
                    />
                    <Bar dataKey="winRate" fill="#d97706" radius={[4, 4, 0, 0]} name="Qələbə Faizı (%)">
                      {teamWinRatesData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#f59e0b' : index === 1 ? '#fbbf24' : '#d97706'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Chart 3: Oyunçu Bölgüsü */}
          <div className="bg-[#12141c] border border-slate-800 p-5 rounded-2xl relative overflow-hidden shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-rose-500/10 rounded-lg text-rose-400">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Oyunçu Kütləsinin Bölgüsü</h4>
                  <p className="text-[10px] text-slate-400">Portalda qeydiyyatdan keçmiş oyunçuların oyun növləri üzrə bölgüsü</p>
                </div>
              </div>

              <div className="h-60 w-full mt-2 font-mono text-[10px] flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={playerDistributionData}
                      cx="50%"
                      cy="45%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {playerDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#090a0f', borderColor: '#334155', borderRadius: '12px' }}
                      itemStyle={{ color: '#ffffff' }}
                    />
                    <Legend 
                      verticalAlign="bottom" 
                      height={36} 
                      iconSize={8}
                      iconType="circle"
                      formatter={(value, entry: any) => (
                        <span className="text-[10px] text-slate-300 font-sans font-medium">
                          {value}: <span className="text-white font-mono font-bold">{(entry.payload as any).value} nəfər</span>
                        </span>
                      )}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DYNAMIC WORKSPACE SECTIONS CONTROLLER */}
      <div className="space-y-6">
        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 bg-[#090a0f] p-1.5 rounded-2xl gap-2 max-w-md">
          <button
            onClick={() => setActiveSubTab('matches')}
            className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold font-display flex items-center justify-center gap-2 transition cursor-pointer ${
              activeSubTab === 'matches'
                ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-white/[0.03]'
            }`}
          >
            ⚔️ Matçlar & Şikayətlər
          </button>
          <button
            onClick={() => setActiveSubTab('players')}
            className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold font-display flex items-center justify-center gap-2 transition cursor-pointer ${
              activeSubTab === 'players'
                ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-white/[0.03]'
            }`}
          >
            👤 Oyunçu İdarəetməsi
          </button>
          <button
            onClick={() => setActiveSubTab('teams')}
            className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold font-display flex items-center justify-center gap-2 transition cursor-pointer ${
              activeSubTab === 'teams'
                ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-white/[0.03]'
            }`}
          >
            🛡️ Klan İdarəetməsi
          </button>
        </div>

        {/* Dynamic Panels */}
        <AnimatePresence mode="wait">
          {activeSubTab === 'matches' && (
            <motion.div
              key="matches-panel"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {/* LEFT & CENTER (2 cols): LIVE MATCH CONTROLLER GRID */}
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white font-display">Canlı Matç İdarəetmə Stansiyası</h3>
                    <p className="text-xs text-gray-400">Aktiv turnir oyunlarına birbaşa nəzarət edin: xalları yazın, fasilə verin və ya qalibi seçin.</p>
                  </div>
                  <span className="text-[10px] bg-violet-500/15 text-violet-400 font-mono font-bold border border-violet-500/30 px-2 py-1 rounded">
                    CONTROL ROOM
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5" id="match-controllers-grid">
                  {matches.filter(m => m.status === 'LIVE' || m.status === 'PAUSED').map((match) => (
                    <div 
                      key={match.id}
                      className="bg-[#12141c] border border-slate-800 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between shadow-lg"
                    >
                      {/* Glowing neon sidebar decoration depending on status */}
                      <div className={`absolute top-0 bottom-0 left-0 w-1 ${
                        match.status === 'LIVE' ? 'bg-red-500' : 'bg-amber-500'
                      }`} />

                      <div>
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-[9px] text-slate-500 font-mono tracking-wider font-display">{match.roundName}</span>
                          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                            match.status === 'LIVE' ? 'bg-red-500/20 text-red-400 border-red-500/30 animate-pulse' :
                            'bg-amber-500/20 text-amber-400 border-amber-500/30'
                          }`}>
                            {match.status}
                          </span>
                        </div>

                        {/* Team details */}
                        <div className="space-y-2 bg-[#090a0f] p-3 rounded-xl border border-slate-800/80 mb-4">
                          <div className="flex justify-between items-center text-xs text-white">
                            <div className="flex items-center gap-2">
                              <span>{match.teamA?.logoUrl}</span>
                              <span className="font-bold">{match.teamA?.name}</span>
                            </div>
                            <span className="font-mono font-black text-violet-400 text-sm">{match.scoreA}</span>
                          </div>
                          <div className="flex justify-between items-center text-xs text-white">
                            <div className="flex items-center gap-2">
                              <span>{match.teamB?.logoUrl}</span>
                              <span className="font-bold">{match.teamB?.name}</span>
                            </div>
                            <span className="font-mono font-black text-violet-400 text-sm">{match.scoreB}</span>
                          </div>
                        </div>

                        {/* Current Active Map Detail */}
                        {match.liveMapScores && match.liveMapScores.length > 0 ? (
                          <div className="mb-4">
                            <span className="text-[10px] text-slate-500 font-mono tracking-wider block mb-1">Cari Xəritə Hesabları:</span>
                            <div className="flex flex-wrap gap-1.5">
                              {match.liveMapScores.map((map, i) => (
                                <span key={i} className="text-[10px] bg-[#090a0f] border border-slate-800 text-slate-300 font-mono py-0.5 px-2 rounded">
                                  {map.mapName} ({map.scoreA}:{map.scoreB})
                                </span>
                              ))}
                            </div>
                          </div>
                        ) : null}
                      </div>

                      {/* Controller Action buttons */}
                      <div className="space-y-2 pt-3 border-t border-slate-800">
                        {/* Map-by-map score updater triggering input area */}
                        {editingMatchId === match.id ? (
                          <div className="space-y-2.5 bg-[#090a0f] border border-slate-800 p-3 rounded-xl text-left">
                            <span className="text-[10px] font-bold text-slate-400 font-mono block">YENİ XƏRİTƏ NƏTİCƏSİ DAXİL ET:</span>
                            <div className="grid grid-cols-3 gap-2">
                              <input 
                                type="text" 
                                value={mapNameInput}
                                onChange={(e) => setMapNameInput(e.target.value)}
                                className="bg-[#12141c] border border-slate-800 rounded p-1.5 text-[10px] text-white font-mono"
                                placeholder="Sunset"
                              />
                              <div className="flex items-center gap-1 bg-[#12141c] border border-slate-800 rounded p-1 justify-center">
                                <span className="text-[9px] text-slate-400">Komanda A:</span>
                                <input 
                                  type="number" 
                                  value={mapScoreA}
                                  onChange={(e) => setMapScoreA(Number(e.target.value))}
                                  className="w-10 bg-transparent text-white font-mono font-bold text-center text-xs"
                                />
                              </div>
                              <div className="flex items-center gap-1 bg-[#12141c] border border-slate-800 rounded p-1 justify-center">
                                <span className="text-[9px] text-slate-400">Komanda B:</span>
                                  <input 
                                    type="number" 
                                    value={mapScoreB}
                                    onChange={(e) => setMapScoreB(Number(e.target.value))}
                                    className="w-10 bg-transparent text-white font-mono font-bold text-center text-xs"
                                  />
                              </div>
                            </div>
                            <div className="flex gap-1">
                              <button
                                onClick={() => handleAddMapScore(match.id)}
                                className="flex-1 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[9px] rounded uppercase cursor-pointer"
                              >
                                Təsdiq Et
                              </button>
                              <button
                                onClick={() => setEditingMatchId(null)}
                                className="px-2 py-1 bg-[#12141c] border border-slate-800 hover:bg-white/[0.10] text-slate-400 text-[9px] rounded"
                              >
                                Ləğv et
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            onClick={() => startEditingScores(match)}
                            className="w-full py-1.5 bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs rounded-xl transition cursor-pointer"
                          >
                            🗺️ Xəritə Hesabı Əlavə Et
                          </button>
                        )}

                        {/* Operational controls row */}
                        <div className="grid grid-cols-3 gap-1.5">
                          {/* Pause/Unpause */}
                          <button
                            onClick={() => handleTogglePause(match.id)}
                            className="py-1.5 rounded-lg bg-[#090a0f] hover:bg-white/[0.08] text-slate-300 font-semibold text-[10px] flex items-center justify-center gap-1 transition cursor-pointer border border-slate-800"
                          >
                            {match.status === 'PAUSED' ? (
                              <>
                                <Play className="w-3 h-3 text-emerald-400" />
                                <span>Davam Et</span>
                              </>
                            ) : (
                              <>
                                <Pause className="w-3 h-3 text-amber-400" />
                                <span>Durdur</span>
                              </>
                            )}
                          </button>

                          {/* Technical penalty trigger */}
                          <button
                            onClick={() => handleTechnicalPenalty(match.id, match.teamA?.name || '')}
                            className="py-1.5 rounded-lg bg-red-950/20 hover:bg-red-950/40 text-red-400 font-semibold text-[10px] flex items-center justify-center gap-1 transition cursor-pointer border border-red-500/15"
                          >
                            <Ban className="w-3 h-3 text-red-500" />
                            <span>Sarı Kart</span>
                          </button>

                          {/* Force Winner Advancement */}
                          <button
                            onClick={() => handleAdvanceWinner(match, match.teamA?.name || '')}
                            className="py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 font-semibold text-[10px] flex items-center justify-center gap-1 transition cursor-pointer border border-amber-500/25"
                          >
                            <Trophy className="w-3 h-3 text-amber-400" />
                            <span>Qalib Seç</span>
                          </button>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT COLUMN (1 col): DISPUTE TICKETS COMPONENT */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-white font-display">Hakim və Mübahisə Biletləri</h3>
                  <p className="text-xs text-gray-400">Oyunçular tərəfindən iddia edilən anti-cheat və ya kəsilmə şikayətləri.</p>
                </div>

                <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                  {disputeTickets.map((ticket) => (
                    <div 
                      key={ticket.id}
                      className="bg-[#12141c] border border-slate-800 rounded-xl p-4 space-y-3 hover:border-slate-800/80 transition relative shadow-md"
                    >
                      {/* Status colored circle */}
                      <div className="absolute top-4 right-4 flex items-center gap-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          ticket.status === 'Açıq' ? 'bg-red-500 animate-ping' :
                          ticket.status === 'Həll edilib' ? 'bg-emerald-500' : 'bg-gray-500'
                        }`} />
                        <span className="text-[9px] font-bold uppercase font-mono tracking-wider text-slate-500">{ticket.status}</span>
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-slate-500 font-mono">ID: {ticket.id}</span>
                          <span className="text-[9px] bg-[#090a0f] border border-slate-800 text-slate-400 px-1.5 rounded font-bold font-mono">{ticket.category}</span>
                        </div>
                        <h4 className="text-xs font-bold text-white mt-1 font-display">{ticket.teams}</h4>
                        <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{ticket.description}</p>
                      </div>

                      <div className="flex justify-between items-center pt-2.5 border-t border-slate-800 text-[9px] text-slate-500">
                        <span>Məruzəçi: <span className="font-mono text-violet-300 font-bold">{ticket.reporter}</span></span>
                        <span>{ticket.timestamp}</span>
                      </div>

                      {/* Admin Ticket controls if Open */}
                      {ticket.status === 'Açıq' && (
                        <div className="flex gap-2 pt-1">
                          <button
                            onClick={() => handleResolveTicket(ticket.id, 'Həll edilib')}
                            className="flex-1 py-1.5 bg-emerald-600/15 hover:bg-emerald-600/30 border border-emerald-500/20 text-emerald-400 hover:text-emerald-300 font-bold text-[9px] rounded-lg flex items-center justify-center gap-1 cursor-pointer transition"
                          >
                            <CheckCircle2 className="w-3 h-3" /> Təsdiq Et
                          </button>
                          <button
                            onClick={() => handleResolveTicket(ticket.id, 'İmtina edilib')}
                            className="flex-1 py-1.5 bg-red-950/20 hover:bg-red-950/40 border border-red-500/15 text-red-400 hover:text-red-300 font-bold text-[9px] rounded-lg flex items-center justify-center gap-1 cursor-pointer transition"
                          >
                            <XCircle className="w-3 h-3" /> İmtina Et
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeSubTab === 'players' && (
            <motion.div
              key="players-panel"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-white font-display">Liderlər Lövhəsi və Oyunçu İdarəetməsi</h3>
                  <p className="text-xs text-gray-400">Platformadakı bütün qeydiyyatlı oyunçuları idarə edin, rəsmi reytinq xallarını, qazanc və liqalarını dəyişin.</p>
                </div>
                <button
                  onClick={() => {
                    setIsCreatingPlayer(true);
                    setEditingPlayer(null);
                    setPlayerForm({
                      username: '',
                      clanTag: 'IND',
                      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
                      game: 'CS2',
                      earnings: 1000,
                      winRate: 60,
                      mvpCount: 5,
                      tier: 'Diamond'
                    });
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition shadow-lg cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Yeni Oyunçu Əlavə Et
                </button>
              </div>

              {/* Form Drawer / Box (if active) */}
              <AnimatePresence>
                {(isCreatingPlayer || editingPlayer) && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="bg-[#12141c] border border-violet-500/30 p-6 rounded-2xl relative shadow-2xl"
                  >
                    <div className="absolute top-4 right-4">
                      <button
                        type="button"
                        onClick={() => {
                          setIsCreatingPlayer(false);
                          setEditingPlayer(null);
                        }}
                        className="text-slate-400 hover:text-white text-xs bg-slate-800/50 hover:bg-slate-800 px-2 py-1 rounded"
                      >
                        Bağla
                      </button>
                    </div>

                    <h4 className="text-sm font-bold text-white font-display mb-4 flex items-center gap-2">
                      <User className="w-4 h-4 text-violet-400" />
                      {isCreatingPlayer ? "Sistemə Yeni Oyunçu Daxil Et" : `Oyunçu Redaktəsi: @${playerForm.username}`}
                    </h4>

                    <form onSubmit={handleSavePlayer} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-[10px] text-slate-400 font-mono mb-1">ISTİFADƏÇİ ADI (@username)</label>
                        <input
                          type="text"
                          disabled={!!editingPlayer}
                          value={playerForm.username}
                          onChange={(e) => setPlayerForm(p => ({ ...p, username: e.target.value }))}
                          className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-lg p-2.5 focus:outline-none focus:border-violet-500 text-xs disabled:opacity-50"
                          placeholder="məs. Shox_99"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 font-mono mb-1">KLAN TAGI</label>
                        <input
                          type="text"
                          value={playerForm.clanTag}
                          onChange={(e) => setPlayerForm(p => ({ ...p, clanTag: e.target.value.toUpperCase() }))}
                          className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-lg p-2.5 focus:outline-none focus:border-violet-500 text-xs"
                          placeholder="məs. NAVI"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 font-mono mb-1">ƏSAS OYUN SEÇİMİ</label>
                        <select
                          value={playerForm.game}
                          onChange={(e) => setPlayerForm(p => ({ ...p, game: e.target.value as GameCategory }))}
                          className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-lg p-2.5 focus:outline-none focus:border-violet-500 text-xs cursor-pointer"
                        >
                          <option value="CS2">Counter-Strike 2</option>
                          <option value="Valorant">VALORANT</option>
                          <option value="Dota 2">Dota 2</option>
                          <option value="LoL">League of Legends</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 font-mono mb-1">LİQA / TIER SEÇİMİ</label>
                        <select
                          value={playerForm.tier}
                          onChange={(e) => setPlayerForm(p => ({ ...p, tier: e.target.value as any }))}
                          className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-lg p-2.5 focus:outline-none focus:border-violet-500 text-xs cursor-pointer"
                        >
                          <option value="Radiant">Radiant</option>
                          <option value="Global Elite">Global Elite</option>
                          <option value="Immortal">Immortal</option>
                          <option value="Legend">Legend</option>
                          <option value="Diamond">Diamond</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 font-mono mb-1">MÜKAFAT QAZANCI ($)</label>
                        <input
                          type="number"
                          value={playerForm.earnings}
                          onChange={(e) => setPlayerForm(p => ({ ...p, earnings: Number(e.target.value) }))}
                          className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-lg p-2.5 focus:outline-none focus:border-violet-500 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 font-mono mb-1">QƏLƏBƏ FAİZİ (%)</label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={playerForm.winRate}
                          onChange={(e) => setPlayerForm(p => ({ ...p, winRate: Number(e.target.value) }))}
                          className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-lg p-2.5 focus:outline-none focus:border-violet-500 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 font-mono mb-1">MVP SAYI</label>
                        <input
                          type="number"
                          value={playerForm.mvpCount}
                          onChange={(e) => setPlayerForm(p => ({ ...p, mvpCount: Number(e.target.value) }))}
                          className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-lg p-2.5 focus:outline-none focus:border-violet-500 text-xs"
                        />
                      </div>
                      <div className="flex items-end">
                        <button
                          type="submit"
                          className="w-full py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs rounded-lg transition uppercase cursor-pointer"
                        >
                          Yadda Saxla
                        </button>
                      </div>

                      {/* Avatar URL Selection row */}
                      <div className="md:col-span-2">
                        <label className="block text-[10px] text-slate-400 font-mono mb-1">PROFİL ŞƏKLİ (AVATAR URL)</label>
                        <input
                          type="text"
                          value={playerForm.avatarUrl}
                          onChange={(e) => setPlayerForm(p => ({ ...p, avatarUrl: e.target.value }))}
                          className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-lg p-2.5 focus:outline-none focus:border-violet-500 text-xs font-mono"
                          placeholder="Məs: https://images.unsplash.com/..."
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-[10px] text-slate-400 font-mono mb-1">HAZIR PROFİL ŞƏKİLLƏRİ</label>
                        <div className="flex flex-wrap gap-2 bg-[#090a0f] p-2 rounded-xl border border-slate-800">
                          {[
                            { name: 'Oğlan 1', url: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150' },
                            { name: 'Oğlan 2', url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150' },
                            { name: 'Oğlan 3', url: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150' },
                            { name: 'Qız 1', url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150' },
                            { name: 'Qız 2', url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150' },
                            { name: 'Gamer', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150' }
                          ].map((av) => (
                            <button
                              key={av.url}
                              type="button"
                              onClick={() => setPlayerForm(p => ({ ...p, avatarUrl: av.url }))}
                              className={`w-8 h-8 rounded-full overflow-hidden border-2 transition ${
                                playerForm.avatarUrl === av.url ? 'border-violet-500 scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                              }`}
                              title={av.name}
                            >
                              <img src={av.url} alt={av.name} className="w-full h-full object-cover" />
                            </button>
                          ))}
                        </div>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Player List */}
              <div className="bg-[#12141c] border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                {/* Search filter row */}
                <div className="p-4 bg-[#090a0f] border-b border-slate-800 flex items-center justify-between gap-4">
                  <div className="relative flex-1 max-w-xs">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      placeholder="İstifadəçi adı ilə axtar..."
                      value={playerSearch}
                      onChange={(e) => setPlayerSearch(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 bg-[#12141c] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-violet-500"
                    />
                  </div>
                  <span className="text-xs text-slate-400 font-mono">Cəmi: {leaderboard.length} oyunçu</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#090a0f]/50 border-b border-slate-800 text-[10px] text-slate-400 font-mono uppercase tracking-wider">
                        <th className="py-3 px-4">Reytinq</th>
                        <th className="py-3 px-4">Oyunçu</th>
                        <th className="py-3 px-4">Əsas Oyun</th>
                        <th className="py-3 px-4">Qazanc</th>
                        <th className="py-3 px-4">Qələbə %</th>
                        <th className="py-3 px-4">MVP</th>
                        <th className="py-3 px-4">Liqa (Tier)</th>
                        <th className="py-3 px-4 text-right">Əməliyyatlar</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50 text-xs text-white">
                      {leaderboard
                        .filter(p => p.username.toLowerCase().includes(playerSearch.toLowerCase()))
                        .map((player) => (
                          <tr key={player.username} className="hover:bg-slate-800/10 transition">
                            <td className="py-3 px-4 font-mono font-bold text-violet-400">#{player.rank}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <img src={player.avatarUrl} alt={player.username} className="w-7 h-7 rounded-full border border-slate-700 object-cover shrink-0" />
                                <div>
                                  <span className="font-bold">{player.username}</span>
                                  <span className="text-[10px] text-violet-400 font-mono block">[{player.clanTag}]</span>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-4 font-mono text-[11px] text-slate-300">{player.game}</td>
                            <td className="py-3 px-4 font-mono text-emerald-400 font-bold">${player.earnings.toLocaleString()}</td>
                            <td className="py-3 px-4 font-mono">{player.winRate}%</td>
                            <td className="py-3 px-4 font-mono">{player.mvpCount} ⭐</td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-violet-500/10 text-violet-400 border border-violet-500/25">
                                {player.tier}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleStartEditPlayer(player)}
                                  className="p-1.5 hover:bg-violet-500/15 rounded text-violet-400 hover:text-violet-300 transition cursor-pointer"
                                  title="Məlumatları Yenilə"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleBanPlayer(player.username)}
                                  className="p-1.5 hover:bg-rose-500/15 rounded text-rose-500 hover:text-rose-400 transition cursor-pointer"
                                  title="Sistemdən Ban Et"
                                >
                                  <Shield className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeletePlayer(player.username)}
                                  className="p-1.5 hover:bg-red-500/15 rounded text-red-500 hover:text-red-400 transition cursor-pointer"
                                  title="Sistemdən Sil"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {activeSubTab === 'teams' && (
            <motion.div
              key="teams-panel"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-white font-display">Klan və Komanda İdarəetmə Paneli</h3>
                  <p className="text-xs text-gray-400">Rəsmi klanları idarə edin: ad, tag, klan kapitanı və daxili komanda heyətini təyin edin və ya silin.</p>
                </div>
                <button
                  onClick={() => {
                    setIsCreatingTeam(true);
                    setEditingTeam(null);
                    setTeamForm({
                      id: '',
                      name: '',
                      logoUrl: '🛡️',
                      clanTag: '',
                      captain: '',
                      members: []
                    });
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition shadow-lg cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Yeni Klan Təsis Et
                </button>
              </div>

              {/* Form Drawer / Box (if active) */}
              <AnimatePresence>
                {(isCreatingTeam || editingTeam) && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="bg-[#12141c] border border-emerald-500/30 p-6 rounded-2xl relative shadow-2xl"
                  >
                    <div className="absolute top-4 right-4">
                      <button
                        type="button"
                        onClick={() => {
                          setIsCreatingTeam(false);
                          setEditingTeam(null);
                        }}
                        className="text-slate-400 hover:text-white text-xs bg-slate-800/50 hover:bg-slate-800 px-2 py-1 rounded"
                      >
                        Bağla
                      </button>
                    </div>

                    <h4 className="text-sm font-bold text-white font-display mb-4 flex items-center gap-2">
                      <Users className="w-4 h-4 text-emerald-400" />
                      {isCreatingTeam ? "Yeni Rəsmi Klan Təsis Et" : `Klanı Redaktə Et: ${teamForm.name}`}
                    </h4>

                    <form onSubmit={handleSaveTeam} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                          <label className="block text-[10px] text-slate-400 font-mono mb-1">KLAN ADI</label>
                          <input
                            type="text"
                            value={teamForm.name}
                            onChange={(e) => setTeamForm(t => ({ ...t, name: e.target.value }))}
                            className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-lg p-2.5 focus:outline-none focus:border-emerald-500 text-xs"
                            placeholder="məs. Qarabağ Esports"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-slate-400 font-mono mb-1">KLAN TAGI</label>
                          <input
                            type="text"
                            value={teamForm.clanTag}
                            onChange={(e) => setTeamForm(t => ({ ...t, clanTag: e.target.value.toUpperCase() }))}
                            className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-lg p-2.5 focus:outline-none focus:border-emerald-500 text-xs"
                            placeholder="məs. QRG"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-slate-400 font-mono mb-1">KLAN EMOCI (LOGO)</label>
                          <input
                            type="text"
                            value={teamForm.logoUrl}
                            onChange={(e) => setTeamForm(t => ({ ...t, logoUrl: e.target.value }))}
                            className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-lg p-2.5 focus:outline-none focus:border-emerald-500 text-xs font-mono"
                            placeholder="məs. 🛡️ və ya emoji"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-slate-400 font-mono mb-1">KLAN KAPİTANI</label>
                          <input
                            type="text"
                            value={teamForm.captain}
                            onChange={(e) => setTeamForm(t => ({ ...t, captain: e.target.value }))}
                            className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-lg p-2.5 focus:outline-none focus:border-emerald-500 text-xs"
                            placeholder="məs. @Elnar_01"
                          />
                        </div>
                      </div>

                      {/* Member Management sub-box */}
                      <div className="bg-[#090a0f] p-4 rounded-xl border border-slate-800 space-y-3">
                        <span className="text-[10px] text-slate-400 font-mono tracking-wider block">Klan Heyəti (Members)</span>
                        
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={newMemberInput}
                            onChange={(e) => setNewMemberInput(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleAddMemberToForm();
                              }
                            }}
                            className="flex-1 bg-[#12141c] text-white border border-slate-800 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-500"
                            placeholder="Yeni klan üzvü əlavə et... (məs. @shox)"
                          />
                          <button
                            type="button"
                            onClick={handleAddMemberToForm}
                            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition"
                          >
                            Əlavə Et
                          </button>
                        </div>

                        {/* Members list wrap */}
                        <div className="flex flex-wrap gap-1.5">
                          {teamForm.members.length === 0 ? (
                            <span className="text-[10px] text-slate-500 font-mono">Heyət boşdur. Üzv əlavə edin.</span>
                          ) : (
                            teamForm.members.map((m) => (
                              <span key={m} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#12141c] border border-slate-800 text-slate-300 rounded-lg text-[10px] font-mono">
                                <span>{m}</span>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveMemberFromForm(m)}
                                  className="text-red-400 hover:text-red-300 font-bold ml-1 hover:bg-red-500/10 p-0.5 rounded animate-none"
                                >
                                  ✕
                                </button>
                              </span>
                            ))
                          )}
                        </div>
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          type="submit"
                          className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg transition uppercase cursor-pointer"
                        >
                          Klan Heyətini Yadda Saxla
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Teams Grid */}
              <div className="bg-[#12141c] border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                {/* Search filter row */}
                <div className="p-4 bg-[#090a0f] border-b border-slate-800 flex items-center justify-between gap-4">
                  <div className="relative flex-1 max-w-xs">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      placeholder="Klan adı ilə axtar..."
                      value={teamSearch}
                      onChange={(e) => setTeamSearch(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 bg-[#12141c] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <span className="text-xs text-slate-400 font-mono">Cəmi: {teams.length} klan</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
                  {teams
                    .filter(t => t.name.toLowerCase().includes(teamSearch.toLowerCase()) || t.clanTag.toLowerCase().includes(teamSearch.toLowerCase()))
                    .map((team) => (
                      <div key={team.id} className="bg-[#090a0f] border border-slate-800 hover:border-slate-700 p-4 rounded-xl relative group flex flex-col justify-between shadow-lg">
                        <div>
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-2.5">
                              <span className="text-2xl">{team.logoUrl}</span>
                              <div>
                                <h4 className="text-sm font-bold text-white group-hover:text-emerald-400 transition font-display">{team.name}</h4>
                                <span className="text-[10px] text-emerald-400 font-mono font-bold">[{team.clanTag}]</span>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button
                                type="button"
                                onClick={() => handleStartEditTeam(team)}
                                className="p-1 hover:bg-emerald-500/15 rounded text-emerald-400 hover:text-emerald-300 transition cursor-pointer"
                                title="Klanı Redaktə Et"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteTeam(team.id, team.name)}
                                className="p-1 hover:bg-red-500/15 rounded text-red-500 hover:text-red-400 transition cursor-pointer"
                                title="Klanı Sil"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="space-y-1 bg-[#12141c]/50 p-2.5 rounded-lg border border-slate-800/80 mb-3 text-[11px]">
                            <div className="flex justify-between">
                              <span className="text-slate-500">Kapitan:</span>
                              <span className="font-mono text-violet-300 font-bold">{team.captain}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">Qeydiyyat Tarixi:</span>
                              <span className="font-mono text-slate-400">{team.createdDate || "2026-06-01"}</span>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <span className="text-[9px] text-slate-500 font-mono uppercase tracking-wider block">Klan Heyəti ({team.members?.length || 0}):</span>
                            <div className="flex flex-wrap gap-1 max-h-16 overflow-y-auto">
                              {team.members && team.members.length > 0 ? (
                                team.members.map((member, i) => (
                                  <span key={i} className="text-[9px] bg-[#12141c] border border-slate-800/60 text-slate-300 px-1.5 py-0.5 rounded font-mono">
                                    {member}
                                  </span>
                                ))
                              ) : (
                                <span className="text-[9px] text-slate-600 italic">Heç bir üzv yoxdur</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3. ENTERPRISE TOURNAMENT ENGINE FORM */}
      <section className="space-y-6">
        <div>
          <h3 className="text-lg font-bold text-white font-display">Enterprise Turnir Təşkilat Mühərriki</h3>
          <p className="text-xs text-gray-400">Yeni çempionat yaradın, turnir növünü konfiqurasiya edin, rəsmi qaydaları təyin edin və mükafat payını bölün.</p>
        </div>

        <form onSubmit={handleSaveConfig} className="bg-[#12141c] border border-slate-800 p-8 rounded-3xl relative overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Form Column 1: Game & Format */}
            <div className="space-y-4">
              <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase block mb-2 border-b border-slate-800 pb-1 font-display">1. Struktur və Oyun Seçimi</span>
              
              {/* Game Engine Selection */}
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 font-mono">DƏSTƏKLƏNƏN OYUN SİSTEMİ</label>
                <select 
                  value={selectedGame}
                  onChange={(e) => setSelectedGame(e.target.value as GameCategory)}
                  className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-xl p-3 focus:outline-none focus:border-violet-500 font-mono text-xs cursor-pointer"
                >
                  <option value="CS2">Counter-Strike 2 (5v5 Tactical Shooter)</option>
                  <option value="Valorant">VALORANT (5v5 Character Shooter)</option>
                  <option value="Dota 2">Dota 2 (5v5 Tactical MOBA)</option>
                  <option value="LoL">League of Legends (5v5 MOBA)</option>
                </select>
              </div>

              {/* Bracket Format Selection */}
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 font-mono">TURNİR STRUKTURU (BRACKET)</label>
                <div className="grid grid-cols-3 gap-1.5 bg-[#090a0f] p-1 rounded-xl border border-slate-800">
                  <button
                    type="button"
                    onClick={() => setBracketFormat('Double')}
                    className={`py-2 text-[10px] font-bold rounded-lg uppercase tracking-wide transition cursor-pointer ${
                      bracketFormat === 'Double' ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Double Elim
                  </button>
                  <button
                    type="button"
                    onClick={() => setBracketFormat('Swiss')}
                    className={`py-2 text-[10px] font-bold rounded-lg uppercase tracking-wide transition cursor-pointer ${
                      bracketFormat === 'Swiss' ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Swiss
                  </button>
                  <button
                    type="button"
                    onClick={() => setBracketFormat('Single')}
                    className={`py-2 text-[10px] font-bold rounded-lg uppercase tracking-wide transition cursor-pointer ${
                      bracketFormat === 'Single' ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Single Elim
                  </button>
                </div>
              </div>

              {/* Anti-cheat Enforcement toggle */}
              <div className="pt-3">
                <div className="flex items-center justify-between bg-[#090a0f] p-3 rounded-xl border border-slate-800">
                  <div>
                    <span className="text-xs font-bold text-white block">Anti-Cheat Məcburidir</span>
                    <span className="text-[10px] text-slate-500 font-mono">VACNET 3.0 və ya Riot Vanguard</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAntiCheatOn(!antiCheatOn)}
                    className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 focus:outline-none cursor-pointer ${
                      antiCheatOn ? 'bg-emerald-500' : 'bg-gray-800'
                    }`}
                  >
                    <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
                      antiCheatOn ? 'translate-x-6' : ''
                    }`} />
                  </button>
                </div>
              </div>
            </div>

            {/* Form Column 2: Rulebook text */}
            <div className="space-y-4">
              <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase block mb-2 border-b border-slate-800 pb-1 font-display">2. Rəsmi Qayda Kitabçası</span>
              
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 font-mono">RƏSMİ QAYDA MƏTNİ (RULEBOOK)</label>
                <textarea
                  value={rulebook}
                  onChange={(e) => setRulebook(e.target.value)}
                  rows={7}
                  className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-xl p-3 focus:outline-none focus:border-violet-500 font-sans text-xs resize-none"
                  placeholder="Turnir qaydalarını buraya daxil edin..."
                />
              </div>
            </div>

            {/* Form Column 3: Prize Split logic */}
            <div className="space-y-4">
              <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase block mb-2 border-b border-slate-800 pb-1 font-display">3. Mükafat Bölgüsü (Prize Split)</span>
              
              <div className="space-y-3.5">
                <div>
                  <div className="flex justify-between items-center mb-1 text-[10px] font-mono">
                    <span className="text-amber-400 font-bold">🥇 1-Cİ YER (ÇEMPİON):</span>
                    <span className="text-white font-bold">{prizeA}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={prizeA}
                    onChange={(e) => {
                      setPrizeA(Number(e.target.value));
                    }}
                    className="w-full accent-amber-500 cursor-pointer h-1.5 rounded-lg bg-[#090a0f]"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1 text-[10px] font-mono">
                    <span className="text-slate-300 font-bold">🥈 2-Cİ YER (RUNNER-UP):</span>
                    <span className="text-white font-bold">{prizeB}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={prizeB}
                    onChange={(e) => {
                      setPrizeB(Number(e.target.value));
                    }}
                    className="w-full accent-slate-300 cursor-pointer h-1.5 rounded-lg bg-[#090a0f]"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1 text-[10px] font-mono">
                    <span className="text-amber-700 font-bold">🥉 3-CÜ YER (SEMI-FINALIST):</span>
                    <span className="text-white font-bold">{prizeC}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={prizeC}
                    onChange={(e) => {
                      setPrizeC(Number(e.target.value));
                    }}
                    className="w-full accent-amber-700 cursor-pointer h-1.5 rounded-lg bg-[#090a0f]"
                  />
                </div>

                {/* Validation math warning */}
                <div className="p-3 rounded-lg bg-[#090a0f] border border-slate-800 text-[10px] text-slate-500 font-mono flex items-center justify-between">
                  <span>CƏM FAİZ HESABI:</span>
                  <span className={`font-bold ${Number(prizeA) + Number(prizeB) + Number(prizeC) === 100 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {Number(prizeA) + Number(prizeB) + Number(prizeC)}% / 100%
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Save Button */}
          <div className="mt-8 pt-5 border-t border-slate-800 flex justify-end">
            <button
              id="btn-admin-save-config"
              type="submit"
              className="px-6 py-2.5 bg-gradient-to-r from-[#7c3aed] to-[#c084fc] hover:shadow-lg hover:shadow-violet-500/20 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition cursor-pointer font-display"
            >
              🛠️ Mühərrik Konfiqurasiyasını Yadda Saxla
            </button>
          </div>
        </form>
      </section>

    </div>
  );
}
