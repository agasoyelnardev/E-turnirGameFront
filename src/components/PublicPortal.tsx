import React, { useState } from 'react';
import { MatchNode, LeaderboardEntry, GameCategory } from '../types';
import { 
  Tv, 
  Search, 
  SlidersHorizontal, 
  Award, 
  CirclePlay, 
  Flame, 
  ChevronRight, 
  Info, 
  Trophy, 
  ExternalLink,
  ShieldCheck,
  Check,
  Plus,
  Minus,
  BarChart3,
  Target,
  Zap,
  Users,
  ArrowUpDown,
  TrendingUp,
  X,
  Compass,
  Gamepad2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PublicPortalProps {
  matches: MatchNode[];
  leaderboard: LeaderboardEntry[];
  searchTerm: string;
  activeView?: string;
  onShowAlert?: (title: string, body: string, type?: 'success' | 'warning' | 'error') => void;
  onInvitePlayer?: (username: string) => void;
}

export default function PublicPortal({ 
  matches, 
  leaderboard, 
  searchTerm, 
  activeView = 'live-center', 
  onShowAlert,
  onInvitePlayer
}: PublicPortalProps) {
  const [activeGameFilter, setActiveGameFilter] = useState<GameCategory | 'ALL'>('ALL');
  const [selectedMatch, setSelectedMatch] = useState<MatchNode | null>(null);
  const [showStreamSimulator, setShowStreamSimulator] = useState<string | null>(null);
  
  // Interactive State for Fan Voting / Match Predictions
  const [predictions, setPredictions] = useState<Record<string, { voted: 'A' | 'B' | null, votesA: number, votesB: number }>>({
    '1': { voted: null, votesA: 284, votesB: 156 }, // Quarterfinal 1
    '2': { voted: null, votesA: 195, votesB: 243 }, // Quarterfinal 2
    '3': { voted: null, votesA: 412, votesB: 389 }, // Semifinal 1
    '4': { voted: null, votesA: 154, votesB: 142 }, // Semifinal 2
  });

  // Interactive State for Leaderboard Player Comparison
  const [comparedPlayers, setComparedPlayers] = useState<LeaderboardEntry[]>([]);
  const [showCompareModal, setShowCompareModal] = useState<boolean>(false);
  const [inspectedPlayer, setInspectedPlayer] = useState<LeaderboardEntry | null>(null);

  // Filter matches based on game category and search
  const filteredMatches = matches.filter(match => {
    const matchesSearch = 
      (match.teamA?.name.toLowerCase().includes(searchTerm.toLowerCase()) || false) ||
      (match.teamB?.name.toLowerCase().includes(searchTerm.toLowerCase()) || false) ||
      match.roundName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  // Separate matches for the Bracket view (always structured)
  const quarterMatches = matches.filter(m => m.stage === 'Quarter');
  const semiMatches = matches.filter(m => m.stage === 'Semi');
  const finalMatches = matches.filter(m => m.stage === 'Finals');

  // Filter leaderboard based on game and search term
  const filteredLeaderboard = leaderboard.filter(entry => {
    const matchesSearch = entry.username.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          entry.clanTag.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGame = activeGameFilter === 'ALL' || entry.game === activeGameFilter;
    return matchesSearch && matchesGame;
  });

  const getTierColor = (tier: string) => {
    switch(tier) {
      case 'Radiant': return 'from-rose-500 to-fuchsia-500 text-rose-300 border-rose-400';
      case 'Global Elite': return 'from-amber-400 to-amber-600 text-amber-200 border-amber-400';
      case 'Immortal': return 'from-violet-500 to-violet-700 text-violet-300 border-violet-500';
      case 'Legend': return 'from-cyan-400 to-blue-600 text-cyan-200 border-cyan-400';
      default: return 'from-slate-400 to-slate-600 text-slate-100 border-slate-500';
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('az-AZ', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  // Handle fan vote submission
  const handleVote = (matchId: string, team: 'A' | 'B') => {
    const matchPred = predictions[matchId];
    if (!matchPred) return;

    if (matchPred.voted) {
      onShowAlert?.("Artıq Səs Vermisiniz!", "Bu qarşılaşma üçün səsverməniz artıq qeydə alınıb.", "warning");
      return;
    }

    setPredictions(prev => ({
      ...prev,
      [matchId]: {
        voted: team,
        votesA: team === 'A' ? prev[matchId].votesA + 1 : prev[matchId].votesA,
        votesB: team === 'B' ? prev[matchId].votesB + 1 : prev[matchId].votesB,
      }
    }));

    const matchObj = matches.find(m => m.id === matchId);
    const teamName = team === 'A' ? (matchObj?.teamA?.name || 'Komanda A') : (matchObj?.teamB?.name || 'Komanda B');
    onShowAlert?.(
      "Səs Qeydə Alındı!", 
      `Sizin ${teamName} komandası üzrə qalibiyyət proqnozunuz uğurla qeydə alındı.`, 
      "success"
    );
  };

  // Handle adding/removing player for comparison
  const togglePlayerComparison = (player: LeaderboardEntry, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering details modal

    const exists = comparedPlayers.find(p => p.username === player.username);
    if (exists) {
      setComparedPlayers(prev => prev.filter(p => p.username !== player.username));
    } else {
      if (comparedPlayers.length >= 2) {
        onShowAlert?.(
          "Müqayisə Limiti", 
          "Eyni anda maksimum 2 kiberidmançını müqayisə edə bilərsiniz. Əvvəlcə birini çıxarın.", 
          "warning"
        );
        return;
      }
      setComparedPlayers(prev => [...prev, player]);
      onShowAlert?.(
        "Müqayisəyə Əlavə Edildi", 
        `${player.username} müqayisə panelinə əlavə edildi.`, 
        "success"
      );
    }
  };

  // Procedural stats generation based on leaderboard entries for comparison and profile cards
  const generateProceduralStats = (player: LeaderboardEntry) => {
    // Deterministic stats based on player name hash or winrate
    const seed = player.username.charCodeAt(0) + player.username.charCodeAt(1) || 100;
    const winRateEffect = player.winRate - 50; // range e.g. 10 to 30
    
    const aim = Math.min(99, Math.max(70, Math.round(75 + (seed % 15) + (winRateEffect * 0.5))));
    const tactics = Math.min(99, Math.max(70, Math.round(78 + ((seed * 3) % 12) + (winRateEffect * 0.4))));
    const teamwork = Math.min(99, Math.max(70, Math.round(72 + ((seed * 7) % 18) + (winRateEffect * 0.6))));
    const consistency = Math.min(99, Math.max(70, Math.round(70 + ((seed * 9) % 20) + (winRateEffect * 0.3))));

    return { aim, tactics, teamwork, consistency };
  };

  return (
    <div className="space-y-8 font-sans pb-16">
      
      {/* ==================== VIEW 1: LIVE MATCH CENTER ==================== */}
      {activeView === 'live-center' && (
        <>
          {/* Header section with tournament details */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#12141c] to-[#090a0f] p-6 rounded-3xl border border-white/[0.04] shadow-xl">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
                <h3 className="text-xl font-bold text-white tracking-wide font-display">Canlı Çempionat Mərkəzi</h3>
              </div>
              <p className="text-xs text-gray-400">Canlı turnir gedişatını, matç mötərizələrini (bracket), oyun statistikalarını və yayımları izləyin.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-[#090a0f] border border-slate-800 px-3 py-1.5 rounded-xl text-xs flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-400" />
                <span className="text-slate-300 font-bold">Mükafat Fondu:</span>
                <span className="font-mono text-white font-black">$30,000 USD</span>
              </div>
              <div className="bg-[#090a0f] border border-slate-800 px-3 py-1.5 rounded-xl text-xs flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-emerald-400 font-bold">Aktiv Turnir</span>
              </div>
            </div>
          </div>

          {/* TURNİR ANALİTİKASI VƏ STATİSTİKALARI CARDS */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Stat Box 1: Most Picked Maps */}
            <div className="bg-[#12141c] border border-slate-800 p-5 rounded-2xl relative overflow-hidden group hover:border-purple-500/20 transition duration-300">
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none text-white">
                <BarChart3 className="w-16 h-16" />
              </div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono mb-4 flex items-center gap-2">
                <Compass className="w-4 h-4 text-purple-400" /> Ən Çox Seçilən Xəritələr (Pick Rate)
              </h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1">
                    <span className="text-white font-bold">de_mirage</span>
                    <span className="text-purple-400">74% (14 dəfə)</span>
                  </div>
                  <div className="w-full bg-[#090a0f] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-violet-600 to-purple-400 h-full rounded-full" style={{ width: '74%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1">
                    <span className="text-white font-bold">de_inferno</span>
                    <span className="text-purple-400">58% (11 dəfə)</span>
                  </div>
                  <div className="w-full bg-[#090a0f] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-violet-600 to-purple-400 h-full rounded-full" style={{ width: '58%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1">
                    <span className="text-white font-bold">de_ancient</span>
                    <span className="text-purple-400">45% (8 dəfə)</span>
                  </div>
                  <div className="w-full bg-[#090a0f] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-violet-600 to-purple-400 h-full rounded-full" style={{ width: '45%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Stat Box 2: Tournament MVP Nominees */}
            <div className="bg-[#12141c] border border-slate-800 p-5 rounded-2xl relative overflow-hidden group hover:border-amber-500/20 transition duration-300">
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none text-white">
                <Flame className="w-16 h-16" />
              </div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono mb-4 flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-500 animate-pulse" /> Turnirin MVP Liderləri
              </h4>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between bg-[#090a0f]/40 p-2 rounded-lg border border-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded font-bold font-mono">1</span>
                    <span className="text-xs text-white font-semibold">Spitfire [Baku]</span>
                  </div>
                  <span className="text-xs font-mono text-gray-400 font-bold">4 MVP Ləqəbi</span>
                </div>
                <div className="flex items-center justify-between bg-[#090a0f]/40 p-2 rounded-lg border border-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-slate-500/10 text-slate-400 px-1.5 py-0.5 rounded font-bold font-mono">2</span>
                    <span className="text-xs text-white font-semibold">Nighthawk [Qarabağ]</span>
                  </div>
                  <span className="text-xs font-mono text-gray-400 font-bold">3 MVP Ləqəbi</span>
                </div>
                <div className="flex items-center justify-between bg-[#090a0f]/40 p-2 rounded-lg border border-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-slate-500/10 text-slate-400 px-1.5 py-0.5 rounded font-bold font-mono">3</span>
                    <span className="text-xs text-white font-semibold">Synth_Elite [Göygöl]</span>
                  </div>
                  <span className="text-xs font-mono text-gray-400 font-bold">2 MVP Ləqəbi</span>
                </div>
              </div>
            </div>

            {/* Stat Box 3: Active Countdown Widget */}
            <div className="bg-[#12141c] border border-slate-800 p-5 rounded-2xl relative overflow-hidden group hover:border-rose-500/20 transition duration-300 flex flex-col justify-between">
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none text-white">
                <Tv className="w-16 h-16" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono mb-2 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-rose-500 animate-pulse" /> Növbəti Qarşılaşma Sayğacı
                </h4>
                <p className="text-[10px] text-gray-500 mb-2">Böyük Final üçün canlı yayımın başlama vaxtı:</p>
              </div>
              
              <div className="grid grid-cols-4 gap-2 text-center my-1.5">
                <div className="bg-[#090a0f] p-1.5 rounded-lg border border-white/[0.03]">
                  <span className="text-sm font-black text-white block font-mono">01</span>
                  <span className="text-[8px] text-slate-500 uppercase font-bold">Gün</span>
                </div>
                <div className="bg-[#090a0f] p-1.5 rounded-lg border border-white/[0.03]">
                  <span className="text-sm font-black text-white block font-mono">04</span>
                  <span className="text-[8px] text-slate-500 uppercase font-bold">Saat</span>
                </div>
                <div className="bg-[#090a0f] p-1.5 rounded-lg border border-white/[0.03]">
                  <span className="text-sm font-black text-white block font-mono">32</span>
                  <span className="text-[8px] text-slate-500 uppercase font-bold">Dəq</span>
                </div>
                <div className="bg-[#090a0f] p-1.5 rounded-lg border border-white/[0.03]">
                  <span className="text-sm font-black text-[#7c3aed] block font-mono animate-pulse">45</span>
                  <span className="text-[8px] text-slate-500 uppercase font-bold">San</span>
                </div>
              </div>

              <div className="text-[9px] text-slate-400 font-mono text-center flex items-center justify-center gap-1.5">
                <Tv className="w-3 h-3 text-red-500" /> BO5 formatında həlledici böyük döyüş.
              </div>
            </div>
          </section>

          {/* CINEMATIC TOURNAMENT BRACKET VISUALIZER */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-[#7c3aed]" />
              <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display">Çempionat Səbəti (Live Bracket)</h3>
            </div>

            <div className="relative overflow-x-auto pb-4 pt-4 select-none bg-[#12141c] border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 min-w-[900px] relative">
                
                {/* COLUMN 1: QUARTERFINALS */}
                <div className="space-y-6 flex flex-col justify-around">
                  <div className="text-center text-[10px] text-slate-500 font-mono tracking-widest uppercase border-b border-slate-800 pb-2 mb-2 font-display">
                    1/4 Finallar (Rüb Final)
                  </div>
                  
                  {quarterMatches.map((match) => (
                    <div key={match.id} className="relative group">
                      <div className={`absolute -inset-0.5 bg-gradient-to-r from-violet-500/20 to-transparent rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300 ${match.status === 'LIVE' ? 'from-rose-500/20 to-violet-500/20' : ''}`} />
                      
                      <div 
                        onClick={() => setSelectedMatch(match)}
                        className="relative bg-[#12141c] border border-slate-800 group-hover:border-[#7c3aed]/40 rounded-xl p-3.5 transition-all duration-300 cursor-pointer text-left shadow-lg"
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[9px] text-slate-400 font-mono tracking-wider font-display">{match.roundName}</span>
                          <span className={`text-[9px] px-2 py-0.5 rounded font-bold font-mono ${
                            match.status === 'LIVE' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30 animate-pulse' :
                            match.status === 'COMPLETED' ? 'bg-[#090a0f] text-slate-400 border border-slate-800' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          }`}>
                            {match.status === 'LIVE' ? '● LIVE' : match.status === 'COMPLETED' ? 'FİNİŞ' : 'UPCOMING'}
                          </span>
                        </div>

                        {/* Team A */}
                        <div className={`flex justify-between items-center py-1 ${match.scoreA > match.scoreB && match.status === 'COMPLETED' ? 'text-white' : 'text-gray-400'}`}>
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{match.teamA?.logoUrl || '❓'}</span>
                            <span className="text-xs font-semibold truncate max-w-[120px]">{match.teamA?.name || 'TBD'}</span>
                            <span className="text-[9px] text-gray-500 font-mono">[{match.teamA?.clanTag || ''}]</span>
                          </div>
                          <span className="text-xs font-bold font-mono">{match.status !== 'UPCOMING' ? match.scoreA : '-'}</span>
                        </div>

                        {/* Team B */}
                        <div className={`flex justify-between items-center py-1 mt-1 ${match.scoreB > match.scoreA && match.status === 'COMPLETED' ? 'text-white' : 'text-gray-400'}`}>
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{match.teamB?.logoUrl || '❓'}</span>
                            <span className="text-xs font-semibold truncate max-w-[120px]">{match.teamB?.name || 'TBD'}</span>
                            <span className="text-[9px] text-gray-500 font-mono">[{match.teamB?.clanTag || ''}]</span>
                          </div>
                          <span className="text-xs font-bold font-mono">{match.status !== 'UPCOMING' ? match.scoreB : '-'}</span>
                        </div>

                        <div className="mt-2.5 pt-2 border-t border-white/[0.04] flex items-center justify-between text-[10px] text-gray-500">
                          <span className="font-mono">{match.boFormat} formatı</span>
                          <span className="text-violet-400 hover:underline flex items-center gap-1">
                            Detallar <ChevronRight className="w-2.5 h-2.5" />
                          </span>
                        </div>
                      </div>

                      <div className="hidden md:block absolute top-1/2 -right-4 w-4 h-[1px] bg-white/10 group-hover:bg-violet-500/50 transition-colors pointer-events-none" />
                    </div>
                  ))}
                </div>

                {/* COLUMN 2: SEMIFINALS */}
                <div className="space-y-6 flex flex-col justify-around relative">
                  <div className="text-center text-[10px] text-slate-500 font-mono tracking-widest uppercase border-b border-slate-800 pb-2 mb-2 font-display">
                    1/2 Finallar (Yarım Final)
                  </div>

                  {semiMatches.map((match) => (
                    <div key={match.id} className="relative group">
                      <div className="hidden md:block absolute top-1/2 -left-4 w-4 h-[1px] bg-white/10 pointer-events-none" />

                      <div className={`absolute -inset-0.5 bg-gradient-to-r from-[#7c3aed]/30 to-[#ef4444]/20 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300 ${match.status === 'LIVE' ? 'from-[#ef4444]/35 to-[#7c3aed]/30 border border-red-500/20' : ''}`} />
                      
                      <div 
                        onClick={() => setSelectedMatch(match)}
                        className="relative bg-[#12141c] border border-slate-800 group-hover:border-[#7c3aed]/40 rounded-xl p-4 transition-all duration-300 cursor-pointer text-left shadow-xl"
                      >
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-[9px] text-violet-400 font-mono font-bold tracking-wider">{match.roundName}</span>
                          {match.status === 'LIVE' ? (
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                            </span>
                          ) : null}
                        </div>

                        {/* Team A */}
                        <div className={`flex justify-between items-center py-1.5 ${match.status === 'LIVE' ? 'text-white' : 'text-gray-400'}`}>
                          <div className="flex items-center gap-2.5">
                            <span className="text-xl">{match.teamA?.logoUrl || '❓'}</span>
                            <div className="leading-none">
                              <div className="text-xs font-bold">{match.teamA?.name || 'TBD'}</div>
                              <span className="text-[9px] text-gray-500 font-mono">Xal: {match.scoreA}</span>
                            </div>
                          </div>
                          <span className={`text-sm font-black font-mono ${match.status === 'LIVE' ? 'text-rose-400 animate-pulse' : ''}`}>{match.status !== 'UPCOMING' ? match.scoreA : '-'}</span>
                        </div>

                        {/* Team B */}
                        <div className={`flex justify-between items-center py-1.5 mt-1 ${match.status === 'LIVE' ? 'text-white' : 'text-gray-400'}`}>
                          <div className="flex items-center gap-2.5">
                            <span className="text-xl">{match.teamB?.logoUrl || '❓'}</span>
                            <div className="leading-none">
                              <div className="text-xs font-bold">{match.teamB?.name || 'TBD'}</div>
                              <span className="text-[9px] text-gray-500 font-mono">Xal: {match.scoreB}</span>
                            </div>
                          </div>
                          <span className={`text-sm font-black font-mono ${match.status === 'LIVE' ? 'text-rose-400 animate-pulse' : ''}`}>{match.status !== 'UPCOMING' ? match.scoreB : '-'}</span>
                        </div>

                        {match.status === 'LIVE' && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowStreamSimulator(match.streamUrl || 'https://twitch.tv');
                            }}
                            className="mt-3 w-full py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-[10px] rounded-lg flex items-center justify-center gap-1.5 tracking-wider uppercase transition-colors animate-pulse cursor-pointer shadow-md shadow-red-600/30"
                          >
                            <Tv className="w-3.5 h-3.5" /> CANLI YAYIMI İZLƏ
                          </button>
                        )}

                        {match.status !== 'LIVE' && (
                          <div className="mt-2.5 pt-2 border-t border-white/[0.04] flex items-center justify-between text-[10px] text-gray-500">
                            <span className="font-mono">{match.boFormat} • Gərgin Döyüş</span>
                            <span className="text-violet-400 hover:underline flex items-center gap-1">
                              Xəritələr <ChevronRight className="w-2.5 h-2.5" />
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="hidden md:block absolute top-1/2 -right-4 w-4 h-[1px] bg-white/10 pointer-events-none" />
                    </div>
                  ))}
                </div>

                {/* COLUMN 3: GRAND FINALS */}
                <div className="space-y-6 flex flex-col justify-around">
                  <div className="text-center text-[10px] text-slate-500 font-mono tracking-widest uppercase border-b border-slate-800 pb-2 mb-2 font-display">
                    Böyük Final (Grand Final)
                  </div>

                  {finalMatches.map((match) => (
                    <div key={match.id} className="relative group">
                      <div className="hidden md:block absolute top-1/2 -left-4 w-4 h-[1px] bg-white/10 pointer-events-none" />

                      <div className="absolute -inset-1 bg-gradient-to-r from-amber-500/20 via-yellow-500/20 to-red-500/20 rounded-2xl blur-lg opacity-70 group-hover:opacity-100 transition duration-500" />
                      
                      <div 
                        onClick={() => setSelectedMatch(match)}
                        className="relative bg-[#12141c] border-2 border-amber-500/30 group-hover:border-amber-500/60 rounded-2xl p-5 transition-all duration-300 cursor-pointer text-left overflow-hidden"
                      >
                        <div className="absolute top-0 right-0 bg-gradient-to-l from-amber-500/10 to-transparent p-4 pointer-events-none">
                          <Trophy className="w-8 h-8 text-amber-500/40 animate-pulse" />
                        </div>

                        <div className="flex justify-between items-center mb-3">
                          <span className="text-[10px] text-amber-400 font-mono font-bold tracking-widest uppercase flex items-center gap-1">
                            🏆 Böyük Çempionluq
                          </span>
                          <span className="text-[9px] bg-amber-500/20 text-amber-300 font-bold font-mono px-2 py-0.5 rounded border border-amber-500/30">
                            {match.boFormat}
                          </span>
                        </div>

                        {/* Winner 1 */}
                        <div className="flex justify-between items-center py-2 text-gray-400 border-b border-white/[0.04]">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">⚡</span>
                            <div className="leading-none">
                              <div className="text-xs font-bold text-white">Yarımfinal 1 Qalibi</div>
                              <span className="text-[9px] text-gray-500 font-mono">Qarabağ və ya Baku</span>
                            </div>
                          </div>
                          <span className="text-sm font-black font-mono">-</span>
                        </div>

                        {/* Winner 2 */}
                        <div className="flex justify-between items-center py-2 text-gray-400 mt-1">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">🛡️</span>
                            <div className="leading-none">
                              <div className="text-xs font-bold text-white">Yarımfinal 2 Qalibi</div>
                              <span className="text-[9px] text-gray-500 font-mono font-sans">Naxçıvan və ya Göygöl</span>
                            </div>
                          </div>
                          <span className="text-sm font-black font-mono">-</span>
                        </div>

                        <div className="mt-3.5 pt-3 border-t border-amber-500/10 flex items-center justify-between text-[10px] text-gray-400 font-mono">
                          <span>Mükafat: $18,000 Çempiona</span>
                          <span className="text-amber-400 flex items-center gap-1 group-hover:underline">
                            Daha çox <ChevronRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </section>

          {/* DYNAMIC INTERACTIVE FAN PREDICTIONS / VOTING PANEL */}
          <section className="bg-gradient-to-b from-[#12141c] to-[#090a0f] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
                  <Users className="w-5 h-5 text-rose-500" /> Fan Proqnozları & Səsvermə
                </h3>
                <p className="text-xs text-gray-400 mt-1">Matçların kimin qalib gələcəyini proqnozlaşdırın və fan kütləsinin rəyini öyrənin.</p>
              </div>
              <div className="bg-[#090a0f] border border-white/[0.04] px-3.5 py-1.5 rounded-xl font-mono text-[10px] text-gray-400">
                Səsvermə aktivliyi: <span className="text-rose-400 font-bold">1,483 səs</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Vote Match 1 */}
              <div className="bg-[#090a0f] border border-slate-800/80 rounded-2xl p-5 space-y-4">
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="text-purple-400 font-bold">CS2 Masters • Rüb Final 1</span>
                  <span className="text-gray-500">Status: Səsvermə Aktivdir</span>
                </div>

                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🦅</span>
                    <div>
                      <h4 className="text-xs font-bold text-white">Qarabağ Sparks</h4>
                      <p className="text-[9px] text-gray-500 font-mono">Səs: {predictions['1'].votesA}</p>
                    </div>
                  </div>
                  
                  <span className="text-xs text-slate-500 font-mono font-bold">VS</span>

                  <div className="flex items-center gap-2 text-right">
                    <div className="text-right">
                      <h4 className="text-xs font-bold text-white">Baku Firebirds</h4>
                      <p className="text-[9px] text-gray-500 font-mono">Səs: {predictions['1'].votesB}</p>
                    </div>
                    <span className="text-2xl">🔥</span>
                  </div>
                </div>

                {/* Progress bar visualizer */}
                <div>
                  {(() => {
                    const total = predictions['1'].votesA + predictions['1'].votesB;
                    const pctA = Math.round((predictions['1'].votesA / total) * 100);
                    const pctB = 100 - pctA;
                    return (
                      <div className="space-y-1.5">
                        <div className="w-full bg-[#12141c] h-3.5 rounded-full overflow-hidden flex font-mono text-[9px] font-bold relative">
                          <div 
                            className="bg-gradient-to-r from-purple-600 to-indigo-500 h-full flex items-center pl-2 text-white transition-all duration-500"
                            style={{ width: `${pctA}%` }}
                          >
                            {pctA}%
                          </div>
                          <div 
                            className="bg-gradient-to-r from-rose-500 to-red-600 h-full flex items-center justify-end pr-2 text-white ml-auto transition-all duration-500 text-right"
                            style={{ width: `${pctB}%` }}
                          >
                            {pctB}%
                          </div>
                        </div>
                        <div className="flex justify-between text-[9px] font-mono text-gray-500">
                          <span>Qarabağ tərəfdarları</span>
                          <span>Baku tərəfdarları</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Vote buttons */}
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => handleVote('1', 'A')}
                    disabled={predictions['1'].voted !== null}
                    className={`py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                      predictions['1'].voted === 'A' 
                        ? 'bg-purple-600 text-white' 
                        : predictions['1'].voted 
                        ? 'bg-[#12141c] text-gray-600 border border-transparent cursor-not-allowed'
                        : 'bg-[#12141c] hover:bg-purple-500/10 text-slate-300 border border-slate-800 hover:border-purple-500/30'
                    }`}
                  >
                    {predictions['1'].voted === 'A' && <Check className="w-3.5 h-3.5" />} Qarabağa səs ver
                  </button>
                  <button
                    onClick={() => handleVote('1', 'B')}
                    disabled={predictions['1'].voted !== null}
                    className={`py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                      predictions['1'].voted === 'B' 
                        ? 'bg-rose-600 text-white' 
                        : predictions['1'].voted 
                        ? 'bg-[#12141c] text-gray-600 border border-transparent cursor-not-allowed'
                        : 'bg-[#12141c] hover:bg-rose-500/10 text-slate-300 border border-slate-800 hover:border-rose-500/30'
                    }`}
                  >
                    {predictions['1'].voted === 'B' && <Check className="w-3.5 h-3.5" />} Bakuya səs ver
                  </button>
                </div>
              </div>

              {/* Vote Match 2 */}
              <div className="bg-[#090a0f] border border-slate-800/80 rounded-2xl p-5 space-y-4">
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="text-purple-400 font-bold">CS2 Masters • Rüb Final 2</span>
                  <span className="text-gray-500">Status: Səsvermə Aktivdir</span>
                </div>

                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🦊</span>
                    <div>
                      <h4 className="text-xs font-bold text-white">Naxçıvan Khans</h4>
                      <p className="text-[9px] text-gray-500 font-mono">Səs: {predictions['2'].votesA}</p>
                    </div>
                  </div>
                  
                  <span className="text-xs text-slate-500 font-mono font-bold">VS</span>

                  <div className="flex items-center gap-2 text-right">
                    <div className="text-right">
                      <h4 className="text-xs font-bold text-white">Göygöl Phantoms</h4>
                      <p className="text-[9px] text-gray-500 font-mono">Səs: {predictions['2'].votesB}</p>
                    </div>
                    <span className="text-2xl">👻</span>
                  </div>
                </div>

                {/* Progress bar visualizer */}
                <div>
                  {(() => {
                    const total = predictions['2'].votesA + predictions['2'].votesB;
                    const pctA = Math.round((predictions['2'].votesA / total) * 100);
                    const pctB = 100 - pctA;
                    return (
                      <div className="space-y-1.5">
                        <div className="w-full bg-[#12141c] h-3.5 rounded-full overflow-hidden flex font-mono text-[9px] font-bold relative">
                          <div 
                            className="bg-gradient-to-r from-purple-600 to-indigo-500 h-full flex items-center pl-2 text-white transition-all duration-500"
                            style={{ width: `${pctA}%` }}
                          >
                            {pctA}%
                          </div>
                          <div 
                            className="bg-gradient-to-r from-rose-500 to-red-600 h-full flex items-center justify-end pr-2 text-white ml-auto transition-all duration-500 text-right"
                            style={{ width: `${pctB}%` }}
                          >
                            {pctB}%
                          </div>
                        </div>
                        <div className="flex justify-between text-[9px] font-mono text-gray-500">
                          <span>Naxçıvan tərəfdarları</span>
                          <span>Göygöl tərəfdarları</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Vote buttons */}
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => handleVote('2', 'A')}
                    disabled={predictions['2'].voted !== null}
                    className={`py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                      predictions['2'].voted === 'A' 
                        ? 'bg-purple-600 text-white' 
                        : predictions['2'].voted 
                        ? 'bg-[#12141c] text-gray-600 border border-transparent cursor-not-allowed'
                        : 'bg-[#12141c] hover:bg-purple-500/10 text-slate-300 border border-slate-800 hover:border-purple-500/30'
                    }`}
                  >
                    {predictions['2'].voted === 'A' && <Check className="w-3.5 h-3.5" />} Naxçıvana səs ver
                  </button>
                  <button
                    onClick={() => handleVote('2', 'B')}
                    disabled={predictions['2'].voted !== null}
                    className={`py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                      predictions['2'].voted === 'B' 
                        ? 'bg-rose-600 text-white' 
                        : predictions['2'].voted 
                        ? 'bg-[#12141c] text-gray-600 border border-transparent cursor-not-allowed'
                        : 'bg-[#12141c] hover:bg-rose-500/10 text-slate-300 border border-slate-800 hover:border-rose-500/30'
                    }`}
                  >
                    {predictions['2'].voted === 'B' && <Check className="w-3.5 h-3.5" />} Göygölə səs ver
                  </button>
                </div>
              </div>

            </div>
          </section>
        </>
      )}

      {/* ==================== VIEW 2: LEADERBOARD ==================== */}
      {activeView === 'leaderboard' && (
        <>
          {/* Header section with reytinq details */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#12141c] to-[#090a0f] p-6 rounded-3xl border border-white/[0.04] shadow-xl">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <Award className="w-5 h-5 text-amber-400" />
                <h3 className="text-xl font-bold text-white tracking-wide font-display">Kiberidman Liderlər Lövhəsi</h3>
              </div>
              <p className="text-xs text-gray-400">Azərbaycan kiberidmançılarının vahid reytinq xalları, qazancları, rəsmi rütbələri və statistik müqayisəsi.</p>
            </div>
            
            {/* Insights and stats row */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-[#090a0f] border border-slate-800 px-3.5 py-2 rounded-xl text-center">
                <span className="text-[10px] text-gray-400 block uppercase font-mono tracking-wider">Mövsümün sonu</span>
                <span className="text-xs text-amber-400 font-bold font-mono">12 gün 4 saat qalıb</span>
              </div>
              <div className="bg-[#090a0f] border border-slate-800 px-3.5 py-2 rounded-xl text-center">
                <span className="text-[10px] text-gray-400 block uppercase font-mono tracking-wider">Ümumi qazanclar</span>
                <span className="text-xs text-white font-bold font-mono">$142,500+</span>
              </div>
            </div>
          </div>

          {/* Search, Filter & Comparison Info Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            
            {/* Game Category filters */}
            <div className="flex flex-wrap items-center gap-1.5 bg-[#12141c] p-1 rounded-xl border border-slate-800">
              {(['ALL', 'CS2', 'Valorant', 'Dota 2', 'LoL'] as const).map((game) => (
                <button
                  key={game}
                  onClick={() => setActiveGameFilter(game)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
                    (game === 'ALL' && activeGameFilter === 'ALL') || activeGameFilter === game
                      ? 'bg-gradient-to-r from-violet-600 to-[#c084fc] text-white shadow-md font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {game}
                </button>
              ))}
            </div>

            {/* Hint about comparison */}
            <div className="bg-[#12141c] border border-slate-800 rounded-xl px-4 py-2 flex items-center gap-2.5 text-xs text-gray-400">
              <BarChart3 className="w-4 h-4 text-violet-400 shrink-0" />
              <span>Siyahıdan <span className="text-white font-bold">2 oyunçu</span> seçib side-by-side müqayisə edə bilərsiniz.</span>
            </div>
          </div>

          {/* LEADERBOARD TABLE */}
          <div className="bg-[#12141c] border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#090a0f] text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-800 font-mono">
                    <th className="py-4 px-6 text-center w-16">Reytinq</th>
                    <th className="py-4 px-6">Oyunçu</th>
                    <th className="py-4 px-6 text-center">İntizam</th>
                    <th className="py-4 px-6">Ümumi Qazanc</th>
                    <th className="py-4 px-6">Qələbə Faizi</th>
                    <th className="py-4 px-6 text-center">MVP Sayı</th>
                    <th className="py-4 px-6 text-center">Rütbə (Tier)</th>
                    <th className="py-4 px-6 text-right">Müqayisə Aləti</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.03]">
                  {filteredLeaderboard.map((player) => {
                    const isCompared = comparedPlayers.some(p => p.username === player.username);
                    return (
                      <tr 
                        key={player.username}
                        onClick={() => setInspectedPlayer(player)}
                        className="hover:bg-white/[0.02] transition-colors duration-200 group cursor-pointer"
                      >
                        {/* Rank */}
                        <td className="py-4 px-6 text-center">
                          <div className="flex justify-center items-center">
                            {player.rank === 1 ? (
                              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-yellow-500/20 border border-yellow-500/40 text-yellow-400 text-xs font-bold font-mono">1</span>
                            ) : player.rank === 2 ? (
                              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-slate-300/20 border border-slate-300/40 text-slate-300 text-xs font-bold font-mono">2</span>
                            ) : player.rank === 3 ? (
                              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-amber-700/20 border border-amber-700/40 text-amber-500 text-xs font-bold font-mono">3</span>
                            ) : (
                              <span className="text-gray-400 font-mono text-xs font-bold">{player.rank}</span>
                            )}
                          </div>
                        </td>

                        {/* Player Name and Clan Tag */}
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="relative shrink-0 w-8 h-8">
                              <img 
                                src={player.avatarUrl} 
                                alt={player.username} 
                                className="w-8 h-8 rounded-full border border-white/[0.08] object-cover shrink-0 group-hover:scale-105 transition"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute -bottom-1 -right-1 bg-violet-600 rounded-full p-0.5 border border-[#12141c] text-[7px] text-white font-bold leading-none scale-90">
                                AZ
                              </div>
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-sm font-bold text-white group-hover:text-violet-400 transition-colors">
                                  {player.username}
                                </span>
                                <span className="text-[10px] text-gray-500 font-mono font-semibold">[{player.clanTag}]</span>
                              </div>
                              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Azərbaycan kiber liqa</span>
                            </div>
                          </div>
                        </td>

                        {/* Game disciplne */}
                        <td className="py-4 px-6 text-center">
                          <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded border ${
                            player.game === 'CS2' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                            player.game === 'Valorant' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                            player.game === 'Dota 2' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                            'bg-blue-500/10 text-blue-400 border-blue-500/20'
                          }`}>
                            {player.game}
                          </span>
                        </td>

                        {/* Earnings */}
                        <td className="py-4 px-6 font-mono text-xs text-white font-semibold">
                          {formatCurrency(player.earnings)}
                        </td>

                        {/* Win rate progress bar */}
                        <td className="py-4 px-6">
                          <div className="w-full max-w-[140px]" onClick={(e) => e.stopPropagation()}>
                            <div className="flex justify-between items-center text-[10px] font-mono mb-1">
                              <span className="text-emerald-400 font-bold">{player.winRate}% Qəl.</span>
                              <span className="text-gray-500">{100 - player.winRate}% Məğ.</span>
                            </div>
                            <div className="w-full bg-[#090a0f] h-1.5 rounded-full overflow-hidden border border-white/[0.03]">
                              <div 
                                className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full"
                                style={{ width: `${player.winRate}%` }}
                              />
                            </div>
                          </div>
                        </td>

                        {/* MVP counts */}
                        <td className="py-4 px-6 text-center">
                          <div className="inline-flex items-center gap-1 text-xs text-amber-400 font-mono font-bold">
                            <Flame className="w-3.5 h-3.5" />
                            {player.mvpCount} MVP
                          </div>
                        </td>

                        {/* Tier */}
                        <td className="py-4 px-6 text-center">
                          <span className={`inline-block text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-gradient-to-r border shadow-sm ${getTierColor(player.tier)}`}>
                            {player.tier}
                          </span>
                        </td>

                        {/* Comparison trigger */}
                        <td className="py-4 px-6 text-right" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={(e) => togglePlayerComparison(player, e)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-all cursor-pointer flex items-center gap-1.5 ml-auto ${
                              isCompared 
                                ? 'bg-violet-600/20 text-violet-300 border-violet-500/50' 
                                : 'bg-[#090a0f] border-slate-800 text-slate-400 hover:text-white hover:border-violet-500/40'
                            }`}
                          >
                            {isCompared ? (
                              <>
                                <Check className="w-3.5 h-3.5" /> Seçilib
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" /> Müqayisə
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {filteredLeaderboard.length === 0 && (
              <div className="p-12 text-center text-gray-500 text-xs font-mono">
                Axtarışa uyğun kiberidmançı tapılmadı.
              </div>
            )}
          </div>

          {/* FLOATING COMPARISON FOOTER BAR */}
          <AnimatePresence>
            {comparedPlayers.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 50 }}
                className="fixed bottom-6 left-6 right-6 lg:left-88 lg:right-6 bg-[#12141c]/95 border-2 border-violet-500/30 shadow-2xl p-4 rounded-2xl backdrop-blur-md z-30 flex flex-col sm:flex-row items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-violet-600/20 border border-violet-500/30 rounded-xl text-violet-400 shrink-0 hidden sm:block">
                    <BarChart3 className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider font-display">Oyunçu Müqayisə Paneli</h4>
                    <p className="text-[10px] text-gray-400 mt-0.5">Seçilmiş kiberidmançıların müqayisəli analitikası</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center -space-x-2">
                    {comparedPlayers.map(p => (
                      <div key={p.username} className="relative group">
                        <img 
                          src={p.avatarUrl} 
                          alt={p.username}
                          className="w-8 h-8 rounded-full border-2 border-[#12141c] object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <button 
                          onClick={(e) => togglePlayerComparison(p, e)}
                          className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white flex items-center justify-center text-[8px] hover:bg-red-600 transition font-bold cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                    {comparedPlayers.length < 2 && (
                      <div className="w-8 h-8 rounded-full border-2 border-dashed border-slate-700 bg-black/40 flex items-center justify-center text-slate-500 text-xs font-bold">
                        +
                      </div>
                    )}
                  </div>

                  <span className="text-[10px] text-gray-500 font-mono hidden md:inline">
                    ({comparedPlayers.length}/2 kiberidmançı)
                  </span>

                  {comparedPlayers.length === 2 ? (
                    <button
                      onClick={() => setShowCompareModal(true)}
                      className="px-4 py-2 bg-gradient-to-r from-violet-600 to-purple-500 hover:from-violet-700 hover:to-purple-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-violet-600/30 hover:scale-105 transition duration-300 cursor-pointer"
                    >
                      Müqayisəni Başlat
                    </button>
                  ) : (
                    <button
                      disabled
                      className="px-4 py-2 bg-slate-800 text-slate-500 font-bold text-xs uppercase tracking-wider rounded-xl cursor-not-allowed border border-slate-700/50"
                    >
                      Daha 1 oyunçu seçin
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}

      {/* ==================== GLOBAL INTERACTIVE MODALS ==================== */}

      {/* 1. PLAYER COMPARISON MODAL */}
      <AnimatePresence>
        {showCompareModal && comparedPlayers.length === 2 && (
          <div className="fixed inset-0 z-[100] overflow-y-auto flex items-center justify-center p-4 sm:p-6 md:p-10">
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowCompareModal(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-5xl max-h-full bg-[#12141c] border border-slate-800 shadow-2xl rounded-3xl p-6 md:p-8 overflow-y-auto flex flex-col z-10"
            >
              {/* Header */}
              <div className="flex justify-between items-center border-b border-slate-800 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-violet-400" />
                  <h3 className="text-base font-bold text-white uppercase tracking-wider font-display">Kiberidmançı Qarşılaşdırılması</h3>
                </div>
                <button 
                  onClick={() => setShowCompareModal(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Side-by-Side Profile cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
                
                {comparedPlayers.map((player, index) => {
                  const stats = generateProceduralStats(player);
                  const isWinner = index === 0 ? comparedPlayers[0].winRate > comparedPlayers[1].winRate : comparedPlayers[1].winRate > comparedPlayers[0].winRate;
                  
                  return (
                    <div key={player.username} className={`bg-[#090a0f] p-6 rounded-2xl border transition-all duration-300 relative ${isWinner ? 'border-violet-500/40 shadow-lg shadow-violet-500/5' : 'border-slate-800/80'}`}>
                      {isWinner && (
                        <div className="absolute -top-3 left-6 bg-gradient-to-r from-violet-600 to-purple-500 px-3 py-1 rounded-full text-[9px] font-bold uppercase text-white shadow-md font-mono">
                          Lider Faiz
                        </div>
                      )}

                      {/* Bio Info */}
                      <div className="flex items-center gap-4 border-b border-white/[0.04] pb-4 mb-4">
                        <img 
                          src={player.avatarUrl} 
                          alt={player.username} 
                          className="w-16 h-16 rounded-full border border-white/[0.08] object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-lg font-bold text-white font-display">{player.username}</h4>
                            <span className="text-xs text-gray-500 font-mono font-bold">[{player.clanTag}]</span>
                          </div>
                          <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded border inline-block mt-1 ${
                            player.game === 'CS2' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                          }`}>
                            {player.game} PRO
                          </span>
                        </div>
                      </div>

                      {/* Stats numbers */}
                      <div className="grid grid-cols-3 gap-2 text-center mb-6">
                        <div className="bg-[#12141c] p-2.5 rounded-xl border border-white/[0.02]">
                          <span className="text-[10px] text-gray-500 block uppercase font-mono">Qazanclar</span>
                          <span className="text-sm font-bold text-white font-mono">{formatCurrency(player.earnings)}</span>
                        </div>
                        <div className="bg-[#12141c] p-2.5 rounded-xl border border-white/[0.02]">
                          <span className="text-[10px] text-gray-500 block uppercase font-mono">Qələbə Faizi</span>
                          <span className="text-sm font-bold text-emerald-400 font-mono">{player.winRate}%</span>
                        </div>
                        <div className="bg-[#12141c] p-2.5 rounded-xl border border-white/[0.02]">
                          <span className="text-[10px] text-gray-500 block uppercase font-mono">MVP Sayı</span>
                          <span className="text-sm font-bold text-amber-400 font-mono">{player.mvpCount} MVP</span>
                        </div>
                      </div>

                      {/* Gameplay stats bars */}
                      <div className="space-y-4">
                        <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">Performans Bacarıqları</h5>
                        
                        {/* AIM */}
                        <div>
                          <div className="flex justify-between text-xs mb-1 font-mono">
                            <span className="text-gray-300">NİŞAN ALMA (Aim)</span>
                            <span className="text-white font-bold">{stats.aim}/100</span>
                          </div>
                          <div className="w-full bg-[#12141c] h-2 rounded-full overflow-hidden">
                            <div className="bg-gradient-to-r from-red-500 to-amber-500 h-full rounded-full" style={{ width: `${stats.aim}%` }} />
                          </div>
                        </div>

                        {/* TACTICS */}
                        <div>
                          <div className="flex justify-between text-xs mb-1 font-mono">
                            <span className="text-gray-300">TAKTİKA (Tactics)</span>
                            <span className="text-white font-bold">{stats.tactics}/100</span>
                          </div>
                          <div className="w-full bg-[#12141c] h-2 rounded-full overflow-hidden">
                            <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full" style={{ width: `${stats.tactics}%` }} />
                          </div>
                        </div>

                        {/* TEAMWORK */}
                        <div>
                          <div className="flex justify-between text-xs mb-1 font-mono">
                            <span className="text-gray-300">KOMANDA İŞİ (Teamwork)</span>
                            <span className="text-white font-bold">{stats.teamwork}/100</span>
                          </div>
                          <div className="w-full bg-[#12141c] h-2 rounded-full overflow-hidden">
                            <div className="bg-gradient-to-r from-violet-500 to-purple-500 h-full rounded-full" style={{ width: `${stats.teamwork}%` }} />
                          </div>
                        </div>

                        {/* CONSISTENCY */}
                        <div>
                          <div className="flex justify-between text-xs mb-1 font-mono">
                            <span className="text-gray-300">SABİTLİK (Consistency)</span>
                            <span className="text-white font-bold">{stats.consistency}/100</span>
                          </div>
                          <div className="w-full bg-[#12141c] h-2 rounded-full overflow-hidden">
                            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 h-full rounded-full" style={{ width: `${stats.consistency}%` }} />
                          </div>
                        </div>
                      </div>

                    </div>
                  );
                })}

              </div>

              {/* Analytical verdict and actions */}
              <div className="mt-8 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-gray-400 flex items-center gap-2">
                  <Info className="w-4 h-4 text-violet-400" />
                  <span>
                    Analiz: <span className="text-white font-bold">{comparedPlayers[0].username}</span> daha yüksək ümumi qazanca, 
                    <span className="text-white font-bold"> {comparedPlayers[1].username}</span> isə taktiki fərdi xallara malikdir.
                  </span>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setComparedPlayers([])}
                    className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 text-xs font-bold uppercase tracking-wider hover:bg-slate-850 hover:text-white transition cursor-pointer"
                  >
                    Seçimləri sıfırla
                  </button>
                  <button
                    onClick={() => setShowCompareModal(false)}
                    className="px-6 py-2 rounded-xl bg-[#7c3aed] hover:bg-violet-700 text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer"
                  >
                    Müqayisəni bağla
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. PLAYER PROFILE INTERACTIVE DETAIL CARD DRAWER */}
      <AnimatePresence>
        {inspectedPlayer && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setInspectedPlayer(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md bg-[#12141c] border border-slate-800 shadow-2xl rounded-3xl p-6 z-10 text-left font-sans overflow-y-auto max-h-[90vh]"
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h4 className="text-xs font-bold text-violet-400 uppercase tracking-widest font-mono">Oyunçu Şəxsi Kartı</h4>
                  <h3 className="text-lg font-bold text-white mt-1">Gamer Profile Details</h3>
                </div>
                <button 
                  onClick={() => setInspectedPlayer(null)}
                  className="text-slate-500 hover:text-white p-1 rounded-lg hover:bg-white/5 transition cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Cyber Card layout */}
              <div className="bg-[#090a0f] p-5 rounded-2xl border border-slate-800 mb-6 space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none text-white">
                  <ShieldCheck className="w-24 h-24" />
                </div>
                
                <div className="flex items-center gap-4">
                  <img 
                    src={inspectedPlayer.avatarUrl} 
                    alt={inspectedPlayer.username} 
                    className="w-16 h-16 rounded-full border-2 border-violet-500/40 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h3 className="text-base font-black text-white">{inspectedPlayer.username}</h3>
                    <p className="text-xs text-gray-500 font-mono font-semibold">Teq: [{inspectedPlayer.clanTag}] • Rəsmi status</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span className="text-[10px] text-emerald-400 font-bold font-mono">AKTİV TRANSFER STATUSU</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-[#12141c]/60 p-2.5 rounded-xl border border-white/[0.01]">
                    <span className="text-[9px] text-gray-500 block uppercase font-mono">Liqa Reytinqi</span>
                    <span className="text-xs font-bold text-white font-mono">Rank #{inspectedPlayer.rank}</span>
                  </div>
                  <div className="bg-[#12141c]/60 p-2.5 rounded-xl border border-white/[0.01]">
                    <span className="text-[9px] text-gray-500 block uppercase font-mono">Sezon qazancı</span>
                    <span className="text-xs font-bold text-amber-400 font-mono">{formatCurrency(inspectedPlayer.earnings)}</span>
                  </div>
                </div>

                {/* Skill Ratings inside Card */}
                <div className="space-y-2.5 pt-1">
                  <h4 className="text-[9px] font-bold text-slate-500 uppercase tracking-widest font-mono">Göstəricilər</h4>
                  {(() => {
                    const stats = generateProceduralStats(inspectedPlayer);
                    return (
                      <div className="space-y-2 text-[11px]">
                        <div>
                          <div className="flex justify-between font-mono text-gray-400">
                            <span>NİŞAN ALMA (Aim)</span>
                            <span className="text-white font-bold">{stats.aim}%</span>
                          </div>
                          <div className="w-full bg-[#12141c] h-1.5 rounded-full overflow-hidden">
                            <div className="bg-red-500 h-full rounded-full" style={{ width: `${stats.aim}%` }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between font-mono text-gray-400">
                            <span>TAKTİKA (Tactics)</span>
                            <span className="text-white font-bold">{stats.tactics}%</span>
                          </div>
                          <div className="w-full bg-[#12141c] h-1.5 rounded-full overflow-hidden">
                            <div className="bg-cyan-500 h-full rounded-full" style={{ width: `${stats.tactics}%` }} />
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* Achievements row */}
              <div className="space-y-2.5 mb-6">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">Əldə Edilən Nailiyyətlər</h4>
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-[#090a0f] p-2 rounded-xl border border-white/[0.02] text-center">
                    <span className="text-lg block mb-1">🎯</span>
                    <span className="text-[9px] text-white font-bold block leading-tight">Snayper Ustası</span>
                  </div>
                  <div className="bg-[#090a0f] p-2 rounded-xl border border-white/[0.02] text-center">
                    <span className="text-lg block mb-1">🛡️</span>
                    <span className="text-[9px] text-white font-bold block leading-tight">Dəmir Qalxan</span>
                  </div>
                  <div className="bg-[#090a0f] p-2 rounded-xl border border-white/[0.02] text-center">
                    <span className="text-lg block mb-1">💎</span>
                    <span className="text-[9px] text-white font-bold block leading-tight">Milli Əfsanə</span>
                  </div>
                </div>
              </div>

              {/* Close and select for compare/invite buttons */}
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={(e) => {
                      togglePlayerComparison(inspectedPlayer, e);
                      setInspectedPlayer(null);
                    }}
                    className="py-2.5 rounded-xl bg-[#090a0f] border border-slate-800 hover:bg-white/[0.05] text-slate-300 font-bold text-xs uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4 text-violet-400" /> Müqayisə et
                  </button>
                  <button
                    onClick={() => {
                      if (onInvitePlayer) {
                        onInvitePlayer(inspectedPlayer.username);
                      }
                      setInspectedPlayer(null);
                    }}
                    className="py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-500 hover:from-violet-700 hover:to-purple-600 text-white font-bold text-xs uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Gamepad2 className="w-4 h-4" /> Oyuna Dəvət
                  </button>
                </div>
                <button
                  onClick={() => setInspectedPlayer(null)}
                  className="w-full py-2.5 rounded-xl bg-[#090a0f] border border-slate-800 hover:bg-white/[0.05] text-slate-400 hover:text-white font-semibold text-xs transition cursor-pointer"
                >
                  Bağla
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. MATCH DETAILS OVERLAY DRAWER (For Live Match Center cards) */}
      <AnimatePresence>
        {selectedMatch && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedMatch(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-lg bg-[#12141c] border border-slate-800 shadow-2xl rounded-2xl p-6 z-10 text-left font-sans overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-sm font-mono text-[#7c3aed] tracking-wider uppercase font-semibold font-display">{selectedMatch.roundName}</h4>
                  <h3 className="text-lg font-bold text-white mt-1">Xəritə və Qarşılaşma Detalları</h3>
                </div>
                <button 
                  onClick={() => setSelectedMatch(null)}
                  className="text-slate-500 hover:text-white p-1 rounded-lg hover:bg-white/5 transition cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Match Card Row */}
              <div className="bg-[#090a0f] p-4 rounded-xl border border-slate-800 mb-4 flex justify-between items-center text-center">
                <div className="w-1/3">
                  <span className="text-3xl block mb-2">{selectedMatch.teamA?.logoUrl || '❓'}</span>
                  <span className="text-xs font-bold text-white block truncate">{selectedMatch.teamA?.name || 'TBD'}</span>
                  <span className="text-[10px] text-gray-500 font-mono uppercase font-semibold">[{selectedMatch.teamA?.clanTag || ''}]</span>
                </div>
                <div className="w-1/3">
                  <span className="text-2xl font-black font-mono tracking-wider text-violet-400">
                    {selectedMatch.status === 'UPCOMING' ? 'VS' : `${selectedMatch.scoreA} : ${selectedMatch.scoreB}`}
                  </span>
                  <span className={`text-[8px] font-bold block mt-1 py-0.5 px-1.5 rounded uppercase font-mono max-w-min mx-auto ${
                    selectedMatch.status === 'LIVE' ? 'bg-red-500/20 text-red-400' : 'bg-gray-800 text-gray-400'
                  }`}>
                    {selectedMatch.status}
                  </span>
                </div>
                <div className="w-1/3">
                  <span className="text-3xl block mb-2">{selectedMatch.teamB?.logoUrl || '❓'}</span>
                  <span className="text-xs font-bold text-white block truncate">{selectedMatch.teamB?.name || 'TBD'}</span>
                  <span className="text-[10px] text-gray-500 font-mono uppercase font-semibold">[{selectedMatch.teamB?.clanTag || ''}]</span>
                </div>
              </div>

              {/* Map-by-Map detailed Scores */}
              <div className="space-y-3 mb-4">
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">Xəritələr üzrə Hesablar</h5>
                {selectedMatch.liveMapScores && selectedMatch.liveMapScores.length > 0 ? (
                  <div className="space-y-2">
                    {selectedMatch.liveMapScores.map((map, i) => (
                      <div key={i} className="flex justify-between items-center bg-[#090a0f] border border-slate-800 p-3 rounded-lg text-xs font-mono">
                        <span className="text-slate-300 font-bold">{map.mapName}</span>
                        <div className="flex items-center gap-4">
                          <span className={map.scoreA > map.scoreB ? 'text-emerald-400 font-bold' : 'text-slate-400'}>{map.scoreA}</span>
                          <span className="text-slate-600">:</span>
                          <span className={map.scoreB > map.scoreA ? 'text-emerald-400 font-bold' : 'text-slate-400'}>{map.scoreB}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 bg-[#090a0f] border border-slate-800 rounded-lg text-center text-xs text-slate-500">
                    Bu matç üçün hələ xəritə hesabı qeydə alınmayıb.
                  </div>
                )}
              </div>

              {/* LIVE SIMULATED EVENT LOG TIMELINE */}
              <div className="space-y-3 bg-[#090a0f] p-4 rounded-xl border border-slate-800">
                <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" /> Canlı Qarşılaşma Hadisələri (Simulyator)
                </h5>
                <div className="space-y-2 max-h-[120px] overflow-y-auto pr-1 font-mono text-[10px]">
                  {selectedMatch.status === 'LIVE' ? (
                    <>
                      <div className="text-slate-400"><span className="text-rose-400">[Raund 14]</span> Baku Firebirds tərəfindən C4 quruldu (A Plazası)</div>
                      <div className="text-slate-400"><span className="text-violet-400">[Raund 13]</span> Qarabağ Sparks Spitfire tərəfindən təmizləndi (+3 Kill)</div>
                      <div className="text-slate-400"><span className="text-emerald-400">[Raund 12]</span> Spitfire qeyri-adi snayper performansı göstərdi</div>
                    </>
                  ) : selectedMatch.status === 'COMPLETED' ? (
                    <>
                      <div className="text-emerald-400"><span className="text-gray-500">[Finis]</span> Match completed. Grand Champion declared!</div>
                      <div className="text-slate-500"><span className="text-gray-600">[Raund 16]</span> Final Round: Baku Firebirds won the defuse battle</div>
                      <div className="text-slate-500"><span className="text-gray-600">[Raund 15]</span> Timeout requested by Team B Captain</div>
                    </>
                  ) : (
                    <div className="text-slate-500 text-center py-2">Matç hələ başlamayıb. Canlı yayım və hadisələr bu bölmədə görünəcək.</div>
                  )}
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-6 pt-4 border-t border-slate-800 flex gap-2">
                {selectedMatch.status === 'LIVE' ? (
                  <button
                    onClick={() => {
                      setSelectedMatch(null);
                      setShowStreamSimulator(selectedMatch.streamUrl || 'https://twitch.tv');
                    }}
                    className="flex-1 py-2 rounded-xl bg-[#ef4444] hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider transition cursor-pointer"
                  >
                    🔴 Canlı İzlə
                  </button>
                ) : null}
                <button
                  onClick={() => setSelectedMatch(null)}
                  className="flex-1 py-2 rounded-xl bg-[#090a0f] border border-slate-800 hover:bg-white/[0.05] text-slate-300 font-semibold text-xs transition cursor-pointer"
                >
                  Bağla
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4. LIVE STREAM SIMULATOR MODAL (With twitch chat stream simulation) */}
      <AnimatePresence>
        {showStreamSimulator && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
            <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={() => setShowStreamSimulator(null)} />
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="relative w-full max-w-6xl h-full max-h-[85vh] bg-[#090a0f] border border-slate-800 shadow-2xl rounded-3xl overflow-hidden z-10 flex flex-col font-sans"
            >
              {/* Top Stream Header */}
              <div className="p-4 bg-[#12141c] border-b border-slate-800 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-white font-display">Azerbaijan Esports League — Canlı Yayım</h3>
                    <p className="text-[10px] text-gray-400 font-mono">YAYIM: {showStreamSimulator}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowStreamSimulator(null)}
                  className="px-3 py-1.5 rounded-lg bg-red-950/40 hover:bg-red-950/60 text-red-400 hover:text-red-300 font-bold text-xs uppercase tracking-wider transition cursor-pointer border border-red-500/20"
                >
                  Yayımı dayandır x
                </button>
              </div>

              {/* Simulator view */}
              <div className="flex-1 flex flex-col lg:flex-row relative">
                
                {/* Simulated Game Video Screen */}
                <div className="flex-1 bg-black relative flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-violet-950/20 via-black to-amber-950/20 pointer-events-none" />
                  
                  <img 
                    src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200" 
                    alt="Esports tournament broadcast"
                    className="w-full h-full object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black via-black/40 to-transparent flex justify-between items-end">
                    <div className="space-y-1.5">
                      <span className="text-[10px] bg-red-600 px-2 py-0.5 rounded font-mono font-bold tracking-wider text-white">LIVE BROADCAST</span>
                      <h4 className="text-lg font-black text-white font-display">CS2 Masters: Qarabağ Sparks vs Baku Firebirds</h4>
                      <p className="text-xs text-gray-300 font-sans">Sunset xəritəsində gərgin mübarizə davam edir (BO3 Yarımfinal)</p>
                    </div>
                    <div className="flex items-center gap-2 text-white text-xs bg-black/60 backdrop-blur border border-white/[0.08] px-3 py-1.5 rounded-lg font-mono">
                      <ExternalLink className="w-3.5 h-3.5 text-violet-400" />
                      <span>14,562 İZLƏYİCİ</span>
                    </div>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <CirclePlay className="w-16 h-16 text-white/45 hover:text-violet-400 hover:scale-105 transition cursor-pointer" />
                  </div>
                </div>

                {/* Simulated Live Chat Drawer */}
                <div className="w-full lg:w-80 bg-[#12141c] border-t lg:border-t-0 lg:border-l border-white/[0.05] flex flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center gap-1.5 border-b border-white/[0.03] pb-3 mb-3">
                      <Tv className="w-4 h-4 text-violet-400" />
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider font-display">Canlı Söhbət (Chat)</h4>
                    </div>

                    <div className="space-y-3.5 max-h-[350px] overflow-y-auto pr-1">
                      <div className="text-xs">
                        <span className="font-bold text-rose-400 mr-1.5">[Aze_Gamer]</span>
                        <span className="text-gray-300">Qarabağ Sparks çempion olacaq! 🔥</span>
                      </div>
                      <div className="text-xs">
                        <span className="font-bold text-cyan-400 mr-1.5">[BakuBoy]</span>
                        <span className="text-gray-300">Spitfire, inanırıq sənə, 30kill gözləyirik!</span>
                      </div>
                      <div className="text-xs">
                        <span className="font-bold text-amber-400 mr-1.5">[Kiber_Fan]</span>
                        <span className="text-gray-300">Bu turnir möhtəşəmdir. Hər həftə keçirilsin.</span>
                      </div>
                      <div className="text-xs">
                        <span className="font-bold text-violet-400 mr-1.5">[Moderator_Aze]</span>
                        <span className="text-gray-300">Xahiş edirik söhbətdə etik qaydalara riayət edin!</span>
                      </div>
                      <div className="text-xs">
                        <span className="font-bold text-emerald-400 mr-1.5">[CS2_Elite]</span>
                        <span className="text-gray-300">Səsvermədə Qarabağa səs verdim. 72% öndədir.</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/[0.03]">
                    <div className="flex gap-1.5">
                      <input 
                        type="text" 
                        placeholder="Mesaj yazın..."
                        className="flex-1 bg-[#090a0f] text-xs text-white rounded-lg p-2 border border-white/[0.05] focus:outline-none focus:border-violet-500 font-sans"
                        disabled
                      />
                      <button className="bg-violet-600 text-white font-bold text-xs px-3 py-1.5 rounded-lg opacity-50 cursor-not-allowed">
                        Göndər
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
