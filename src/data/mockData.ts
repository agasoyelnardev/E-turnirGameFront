import { Team, PlayerProfile, MatchNode, LeaderboardEntry, DisputeTicket, TournamentCup, ServerStatusLog, TransferAd } from '../types';

export const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, username: "Spitfire", clanTag: "QBR", avatarUrl: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150", game: "CS2", earnings: 45000, winRate: 78, mvpCount: 24, tier: "Radiant" },
  { rank: 2, username: "Nighthawk", clanTag: "BAK", avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150", game: "Valorant", earnings: 38200, winRate: 72, mvpCount: 19, tier: "Global Elite" },
  { rank: 3, username: "ShadowBlade", clanTag: "GNJ", avatarUrl: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150", game: "Dota 2", earnings: 35000, winRate: 69, mvpCount: 15, tier: "Immortal" },
  { rank: 4, username: "Elixir", clanTag: "SUM", avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150", game: "LoL", earnings: 29000, winRate: 65, mvpCount: 12, tier: "Legend" },
  { rank: 5, username: "Khaos", clanTag: "NXN", avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150", game: "CS2", earnings: 27500, winRate: 63, mvpCount: 10, tier: "Global Elite" },
  { rank: 6, username: "ApexPredator", clanTag: "QBR", avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150", game: "Valorant", earnings: 24000, winRate: 61, mvpCount: 8, tier: "Immortal" },
  { rank: 7, username: "Zephyr", clanTag: "LNK", avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150", game: "LoL", earnings: 22100, winRate: 60, mvpCount: 7, tier: "Legend" },
  { rank: 8, username: "Tectonic", clanTag: "SKF", avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150", game: "Dota 2", earnings: 19500, winRate: 58, mvpCount: 6, tier: "Diamond" },
  { rank: 9, username: "Vortex", clanTag: "BAK", avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150", game: "Valorant", earnings: 18000, winRate: 56, mvpCount: 5, tier: "Diamond" },
  { rank: 10, username: "Nova", clanTag: "GYG", avatarUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150", game: "CS2", earnings: 16500, winRate: 55, mvpCount: 4, tier: "Diamond" },
];

export const INITIAL_TEAMS: Team[] = [
  { id: "team-1", name: "Qarabağ Sparks", logoUrl: "⚡", clanTag: "QBR", captain: "Spitfire", membersCount: 5, members: ["Spitfire", "ApexPredator", "Cobra", "Slayer", "Phoenix"], createdDate: "2025-10-15" },
  { id: "team-2", name: "Baku Firebirds", logoUrl: "🔥", clanTag: "BAK", captain: "Nighthawk", membersCount: 5, members: ["Nighthawk", "Vortex", "Frost", "Reaper", "Zealot"], createdDate: "2025-11-01" },
  { id: "team-3", name: "Gəncə Gladiators", logoUrl: "⚔️", clanTag: "GNJ", captain: "ShadowBlade", membersCount: 4, members: ["ShadowBlade", "Ironheart", "Crusher", "Warlord"], createdDate: "2025-08-20" },
  { id: "team-4", name: "Sumqayıt Synth", logoUrl: "💎", clanTag: "SUM", captain: "Elixir", membersCount: 4, members: ["Elixir", "Pulse", "Cyber", "Rhythm"], createdDate: "2025-12-05" },
  { id: "team-5", name: "Naxçıvan IronClad", logoUrl: "🛡️", clanTag: "NXN", captain: "Khaos", membersCount: 5, members: ["Khaos", "Rampart", "Aegis", "Vanguard", "Colossus"], createdDate: "2025-09-12" },
  { id: "team-6", name: "Lənkəran Caspian", logoUrl: "🌊", clanTag: "LNK", captain: "Zephyr", membersCount: 3, members: ["Zephyr", "Anchor", "Tide"], createdDate: "2026-01-10" },
];

export const INITIAL_MATCHES: MatchNode[] = [
  // Quarterfinals
  {
    id: "match-q1",
    stage: "Quarter",
    roundName: "1/4 Final (Oyun 1)",
    teamA: { name: "Qarabağ Sparks", logoUrl: "⚡", clanTag: "QBR" },
    teamB: { name: "Sumqayıt Synth", logoUrl: "💎", clanTag: "SUM" },
    scoreA: 2,
    scoreB: 1,
    status: "COMPLETED",
    boFormat: "BO3",
    liveMapScores: [
      { mapName: "Mirage", scoreA: 13, scoreB: 8 },
      { mapName: "Anubis", scoreA: 9, scoreB: 13 },
      { mapName: "Ancient", scoreA: 13, scoreB: 11 }
    ]
  },
  {
    id: "match-q2",
    stage: "Quarter",
    roundName: "1/4 Final (Oyun 2)",
    teamA: { name: "Baku Firebirds", logoUrl: "🔥", clanTag: "BAK" },
    teamB: { name: "Lənkəran Caspian", logoUrl: "🌊", clanTag: "LNK" },
    scoreA: 2,
    scoreB: 0,
    status: "COMPLETED",
    boFormat: "BO3",
    liveMapScores: [
      { mapName: "Ascent", scoreA: 13, scoreB: 5 },
      { mapName: "Bind", scoreA: 13, scoreB: 7 }
    ]
  },
  {
    id: "match-q3",
    stage: "Quarter",
    roundName: "1/4 Final (Oyun 3)",
    teamA: { name: "Gəncə Gladiators", logoUrl: "⚔️", clanTag: "GNJ" },
    teamB: { name: "Naxçıvan IronClad", logoUrl: "🛡️", clanTag: "NXN" },
    scoreA: 1,
    scoreB: 2,
    status: "COMPLETED",
    boFormat: "BO3",
    liveMapScores: [
      { mapName: "Overpass", scoreA: 11, scoreB: 13 },
      { mapName: "Vertigo", scoreA: 13, scoreB: 10 },
      { mapName: "Inferno", scoreA: 8, scoreB: 13 }
    ]
  },
  {
    id: "match-q4",
    stage: "Quarter",
    roundName: "1/4 Final (Oyun 4)",
    teamA: { name: "Şəki Falcons", logoUrl: "🦅", clanTag: "SKF" },
    teamB: { name: "Göygöl Aurora", logoUrl: "🌌", clanTag: "GYG" },
    scoreA: 0,
    scoreB: 0,
    status: "UPCOMING",
    boFormat: "BO3"
  },

  // Semifinals
  {
    id: "match-s1",
    stage: "Semi",
    roundName: "1/2 Final (Oyun 1)",
    teamA: { name: "Qarabağ Sparks", logoUrl: "⚡", clanTag: "QBR" },
    teamB: { name: "Baku Firebirds", logoUrl: "🔥", clanTag: "BAK" },
    scoreA: 12,
    scoreB: 11,
    status: "LIVE",
    boFormat: "BO3",
    streamUrl: "https://twitch.tv/esports_azerbaijan",
    liveMapScores: [
      { mapName: "Lotus (Map 1)", scoreA: 13, scoreB: 9 },
      { mapName: "Haven (Map 2)", scoreA: 10, scoreB: 13 },
      { mapName: "Sunset (Map 3 - Canlı)", scoreA: 12, scoreB: 11 }
    ]
  },
  {
    id: "match-s2",
    stage: "Semi",
    roundName: "1/2 Final (Oyun 2)",
    teamA: { name: "Naxçıvan IronClad", logoUrl: "🛡️", clanTag: "NXN" },
    teamB: { name: "Göygöl Aurora", logoUrl: "🌌", clanTag: "GYG" }, // TBD solved from Q4
    scoreA: 0,
    scoreB: 0,
    status: "UPCOMING",
    boFormat: "BO3"
  },

  // Grand Finals
  {
    id: "match-f1",
    stage: "Finals",
    roundName: "Böyük Final (Grand Final)",
    teamA: null, // Winner of S1
    teamB: null, // Winner of S2
    scoreA: 0,
    scoreB: 0,
    status: "UPCOMING",
    boFormat: "BO5"
  }
];

export const INITIAL_CUPS: TournamentCup[] = [
  { id: "cup-1", title: "Baku Masters: CS2 Arena", game: "CS2", prizePool: 25000, registeredTeams: 54, maxTeams: 64, status: "Qeydiyyat", startDate: "2026-07-15" },
  { id: "cup-2", title: "Caspian Cup: Valorant Elite", game: "Valorant", prizePool: 15000, registeredTeams: 32, maxTeams: 32, status: "Davam Edir", startDate: "2026-06-28" },
  { id: "cup-3", title: "Qarabağ Memorial: Dota 2", game: "Dota 2", prizePool: 30000, registeredTeams: 12, maxTeams: 16, status: "Qeydiyyat", startDate: "2026-07-22" },
  { id: "cup-4", title: "Azerbaijan Super League: LoL", game: "LoL", prizePool: 20000, registeredTeams: 8, maxTeams: 16, status: "Qeydiyyat", startDate: "2026-08-01" },
];

export const INITIAL_TICKETS: DisputeTicket[] = [
  { id: "tkt-101", matchId: "match-q1", teams: "Qarabağ Sparks vs Sumqayıt Synth", category: "Hacking/Cheat", reporter: "Elixir", status: "Açıq", description: "Slayr ləqəbli oyunçunun divar arxasından nişan alma şübhəsi (Wallhack). Videomaterial əlavə olunub.", timestamp: "2026-07-02 12:44" },
  { id: "tkt-102", matchId: "match-q3", teams: "Gəncə Gladiators vs Naxçıvan IronClad", category: "Gecikmə", reporter: "ShadowBlade", status: "Həll edilib", description: "Xətt kəsilməsi səbəbindən 10 dəqiqəlik texniki fasilə tələbi. Hakimlər tərəfindən təsdiqləndi.", timestamp: "2026-07-01 18:22" },
  { id: "tkt-103", matchId: "match-s1", teams: "Qarabağ Sparks vs Baku Firebirds", category: "Qeyri-idman hərəkəti", reporter: "Nighthawk", status: "Açıq", description: "Rəqib oyunçu söhbət pəncərəsində təhqiramiz ifadələr istifadə edir. Skrinşotlar mövcuddur.", timestamp: "2026-07-02 14:15" },
];

export const SERVER_STATUS_LOGS: ServerStatusLog[] = [
  { id: "srv-aze-1", serverName: "Baku-Edge-01 (Daxili)", location: "Bakı, Delta Telecom", latencyMs: 4, status: "Online", cpuUsage: 34 },
  { id: "srv-aze-2", serverName: "Baku-Edge-02 (Sıxlıq)", location: "Bakı, Delta Telecom", latencyMs: 6, status: "Online", cpuUsage: 78 },
  { id: "srv-eu-west", serverName: "Frankfurt-Proxy", location: "Frankfurt, Equinix", latencyMs: 45, status: "Online", cpuUsage: 56 },
  { id: "srv-eu-east", serverName: "Istanbul-Relay", location: "İstanbul, Türk Telekom", latencyMs: 22, status: "Online", cpuUsage: 41 },
];

export const INITIAL_USER_PROFILE: PlayerProfile = {
  username: "AzeGladiator",
  fullName: "Elnar Ağasoy",
  clanTag: "GNJ",
  avatarUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150",
  role: "Peşəkar Kiberidmançı",
  contractStatus: "Aktiv",
  teamName: "Gəncə Gladiators",
  earnings: 12400,
  winLossRatio: 0.68,
  mvpTitles: 8,
  rankTier: "Immortal",
  stats: {
    aim: 89,
    tactics: 92,
    teamwork: 85,
    consistency: 80
  }
};

export const INITIAL_TRANSFER_ADS: TransferAd[] = [
  {
    id: "ad-1",
    username: "Spitfire",
    clanTag: "QBR",
    avatarUrl: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150",
    game: "CS2",
    rankTier: "Radiant",
    value: 12500,
    status: "Transferə Açıq",
    bio: "Bakı Masters çempionu. Aqressiv entry fragger rolunda oynayıram. Yeni mövsüm üçün təkliflərə açığam.",
    winRate: 78,
    mvpCount: 24,
    expectedSalary: 1500,
    languages: ["AZ", "EN"],
    timezone: "GMT+4"
  },
  {
    id: "ad-2",
    username: "Nighthawk",
    clanTag: "BAK",
    avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
    game: "Valorant",
    rankTier: "Global Elite",
    value: 9800,
    status: "Müqaviləli",
    bio: "Baku Firebirds lideri. Yalnız ciddi klub təkliflərini nəzərdən keçirirəm. Aktiv müqaviləm var.",
    winRate: 72,
    mvpCount: 19,
    expectedSalary: 1200,
    languages: ["AZ", "RU"],
    timezone: "GMT+4"
  },
  {
    id: "ad-3",
    username: "ShadowBlade",
    clanTag: "GNJ",
    avatarUrl: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150",
    game: "Dota 2",
    rankTier: "Immortal",
    value: 8000,
    status: "Transferə Açıq",
    bio: "Position 2 (Midlaner). Draft və kapitanlıq təcrübəm yüksəkdir. Aktiv klan axtarıram.",
    winRate: 69,
    mvpCount: 15,
    expectedSalary: 950,
    languages: ["AZ", "EN", "RU"],
    timezone: "GMT+3"
  },
  {
    id: "ad-4",
    username: "Elixir",
    clanTag: "SUM",
    avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150",
    game: "LoL",
    rankTier: "Legend",
    value: 7500,
    status: "Free Agent",
    bio: "Jungler rolunda çıxış edirəm. Bu mövsüm 65% winrate ilə 200+ oyun oynamışam. Azad agentəm.",
    winRate: 65,
    mvpCount: 12,
    expectedSalary: 800,
    languages: ["AZ", "EN"],
    timezone: "GMT+4"
  },
  {
    id: "ad-5",
    username: "Nova",
    clanTag: "GYG",
    avatarUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150",
    game: "CS2",
    rankTier: "Diamond",
    value: 4800,
    status: "Free Agent",
    bio: "Lurker və clutcher. Gərgin anlarda soyuqqanlı qərarlar və təkbaşına raund qazanma bacarığı.",
    winRate: 55,
    mvpCount: 4,
    expectedSalary: 500,
    languages: ["AZ"],
    timezone: "GMT+5"
  },
  {
    id: "ad-6",
    username: "Zephyr",
    clanTag: "LNK",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
    game: "LoL",
    rankTier: "Legend",
    value: 6200,
    status: "Klan Axtarır",
    bio: "Support / ADC flex. Komanda daxili koordinasiyaya və makro idarəetməyə böyük önəm verirəm.",
    winRate: 60,
    mvpCount: 7,
    expectedSalary: 750,
    languages: ["AZ", "EN", "RU"],
    timezone: "GMT+3"
  }
];
