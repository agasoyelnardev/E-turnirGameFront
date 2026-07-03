export type GameCategory = 'CS2' | 'Valorant' | 'Dota 2' | 'LoL';

export interface PlayerStats {
  aim: number;        // Nişan alma (0-100)
  tactics: number;    // Taktika (0-100)
  teamwork: number;   // Komanda işi (0-100)
  consistency: number;// Sabitlik (0-100)
}

export interface PlayerProfile {
  username: string;
  fullName: string;
  clanTag: string;
  avatarUrl: string;
  role: string;
  contractStatus: 'Aktiv' | 'Müqaviləsiz' | 'Transferdə';
  teamName: string;
  earnings: number;
  winLossRatio: number; // e.g. 0.72 for 72%
  mvpTitles: number;
  rankTier: 'Radiant' | 'Global Elite' | 'Immortal' | 'Legend' | 'Diamond';
  stats: PlayerStats;
  mainGame?: GameCategory;
}

export interface Team {
  id: string;
  name: string;
  logoUrl: string;
  clanTag: string;
  captain: string;
  membersCount: number;
  members: string[]; // usernames
  createdDate: string;
}

export interface MatchMapScore {
  mapName: string;
  scoreA: number;
  scoreB: number;
}

export interface MatchNode {
  id: string;
  stage: 'Quarter' | 'Semi' | 'Finals';
  teamA: {
    name: string;
    logoUrl: string;
    clanTag: string;
  } | null;
  teamB: {
    name: string;
    logoUrl: string;
    clanTag: string;
  } | null;
  scoreA: number;
  scoreB: number;
  status: 'LIVE' | 'UPCOMING' | 'COMPLETED' | 'PAUSED';
  boFormat: 'BO1' | 'BO3' | 'BO5';
  streamUrl?: string;
  liveMapScores?: MatchMapScore[];
  roundName: string; // e.g. "Rüb yarımfinal 1" or "Böyük Final"
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  clanTag: string;
  avatarUrl: string;
  game: GameCategory;
  earnings: number;
  winRate: number; // e.g. 74 for 74%
  mvpCount: number;
  tier: 'Radiant' | 'Global Elite' | 'Immortal' | 'Legend' | 'Diamond';
}

export interface DisputeTicket {
  id: string;
  matchId: string;
  teams: string; // Team A vs Team B
  category: 'Hacking/Cheat' | 'Gecikmə' | 'Qeyri-idman hərəkəti' | 'Texniki problem';
  reporter: string;
  status: 'Açıq' | 'Həll edilib' | 'İmtina edilib';
  description: string;
  timestamp: string;
}

export interface TournamentCup {
  id: string;
  title: string;
  game: GameCategory;
  prizePool: number;
  registeredTeams: number;
  maxTeams: number;
  status: 'Qeydiyyat' | 'Davam Edir' | 'Bitib';
  startDate: string;
}

export interface ServerStatusLog {
  id: string;
  serverName: string;
  location: string;
  latencyMs: number;
  status: 'Online' | 'Gecikmə Yüksək' | 'Oflayn';
  cpuUsage: number;
}

export interface TransferAd {
  id: string;
  username: string;
  clanTag: string;
  avatarUrl: string;
  game: GameCategory;
  rankTier: string;
  value: number; // transfer price
  status: 'Free Agent' | 'Transferə Açıq' | 'Klan Axtarır' | 'Müqaviləli';
  bio: string;
  winRate: number;
  mvpCount: number;
  expectedSalary: number; // Gözlənilən aylıq maaş (USD)
  languages: string[]; // Danışdığı dillər (məs: ["AZ", "EN", "RU"])
  timezone: string; // Oyun saat qurşağı (məs: "GMT+4", "GMT+3")
}

export interface GameInvite {
  id: string;
  sender: {
    username: string;
    avatarUrl: string;
    clanTag: string;
    rankTier: string;
  };
  recipient: string; // username
  game: GameCategory;
  status: 'pending' | 'accepted' | 'declined';
  timestamp: string;
  isIncoming: boolean; // if true, received by current user; else sent by current user
}

