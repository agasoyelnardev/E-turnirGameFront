import React, { useState } from 'react';
import { PlayerProfile, Team, TournamentCup, TransferAd } from '../types';
import { 
  User, 
  Flame, 
  Sparkles, 
  ShieldCheck, 
  MailPlus, 
  Users2, 
  UserPlus, 
  Upload, 
  Trophy, 
  Crown,
  Share2,
  Calendar,
  CheckCircle2,
  DollarSign,
  Search,
  Filter,
  Handshake,
  PlusCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PlayerPortalProps {
  userProfile: PlayerProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<PlayerProfile>>;
  teams: Team[];
  setTeams: React.Dispatch<React.SetStateAction<Team[]>>;
  cups: TournamentCup[];
  setCups: React.Dispatch<React.SetStateAction<TournamentCup[]>>;
  onShowAlert: (title: string, body: string, type?: 'success' | 'warning' | 'error') => void;
  activeTab?: string;
  transferAds?: TransferAd[];
  setTransferAds?: React.Dispatch<React.SetStateAction<TransferAd[]>>;
}

export default function PlayerPortal({ 
  userProfile, 
  setUserProfile, 
  teams, 
  setTeams, 
  cups, 
  setCups,
  onShowAlert,
  activeTab = 'player-profile',
  transferAds = [],
  setTransferAds = () => {}
}: PlayerPortalProps) {
  
  // 1. Squad Creation States
  const [newTeamName, setNewTeamName] = useState('');
  const [newClanTag, setNewClanTag] = useState('');
  const [newLogoEmoji, setNewLogoEmoji] = useState('⚡');
  const [inviteEmail, setInviteEmail] = useState('');

  // --- TRANSFER MARKET STATES & LOGIC ---
  // Find if user already has an ad on the transfer market
  const myAd = transferAds.find(ad => ad.username.toLowerCase() === userProfile.username.toLowerCase());

  // Local states for posting/editing user's own ad
  const [userPrice, setUserPrice] = useState(myAd ? myAd.value : 5000);
  const [userStatus, setUserStatus] = useState<'Free Agent' | 'Transferə Açıq' | 'Klan Axtarır' | 'Müqaviləli'>(
    myAd ? myAd.status : 'Free Agent'
  );
  const [userBio, setUserBio] = useState(
    myAd ? myAd.bio : "Komandaların uğur qazanması üçün əlimdən gələni etməyə hazıram. Rəsmi turnirlərdə iştirak etmək istəyirəm."
  );
  const [userExpectedSalary, setUserExpectedSalary] = useState(myAd ? myAd.expectedSalary : 800);
  const [userLanguages, setUserLanguages] = useState<string[]>(myAd ? myAd.languages : ["AZ"]);
  const [userTimezone, setUserTimezone] = useState(myAd ? myAd.timezone : "GMT+4");

  // Sync state if myAd is loaded/changed
  React.useEffect(() => {
    if (myAd) {
      setUserPrice(myAd.value);
      setUserStatus(myAd.status);
      setUserBio(myAd.bio);
      setUserExpectedSalary(myAd.expectedSalary || 800);
      setUserLanguages(myAd.languages || ["AZ"]);
      setUserTimezone(myAd.timezone || "GMT+4");
    }
  }, [myAd]);

  // States for filter
  const [filterGame, setFilterGame] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [marketSearchQuery, setMarketSearchQuery] = useState('');
  const [filterSalaryMin, setFilterSalaryMin] = useState<string>('');
  const [filterSalaryMax, setFilterSalaryMax] = useState<string>('');
  const [filterLanguage, setFilterLanguage] = useState<string>('ALL');
  const [filterTimezone, setFilterTimezone] = useState<string>('ALL');

  // States for proposing contracts
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [selectedAdForOffer, setSelectedAdForOffer] = useState<TransferAd | null>(null);
  const [offerBonus, setOfferBonus] = useState('1500');
  const [offerSalary, setOfferSalary] = useState('750');
  const [offerMessage, setOfferMessage] = useState('');

  // Handle Saving User's Own Ad
  const handleSaveAd = (e: React.FormEvent) => {
    e.preventDefault();

    const updatedAd: TransferAd = {
      id: myAd ? myAd.id : `ad-${Date.now()}`,
      username: userProfile.username,
      clanTag: userProfile.clanTag || 'IND',
      avatarUrl: userProfile.avatarUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150',
      game: userProfile.mainGame || 'CS2',
      rankTier: userProfile.rankTier || 'Diamond',
      value: Number(userPrice) || 0,
      status: userStatus,
      bio: userBio,
      winRate: Math.round(userProfile.winLossRatio * 100) || 50,
      mvpCount: userProfile.mvpTitles || 0,
      expectedSalary: Number(userExpectedSalary) || 0,
      languages: userLanguages,
      timezone: userTimezone
    };

    setTransferAds(prev => {
      const exists = prev.some(ad => ad.username.toLowerCase() === userProfile.username.toLowerCase());
      if (exists) {
        return prev.map(ad => ad.username.toLowerCase() === userProfile.username.toLowerCase() ? updatedAd : ad);
      } else {
        return [updatedAd, ...prev];
      }
    });

    onShowAlert(
      "Elan Uğurla Yeniləndi", 
      `Sizin kiberidmançı transfer elanınız $${Number(userPrice).toLocaleString()} qiyməti ilə bazara yerləşdirildi.`, 
      "success"
    );
  };

  // Handle Deleting User's Own Ad
  const handleDeleteAd = () => {
    setTransferAds(prev => prev.filter(ad => ad.username.toLowerCase() !== userProfile.username.toLowerCase()));
    onShowAlert(
      "Elan Silindi", 
      "Sizin transfer elanınız bazardan rəsmi olaraq çıxarıldı.", 
      "warning"
    );
  };

  // Handle Submitting Contract Offer
  const handleSendOfferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAdForOffer) return;

    onShowAlert(
      "Müqavilə Təklifi Göndərildi!", 
      `"${selectedAdForOffer.username}" oyunçusuna $${Number(offerBonus).toLocaleString()} müqavilə bonusu və $${Number(offerSalary).toLocaleString()}/aylıq maaş ilə rəsmi təklif göndərildi.`, 
      "success"
    );

    setIsOfferModalOpen(false);
    setSelectedAdForOffer(null);
    setOfferMessage('');
  };
  // -------------------------------------

  // Find user's current team
  const myTeam = teams.find(t => t.name === userProfile.teamName || t.captain === userProfile.username);

  // Handle Creating a Team
  const handleCreateTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeamName || !newClanTag) {
      onShowAlert("Məlumatlar Əksikdir", "Zəhmət olmasa Komanda Adı və Klan Taqını daxil edin.", "error");
      return;
    }

    const createdTeam: Team = {
      id: `team-${Date.now()}`,
      name: newTeamName,
      logoUrl: newLogoEmoji,
      clanTag: newClanTag.toUpperCase(),
      captain: userProfile.username,
      membersCount: 1,
      members: [userProfile.username],
      createdDate: new Date().toISOString().split('T')[0]
    };

    setTeams(prev => [createdTeam, ...prev]);
    setUserProfile(prev => ({
      ...prev,
      teamName: newTeamName,
      clanTag: newClanTag.toUpperCase()
    }));

    onShowAlert(
      "Klan Uğurla Yaradıldı", 
      `"${newTeamName} [${newClanTag.toUpperCase()}]" klanı yaradıldı və siz rəhbər təyin olundunuz.`, 
      "success"
    );

    // Reset inputs
    setNewTeamName('');
    setNewClanTag('');
  };

  // Handle Inviting a player via email
  const handleInvitePlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) return;

    if (!myTeam) {
      onShowAlert("Yetki Xətası", "Dəvət göndərmək üçün ilk öncə klan yaratmalı və ya bir klana qoşulmalısınız.", "error");
      return;
    }

    onShowAlert(
      "Dəvətnamə Göndərildi", 
      `"${inviteEmail}" ünvanına ${myTeam.name} klanına qoşulmaq üçün rəsmi dəvət göndərildi.`, 
      "success"
    );
    setInviteEmail('');
  };

  // Transfer Team Leadership
  const handleTransferLeadership = (newLeaderUsername: string) => {
    if (!myTeam) return;

    setTeams(prev => prev.map(t => {
      if (t.id === myTeam.id) {
        return { ...t, captain: newLeaderUsername };
      }
      return t;
    }));

    onShowAlert(
      "Rəhbərlik Ötürüldü", 
      `Komanda rəhbərliyi (Captain) rəsmən "${newLeaderUsername}" oyunçusuna ötürüldü.`, 
      "warning"
    );
  };

  // Register Squad into an Arena cup
  const handleRegisterCup = (cupId: string, cupTitle: string) => {
    if (!userProfile.teamName) {
      onShowAlert(
        "Qeydiyyat Mümkün Deyil", 
        "Turnirə qeydiyyat üçün aktiv komandanız olmalıdır. Zəhmət olmasa komanda yaradın.", 
        "error"
      );
      return;
    }

    let alreadyRegistered = false;

    setCups(prev => prev.map(cup => {
      if (cup.id === cupId) {
        if (cup.registeredTeams >= cup.maxTeams) {
          onShowAlert("Slot Dolub", `"${cupTitle}" turnirində artıq boş yer yoxdur.`, "error");
          return cup;
        }
        
        // Simulating single registration prevention
        alreadyRegistered = true;
        return {
          ...cup,
          registeredTeams: cup.registeredTeams + 1
        };
      }
      return cup;
    }));

    if (alreadyRegistered) {
      onShowAlert(
        "Qeydiyyat Təsdiqləndi", 
        `"${userProfile.teamName}" komandası "${cupTitle}" turnirinə rəsmən qeydiyyatdan keçdi!`, 
        "success"
      );
    }
  };

  // Custom Stat visualization layout (Aim, Tactics, Teamwork, Consistency)
  const getStatPercent = (val: number) => `${val}%`;

  return (
    <div className="space-y-12 font-sans pb-16">
      
      {/* 1. PRO GAMER PROFILE HUB */}
      {activeTab === 'player-profile' && (
        <section className="space-y-6">
        <div>
          <h3 className="text-xl font-bold text-white tracking-wide font-display">Peşəkar Gamer Profil Hub-ı</h3>
          <p className="text-xs text-gray-400">Şəxsi göstəriciləriniz, müqavilə detalları və döyüş statistika analizatoru.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Gamer Player Card */}
          <div className="bg-[#12141c] border border-slate-800 rounded-3xl p-6 relative overflow-hidden shadow-2xl flex flex-col justify-between group">
            {/* Ambient background glows */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
            
            {/* Top info */}
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-1">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono font-bold tracking-wider uppercase">SİSTEMDƏ AKTİV</span>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">Qeydiyyat: 2025</span>
              </div>

              {/* Avatar & Clan */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <img 
                    src={userProfile.avatarUrl} 
                    alt={userProfile.username} 
                    className="w-16 h-16 rounded-2xl border border-violet-500/30 object-cover shadow-lg shadow-violet-500/5 group-hover:scale-105 transition duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-violet-600 border border-[#12141c] p-1 rounded-lg">
                    <ShieldCheck className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-lg font-black text-white font-display">{userProfile.username}</h4>
                    <span className="text-xs text-violet-400 font-mono font-bold">[{userProfile.clanTag}]</span>
                  </div>
                  <p className="text-xs text-slate-400 font-medium">{userProfile.fullName}</p>
                  <span className="text-[10px] bg-[#090a0f] text-slate-400 px-2 py-0.5 rounded border border-slate-800 inline-block mt-1 font-mono">{userProfile.role}</span>
                </div>
              </div>

              {/* Status details row */}
              <div className="grid grid-cols-2 gap-3.5 pt-4 border-t border-slate-800 text-xs">
                <div>
                  <span className="text-slate-500 font-mono text-[9px] uppercase block">Klan Komandası</span>
                  <span className="text-slate-300 font-bold block truncate">{userProfile.teamName || 'Yoxdur'}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-mono text-[9px] uppercase block">Müqavilə Statusu</span>
                  <span className="text-emerald-400 font-bold block flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    {userProfile.contractStatus}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 font-mono text-[9px] uppercase block">Toplam Qazanc</span>
                  <span className="text-amber-400 font-mono font-bold block">${userProfile.earnings.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-mono text-[9px] uppercase block">MVP Başlıqları</span>
                  <span className="text-violet-400 font-mono font-bold block flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5" />
                    {userProfile.mvpTitles} MVP
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Card Footer */}
            <div className="mt-8 pt-4 border-t border-slate-800 flex justify-between items-center text-[10px] text-slate-500 font-mono">
              <span className="flex items-center gap-1">
                RÜTBƏ: <span className="text-violet-400 font-bold">{userProfile.rankTier}</span>
              </span>
              <button 
                onClick={() => onShowAlert("Profil Linki Kopyalandı", "Sizin rəsmi kiberidmançı profil kartınızın URL linki kopyalandı.", "success")}
                className="hover:text-white transition flex items-center gap-1 cursor-pointer"
              >
                <Share2 className="w-3 h-3" /> PAYLAŞ
              </button>
            </div>
          </div>

          {/* Radar Chart simulated Performance Analyzer */}
          <div className="lg:col-span-2 bg-[#12141c] border border-slate-800 p-6 rounded-3xl flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex justify-between items-center mb-5">
                <div>
                  <h4 className="text-sm font-bold text-white font-display">Taktiki Performans Analizatoru</h4>
                  <p className="text-xs text-slate-400">Aim, Taktika, Komanda və Davamlılıq üzrə rəsmi statistika dərəcələriniz.</p>
                </div>
                <span className="text-[10px] bg-amber-500/10 text-amber-400 font-mono font-bold px-2 py-1 rounded border border-amber-500/20">
                  REAL-TIME STATS
                </span>
              </div>

              {/* Dynamic Stats Bars acting as polygonal stats */}
              <div className="space-y-4">
                {/* 1. AIM */}
                <div>
                  <div className="flex justify-between items-center text-xs font-mono mb-1">
                    <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-rose-500" />
                      Nişan alma gücü (Aim & Combat)
                    </span>
                    <span className="text-rose-400 font-bold">{userProfile.stats.aim}/100</span>
                  </div>
                  <div className="h-2 bg-[#090a0f] rounded-full overflow-hidden border border-slate-800">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: getStatPercent(userProfile.stats.aim) }}
                      transition={{ duration: 1 }}
                      className="h-full bg-gradient-to-r from-rose-600 to-red-400 rounded-full"
                    />
                  </div>
                </div>

                {/* 2. TACTICS */}
                <div>
                  <div className="flex justify-between items-center text-xs font-mono mb-1">
                    <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                      Taktiki savadlılıq (Map Tactics)
                    </span>
                    <span className="text-amber-400 font-bold">{userProfile.stats.tactics}/100</span>
                  </div>
                  <div className="h-2 bg-[#090a0f] rounded-full overflow-hidden border border-slate-800">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: getStatPercent(userProfile.stats.tactics) }}
                      transition={{ duration: 1, delay: 0.1 }}
                      className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full"
                    />
                  </div>
                </div>

                {/* 3. TEAMWORK */}
                <div>
                  <div className="flex justify-between items-center text-xs font-mono mb-1">
                    <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-violet-500" />
                      Komanda işi (Team Coordination)
                    </span>
                    <span className="text-violet-400 font-bold">{userProfile.stats.teamwork}/100</span>
                  </div>
                  <div className="h-2 bg-[#090a0f] rounded-full overflow-hidden border border-slate-800">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: getStatPercent(userProfile.stats.teamwork) }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-violet-600 to-fuchsia-400 rounded-full"
                    />
                  </div>
                </div>

                {/* 4. CONSISTENCY */}
                <div>
                  <div className="flex justify-between items-center text-xs font-mono mb-1">
                    <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      Davamlılıq fəallığı (Consistency Ratio)
                    </span>
                    <span className="text-emerald-400 font-bold">{userProfile.stats.consistency}/100</span>
                  </div>
                  <div className="h-2 bg-[#090a0f] rounded-full overflow-hidden border border-slate-800">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: getStatPercent(userProfile.stats.consistency) }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Performance tip */}
            <div className="mt-6 p-4 rounded-2xl bg-[#090a0f] border border-slate-800 text-[11px] text-slate-400 flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
              <span>Sizin komanda koordinasiyanız son rüb final oyunlarına əsasən 5% artmışdır. Gəncə Gladiators klanında taktiki və həlledici qərarlarınız reytinqinizi möhkəmləndirir!</span>
            </div>
          </div>

        </div>
      </section>
      )}

      {/* 2. SQUAD & CLAN MANAGEMENT PANEL */}
      {activeTab === 'squad-manage' && (
        <section className="space-y-6">
        <div>
          <h3 className="text-xl font-bold text-white font-display">Klan və Komanda Quruculuğu</h3>
          <p className="text-xs text-gray-400">Öz kiberidman komandanızı təşkil edin, oyunçular dəvət edin və rəhbərliyi tənzimləyin.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Create Team Form */}
          <div className="bg-[#12141c] border border-slate-800 p-6 rounded-3xl shadow-lg">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono mb-4 flex items-center gap-1.5">
              <Users2 className="w-4 h-4 text-violet-400" /> Komanda/Klan Yarat
            </h4>

            <form onSubmit={handleCreateTeam} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] text-slate-400 uppercase tracking-wider mb-1.5 font-mono">KOMANDA ADI</label>
                  <input
                    type="text"
                    value={newTeamName}
                    onChange={(e) => setNewTeamName(e.target.value)}
                    placeholder="Məs: Qarabağ Sparks"
                    className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-xl p-3 focus:outline-none focus:border-violet-500 text-xs font-sans"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 uppercase tracking-wider mb-1.5 font-mono">KLAN TAQI (TAG)</label>
                  <input
                    type="text"
                    value={newClanTag}
                    onChange={(e) => setNewClanTag(e.target.value)}
                    placeholder="Məs: QBR (Maks 3 simvol)"
                    maxLength={3}
                    className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-xl p-3 focus:outline-none focus:border-violet-500 text-xs font-mono"
                  />
                </div>
              </div>

              {/* Logo selection emoji simulator */}
              <div>
                <label className="block text-[10px] text-slate-400 uppercase tracking-wider mb-2 font-mono">KLAN LOGO SİMVOLU</label>
                <div className="flex gap-2.5 bg-[#090a0f] p-3 rounded-xl border border-slate-800">
                  {['⚡', '🔥', '⚔️', '💎', '🛡️', '🌊', '🦁', '🦅'].map(emoji => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setNewLogoEmoji(emoji)}
                      className={`w-9 h-9 text-lg rounded-lg transition-transform ${
                        newLogoEmoji === emoji 
                          ? 'bg-violet-600 scale-110 border border-violet-400' 
                          : 'bg-white/[0.02] hover:bg-white/[0.06]'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:shadow-lg hover:shadow-violet-500/25 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition cursor-pointer font-display"
              >
                Komandanı Qur və Rəhbər Ol
              </button>
            </form>
          </div>

          {/* Active Members & Invites */}
          <div className="bg-[#12141c] border border-slate-800 p-6 rounded-3xl flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-1.5">
                  <UserPlus className="w-4 h-4 text-emerald-400" /> Klan Üzvləri və Dəvətlər
                </h4>
                <span className="text-[10px] text-slate-500 font-mono">MAKS 5 OYUNÇU</span>
              </div>

              {myTeam ? (
                <div className="space-y-3.5">
                  <div className="p-3 bg-[#090a0f] border border-slate-800 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="text-lg">{myTeam.logoUrl}</span>
                      <div>
                        <span className="text-xs font-bold text-white block font-display">{myTeam.name}</span>
                        <span className="text-[9px] text-slate-500 font-mono">Təsis: {myTeam.createdDate}</span>
                      </div>
                    </div>
                    <span className="text-[10px] bg-violet-600/10 border border-violet-500/20 text-violet-400 px-2 py-0.5 rounded uppercase font-mono font-bold">
                      KLAN KODU: #{myTeam.id.slice(-4)}
                    </span>
                  </div>

                  {/* Simulated Members List */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center p-2.5 bg-[#090a0f] border border-slate-800 rounded-lg">
                      <div className="flex items-center gap-2 text-xs">
                        <Crown className="w-3.5 h-3.5 text-amber-500" />
                        <span className="text-white font-bold">{myTeam.captain} (Siz)</span>
                      </div>
                      <span className="text-[9px] text-amber-400 font-mono font-semibold uppercase">Kapitan</span>
                    </div>

                    {myTeam.members.filter(m => m !== myTeam.captain).map(username => (
                      <div key={username} className="flex justify-between items-center p-2.5 bg-[#090a0f] border border-slate-800 rounded-lg">
                        <span className="text-xs text-slate-300 font-medium">{username}</span>
                        <button
                          type="button"
                          onClick={() => handleTransferLeadership(username)}
                          className="text-[9px] text-violet-400 hover:underline hover:text-violet-300 font-semibold cursor-pointer font-display"
                        >
                          Kapitanlığı ötür
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-2xl mb-4">
                  Sizin hal-hazırda rəsmi komandanız yoxdur. Sol tərəfdəki formdan dərhal yeni klan qurun.
                </div>
              )}
            </div>

            {/* Invite input form */}
            <form onSubmit={handleInvitePlayer} className="mt-4 pt-4 border-t border-slate-800 space-y-2">
              <label className="block text-[10px] text-slate-400 uppercase tracking-wider font-mono">OYUNÇULARI E-POÇT / İSTİFADƏÇİ ADI İLƏ DƏVƏT ET</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="Məs: spitfire@eturnir.az"
                  className="flex-1 bg-[#090a0f] text-white border border-slate-800 rounded-xl p-2.5 text-xs focus:outline-none focus:border-violet-500 font-mono"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition cursor-pointer font-display"
                >
                  Dəvət et
                </button>
              </div>
            </form>
          </div>

        </div>

        {/* Global Clans Directory / Mövcud Klanlar Siyahısı */}
        <div className="bg-[#12141c] border border-slate-800 p-6 rounded-3xl mt-8 shadow-lg">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display mb-2 flex items-center gap-2">
            <Users2 className="w-5 h-5 text-violet-400" /> Platformanın Bütün Mövcud Klanları ({teams.length})
          </h4>
          <p className="text-xs text-gray-400 mb-5">
            Yeni yaratdığınız klanlar və sistemdəki digər rəsmi komandalar burada ümumi kiberidman kataloqunda listələnir.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {teams.map((team) => (
              <div 
                key={team.id} 
                className={`bg-[#090a0f] border rounded-2xl p-4.5 space-y-3.5 transition hover:border-violet-500/30 ${
                  team.name === userProfile.teamName ? 'border-violet-500/50 ring-1 ring-violet-500/20' : 'border-slate-800/80'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl bg-white/[0.04] p-1.5 rounded-xl border border-white/[0.05]">{team.logoUrl}</span>
                    <div>
                      <h5 className="text-xs font-bold text-white font-display flex items-center gap-1.5">
                        {team.name}
                        {team.name === userProfile.teamName && (
                          <span className="text-[8px] bg-violet-600/20 text-violet-400 border border-violet-500/30 font-mono px-1.5 py-0.5 rounded uppercase font-bold">Sizin</span>
                        )}
                      </h5>
                      <span className="text-[10px] text-slate-500 font-mono">Tag: <span className="text-violet-400 font-bold">[{team.clanTag}]</span></span>
                    </div>
                  </div>
                  <span className="text-[9px] bg-white/[0.03] border border-white/[0.04] text-slate-400 px-2 py-0.5 rounded font-mono">
                    #{team.id.slice(-4)}
                  </span>
                </div>

                <div className="pt-2 border-t border-slate-800/60 grid grid-cols-2 gap-2 text-[10px] font-mono">
                  <div>
                    <span className="text-slate-500 block uppercase tracking-wider text-[8px]">Kapitan</span>
                    <span className="text-slate-300 font-bold">@{team.captain}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block uppercase tracking-wider text-[8px]">Üzv Sayı</span>
                    <span className="text-slate-300 font-bold">{team.membersCount || team.members?.length || 1} / 5</span>
                  </div>
                </div>

                {team.members && team.members.length > 0 && (
                  <div className="bg-[#12141c]/55 p-2 rounded-xl border border-slate-800/40 text-[9px]">
                    <span className="text-slate-500 block uppercase tracking-wider font-mono text-[7px] mb-1">Klan Üzvləri:</span>
                    <div className="flex flex-wrap gap-1 text-slate-300 font-sans">
                      {team.members.map((member) => (
                        <span key={member} className="bg-slate-800/50 px-1.5 py-0.5 rounded border border-slate-700/30 text-[9px]">
                          {member}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </section>
      )}

      {/* 3. ARENA REGISTRATION LIST */}
      {activeTab === 'arena-reg' && (
        <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-white font-display">Aktiv Arena Kubokları & Qeydiyyat</h3>
            <p className="text-xs text-slate-400">Azərbaycan kiberidman səhnəsinin aktiv çempionatlarında yerinizi bron edin.</p>
          </div>
          <span className="text-xs text-slate-500">Milli lisenziya qaydaları keçərlidir.</span>
        </div>

        {/* Cups Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="arena-cups-grid">
          {cups.map((cup) => {
            const progressPercent = Math.round((cup.registeredTeams / cup.maxTeams) * 100);
            const isFull = cup.registeredTeams >= cup.maxTeams;

            return (
              <div 
                key={cup.id}
                className="bg-[#12141c] border border-slate-800 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between hover:border-violet-500/20 transition group shadow-lg"
              >
                {/* Decorative cup glow */}
                <div className="absolute top-0 right-0 p-4 opacity-10 text-amber-400 group-hover:scale-110 transition duration-300">
                  <Trophy className="w-16 h-16" />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded border ${
                      cup.game === 'CS2' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                      cup.game === 'Valorant' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                      cup.game === 'Dota 2' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                      'bg-blue-500/10 text-blue-400 border-blue-500/20'
                    }`}>
                      {cup.game}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> Başlayır: {cup.startDate}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white mb-2 font-display">{cup.title}</h4>
                  
                  {/* Prize pool badge */}
                  <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono font-bold mb-4">
                    Mükafat Fondu: ${cup.prizePool.toLocaleString()}
                  </div>

                  {/* Progress registration bar */}
                  <div className="space-y-1.5 mb-6">
                    <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                      <span>QEYDİYYATDAN KEÇƏNLƏR</span>
                      <span className="font-bold text-white">{cup.registeredTeams} / {cup.maxTeams} Komanda ({progressPercent}%)</span>
                    </div>
                    <div className="w-full bg-[#090a0f] h-2 rounded-full overflow-hidden border border-slate-800">
                      <div 
                        className="bg-gradient-to-r from-violet-600 to-violet-400 h-full rounded-full transition-all duration-500"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Registration Action button */}
                <button
                  onClick={() => handleRegisterCup(cup.id, cup.title)}
                  disabled={isFull || !userProfile.teamName}
                  className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md flex items-center justify-center gap-2 font-display ${
                    isFull 
                      ? 'bg-slate-800 text-slate-500 border border-slate-700/50 cursor-not-allowed shadow-none'
                      : !userProfile.teamName 
                      ? 'bg-[#12141c] hover:bg-white/[0.03] text-slate-500 border border-slate-800 cursor-pointer'
                      : 'bg-gradient-to-r from-violet-600 to-violet-400 text-white hover:shadow-violet-500/20 cursor-pointer animate-pulse hover:animate-none'
                  }`}
                >
                  <Trophy className="w-4 h-4" />
                  {!userProfile.teamName 
                    ? 'KOMANDANI QEYD ET (KLAN LAZIMDIR)' 
                    : isFull 
                    ? 'SLOTLAR DOLUB' 
                    : 'KOMANDANI TURNİRƏ QEYD ET'
                  }
                </button>
              </div>
            );
          })}
        </div>
      </section>
      )}

      {/* 4. TRANSFER MARKET SECTION */}
      {activeTab === 'transfer-market' && (
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
            <div>
              <h3 className="text-2xl font-extrabold text-white tracking-wide font-display flex items-center gap-2">
                <Handshake className="w-7 h-7 text-amber-400" /> Kiber Transfer Bazarı
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Klublar və təşkilatlar üçün azad agentlər, klan axtaran kiberidmançılar və transfer dərəcələri.
              </p>
            </div>
            <div className="flex items-center gap-2.5 bg-[#12141c] border border-slate-800 px-4 py-2 rounded-2xl">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
              </span>
              <span className="text-[11px] text-slate-300 font-mono font-bold tracking-wider uppercase">BAZAR AKTİVDİR</span>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            
            {/* LEFT SIDE: USER'S OWN TRANSFER CARD & FORM */}
            <div className="xl:col-span-1 space-y-6">
              <div className="bg-[#12141c] border border-slate-800 rounded-3xl p-6 relative overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#7c3aed] to-[#f59e0b]" />

                <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono mb-4 flex items-center gap-1.5">
                  <User className="w-4 h-4 text-violet-400" /> SƏNİN TRANSFER STATUN
                </h4>

                {myAd ? (
                  <div className="mb-6 p-4 bg-[#090a0f] border border-slate-800/80 rounded-2xl">
                    <div className="flex items-center gap-3.5 mb-3">
                      <img 
                        src={userProfile.avatarUrl} 
                        alt={userProfile.username} 
                        className="w-12 h-12 rounded-xl object-cover border border-violet-500/20"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-black text-white font-display">{userProfile.username}</span>
                          <span className="text-[10px] text-violet-400 font-mono font-bold">[{userProfile.clanTag || 'IND'}]</span>
                        </div>
                        <span className="text-[9px] text-slate-500 font-mono block">Əsas Oyun: {userProfile.mainGame || 'CS2'}</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                      <div className="p-2 bg-[#12141c] border border-slate-800/60 rounded-xl">
                        <span className="text-[9px] text-slate-500 block font-mono">STATUS</span>
                        <span className="text-emerald-400 font-bold font-mono text-[10px]">{myAd.status}</span>
                      </div>
                      <div className="p-2 bg-[#12141c] border border-slate-800/60 rounded-xl">
                        <span className="text-[9px] text-slate-500 block font-mono">DƏYƏRİN</span>
                        <span className="text-amber-400 font-bold font-mono text-[10px]">${myAd.value.toLocaleString()}</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-400 italic line-clamp-2">"{myAd.bio}"</p>
                  </div>
                ) : (
                  <div className="mb-6 p-4 bg-[#090a0f] border border-dashed border-slate-800 rounded-2xl text-center">
                    <p className="text-xs text-slate-400">Hal-hazırda transfer bazarında elanınız yoxdur.</p>
                    <p className="text-[10px] text-slate-500 mt-1">Aşağıdakı formdan məlumatlarınızı dolduraraq özünüzü elan edin!</p>
                  </div>
                )}

                {/* Own Ad form */}
                <form onSubmit={handleSaveAd} className="space-y-4">
                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase tracking-wider mb-1.5 font-mono">TRANSFER STATUSU</label>
                    <select
                      value={userStatus}
                      onChange={(e) => setUserStatus(e.target.value as any)}
                      className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-xl p-3 focus:outline-none focus:border-violet-500 text-xs font-mono cursor-pointer"
                    >
                      <option value="Free Agent">Azad Agent (Free Agent)</option>
                      <option value="Transferə Açıq">Transferə Açıq</option>
                      <option value="Klan Axtarır">Klan / Komanda Axtarır</option>
                      <option value="Müqaviləli">Müqaviləli (Yalnız ciddi təkliflər)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase tracking-wider mb-1.5 font-mono">İSTƏNİLƏN QİYMƏT (USD $)</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                        <DollarSign className="w-4 h-4 text-slate-500" />
                      </div>
                      <input
                        type="number"
                        value={userPrice}
                        onChange={(e) => setUserPrice(Number(e.target.value) || 0)}
                        placeholder="Məs: 5000"
                        className="w-full bg-[#090a0f] text-white pl-10 pr-4 py-3 rounded-xl border border-slate-800 focus:outline-none focus:border-violet-500 text-xs font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase tracking-wider mb-1.5 font-mono">TƏQDİMAT / QISA BİO</label>
                    <textarea
                      value={userBio}
                      onChange={(e) => setUserBio(e.target.value)}
                      rows={3}
                      placeholder="Məs: CS2-də 3000 FACEIT Elo. Entry-fragger kimi çıxış edirəm. Günlük 6 saat məşq fəallığı."
                      className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-xl p-3 focus:outline-none focus:border-violet-500 text-xs font-sans resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[10px] text-slate-400 uppercase tracking-wider mb-1.5 font-mono">GÖZLƏNİLƏN MAAŞ ($/ay)</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                          <DollarSign className="w-3.5 h-3.5 text-slate-500" />
                        </div>
                        <input
                          type="number"
                          value={userExpectedSalary}
                          onChange={(e) => setUserExpectedSalary(Number(e.target.value) || 0)}
                          placeholder="Məs: 800"
                          className="w-full bg-[#090a0f] text-white pl-8 pr-2 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-violet-500 text-xs font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] text-slate-400 uppercase tracking-wider mb-1.5 font-mono">SAAT QURŞAĞI</label>
                      <select
                        value={userTimezone}
                        onChange={(e) => setUserTimezone(e.target.value)}
                        className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-xl p-2.5 focus:outline-none focus:border-violet-500 text-xs font-mono cursor-pointer"
                      >
                        <option value="GMT+4">GMT+4 (AZ)</option>
                        <option value="GMT+3">GMT+3 (TR/EU)</option>
                        <option value="GMT+5">GMT+5 (UZ/KZ)</option>
                        <option value="GMT+1">GMT+1 (UK/WEU)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase tracking-wider mb-1.5 font-mono">DANIŞDIĞINIZ DİLLƏR</label>
                    <div className="flex gap-4 mt-1 bg-[#090a0f] border border-slate-800 p-2.5 rounded-xl">
                      {['AZ', 'EN', 'RU'].map(lang => {
                        const checked = userLanguages.includes(lang);
                        return (
                          <label key={lang} className="flex items-center gap-1.5 cursor-pointer text-xs text-slate-300 font-mono">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => {
                                if (checked) {
                                  setUserLanguages(userLanguages.filter(l => l !== lang));
                                } else {
                                  setUserLanguages([...userLanguages, lang]);
                                }
                              }}
                              className="rounded border-slate-800 text-violet-500 focus:ring-violet-500/20 bg-[#090a0f]"
                            />
                            {lang}
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex gap-2.5 pt-2">
                    <button
                      type="submit"
                      className="flex-1 py-2.5 bg-gradient-to-r from-violet-600 to-[#c084fc] text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:shadow-lg hover:shadow-violet-500/20 transition cursor-pointer font-display"
                    >
                      {myAd ? 'Elanı Yenilə' : 'Bazara Yerləşdir'}
                    </button>
                    {myAd && (
                      <button
                        type="button"
                        onClick={handleDeleteAd}
                        className="px-3 py-2.5 bg-red-950/40 hover:bg-red-900/30 border border-red-500/30 text-red-400 font-semibold text-xs uppercase tracking-wider rounded-xl transition cursor-pointer"
                        title="Elanı sil"
                      >
                        Sil
                      </button>
                    )}
                  </div>
                </form>
              </div>

              {/* Tips for Players */}
              <div className="bg-[#12141c]/50 border border-slate-800/80 p-5 rounded-3xl text-xs text-slate-400 space-y-2.5">
                <h5 className="font-bold text-white flex items-center gap-1.5 font-mono text-[10px] uppercase">
                  <Sparkles className="w-4 h-4 text-amber-400" /> TÖVSİYƏLƏR
                </h5>
                <p>1. **Komanda əlaqənizi saxlayın**: Klanı olan oyunçuların klan taqı elanlarında görünür. Klan yaratdıqda transfer elanınız avtomatik yenilənir.</p>
                <p>2. **Statistikanı artırın**: Liderlər Lövhəsindəki yeriniz və MVP sayınız klub təkliflərinə böyük təsir edir.</p>
              </div>
            </div>

            {/* RIGHT SIDE: MARKETPLACE LISTINGS */}
            <div className="xl:col-span-2 space-y-6">
              
              {/* Filter tools */}
              <div className="bg-[#12141c] border border-slate-800 p-6 rounded-3xl space-y-5 shadow-lg relative">
                {/* Header & Reset */}
                <div className="flex items-center justify-between border-b border-slate-800/60 pb-3">
                  <span className="text-[11px] font-bold text-slate-300 font-mono tracking-widest uppercase flex items-center gap-1.5">
                    <Filter className="w-4 h-4 text-violet-400" /> QABAQCIL FILTR SİSTEMİ
                  </span>
                  {(marketSearchQuery || filterGame !== 'ALL' || filterStatus !== 'ALL' || filterSalaryMin || filterSalaryMax || filterLanguage !== 'ALL' || filterTimezone !== 'ALL') && (
                    <button
                      type="button"
                      onClick={() => {
                        setMarketSearchQuery('');
                        setFilterGame('ALL');
                        setFilterStatus('ALL');
                        setFilterSalaryMin('');
                        setFilterSalaryMax('');
                        setFilterLanguage('ALL');
                        setFilterTimezone('ALL');
                      }}
                      className="text-[10px] text-violet-400 hover:text-violet-300 font-mono font-bold uppercase tracking-wider transition cursor-pointer"
                    >
                      Filtrləri Sıfırla ↺
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Search Bar */}
                  <div className="space-y-1">
                    <label className="block text-[9px] text-slate-500 uppercase tracking-wider font-mono">Oyunçu və ya Klan</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                        <Search className="w-3.5 h-3.5" />
                      </div>
                      <input
                        type="text"
                        value={marketSearchQuery}
                        onChange={(e) => setMarketSearchQuery(e.target.value)}
                        placeholder="Məs: Spitfire..."
                        className="w-full bg-[#090a0f] text-white pl-9 pr-3 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-violet-500 text-xs font-mono"
                      />
                    </div>
                  </div>

                  {/* Game filter dropdown */}
                  <div className="space-y-1">
                    <label className="block text-[9px] text-slate-500 uppercase tracking-wider font-mono">Oyun Kateqoriyası</label>
                    <select
                      value={filterGame}
                      onChange={(e) => setFilterGame(e.target.value)}
                      className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono cursor-pointer focus:outline-none focus:border-violet-500"
                    >
                      <option value="ALL">Oyun: Hamısı</option>
                      <option value="CS2">CS2</option>
                      <option value="Valorant">Valorant</option>
                      <option value="Dota 2">Dota 2</option>
                      <option value="LoL">LoL</option>
                    </select>
                  </div>

                  {/* Status filter dropdown */}
                  <div className="space-y-1">
                    <label className="block text-[9px] text-slate-500 uppercase tracking-wider font-mono">Transfer Statusu</label>
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono cursor-pointer focus:outline-none focus:border-violet-500"
                    >
                      <option value="ALL">Status: Hamısı</option>
                      <option value="Free Agent">Free Agent</option>
                      <option value="Transferə Açıq">Transferə Açıq</option>
                      <option value="Klan Axtarır">Klan Axtarır</option>
                      <option value="Müqaviləli">Müqaviləli</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-800/40">
                  {/* Expected Salary Range Min/Max */}
                  <div className="space-y-1">
                    <label className="block text-[9px] text-slate-500 uppercase tracking-wider font-mono">Maaş Aralığı ($ / Aylıq)</label>
                    <div className="flex items-center gap-2">
                      <div className="relative w-full">
                        <span className="absolute inset-y-0 left-2.5 flex items-center text-slate-600 text-[10px] font-mono">$</span>
                        <input
                          type="number"
                          value={filterSalaryMin}
                          onChange={(e) => setFilterSalaryMin(e.target.value)}
                          placeholder="Min"
                          className="w-full bg-[#090a0f] text-white pl-6 pr-1 py-1.5 rounded-xl border border-slate-800 focus:outline-none focus:border-violet-500 text-[11px] font-mono text-center"
                        />
                      </div>
                      <span className="text-slate-600 text-xs">-</span>
                      <div className="relative w-full">
                        <span className="absolute inset-y-0 left-2.5 flex items-center text-slate-600 text-[10px] font-mono">$</span>
                        <input
                          type="number"
                          value={filterSalaryMax}
                          onChange={(e) => setFilterSalaryMax(e.target.value)}
                          placeholder="Max"
                          className="w-full bg-[#090a0f] text-white pl-6 pr-1 py-1.5 rounded-xl border border-slate-800 focus:outline-none focus:border-violet-500 text-[11px] font-mono text-center"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Language filter dropdown */}
                  <div className="space-y-1">
                    <label className="block text-[9px] text-slate-500 uppercase tracking-wider font-mono">Məqbul Danışıq Dili</label>
                    <select
                      value={filterLanguage}
                      onChange={(e) => setFilterLanguage(e.target.value)}
                      className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono cursor-pointer focus:outline-none focus:border-violet-500"
                    >
                      <option value="ALL">Dil: Hamısı</option>
                      <option value="AZ">Azerbaijan (AZ)</option>
                      <option value="EN">English (EN)</option>
                      <option value="RU">Russian (RU)</option>
                    </select>
                  </div>

                  {/* Timezone filter dropdown */}
                  <div className="space-y-1">
                    <label className="block text-[9px] text-slate-500 uppercase tracking-wider font-mono">Oyun Saat Qurşağı</label>
                    <select
                      value={filterTimezone}
                      onChange={(e) => setFilterTimezone(e.target.value)}
                      className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono cursor-pointer focus:outline-none focus:border-violet-500"
                    >
                      <option value="ALL">Zona: Hamısı</option>
                      <option value="GMT+4">GMT+4 (AZ Standard)</option>
                      <option value="GMT+3">GMT+3 (TR/EU Standard)</option>
                      <option value="GMT+5">GMT+5 (UZ/KZ Standard)</option>
                      <option value="GMT+1">GMT+1 (UK/WEU Standard)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Cards Grid list */}
              {(() => {
                const filteredAds = transferAds.filter(ad => {
                  const matchesSearch = marketSearchQuery === '' || 
                    ad.username.toLowerCase().includes(marketSearchQuery.toLowerCase()) ||
                    ad.clanTag.toLowerCase().includes(marketSearchQuery.toLowerCase());
                  
                  const matchesGame = filterGame === 'ALL' || ad.game === filterGame;
                  const matchesStatus = filterStatus === 'ALL' || ad.status === filterStatus;

                  // 1. Expected Salary Filter
                  const minSal = filterSalaryMin === '' ? 0 : Number(filterSalaryMin);
                  const maxSal = filterSalaryMax === '' ? Infinity : Number(filterSalaryMax);
                  const adSalary = ad.expectedSalary !== undefined ? ad.expectedSalary : (ad.value / 10 || 500);
                  const matchesSalary = adSalary >= minSal && adSalary <= maxSal;

                  // 2. Language Filter
                  const matchesLanguage = filterLanguage === 'ALL' || 
                    (ad.languages && ad.languages.includes(filterLanguage));

                  // 3. Timezone Filter
                  const matchesTimezone = filterTimezone === 'ALL' || 
                    ad.timezone === filterTimezone;

                  return matchesSearch && matchesGame && matchesStatus && matchesSalary && matchesLanguage && matchesTimezone;
                });

                if (filteredAds.length === 0) {
                  return (
                    <div className="p-16 text-center border border-dashed border-slate-800 rounded-3xl bg-[#12141c]/50">
                      <div className="w-12 h-12 bg-slate-800/30 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Search className="w-6 h-6 text-slate-500" />
                      </div>
                      <h4 className="text-sm font-bold text-white font-display">Heç Bir Elan Tapılmadı</h4>
                      <p className="text-xs text-slate-500 mt-1">Seçdiyiniz qabaqcıl filtrlərə uyğun heç bir kiberidmançı tapılmadı. Filtrləri sıfırlayın.</p>
                    </div>
                  );
                }

                return (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {filteredAds.map((ad) => {
                      const isOwnAd = ad.username.toLowerCase() === userProfile.username.toLowerCase();
                      const statusColorMap = {
                        'Free Agent': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
                        'Transferə Açıq': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
                        'Klan Axtarır': 'bg-violet-500/10 text-violet-400 border-violet-500/20',
                        'Müqaviləli': 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                      };

                      return (
                        <div 
                          key={ad.id}
                          className={`bg-[#12141c] border rounded-3xl p-5 relative overflow-hidden flex flex-col justify-between hover:border-violet-500/20 transition duration-300 shadow-md group ${
                            isOwnAd ? 'border-violet-500/40 bg-gradient-to-b from-[#12141c] to-violet-950/10' : 'border-slate-800'
                          }`}
                        >
                          {/* Status ribbon/badge */}
                          <div className="absolute top-4 right-4 flex items-center gap-1.5 z-10">
                            <span className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded border uppercase ${
                              statusColorMap[ad.status] || statusColorMap['Free Agent']
                            }`}>
                              {ad.status === 'Free Agent' ? 'Free Agent' : 
                               ad.status === 'Transferə Açıq' ? 'Transferdə' : 
                               ad.status === 'Klan Axtarır' ? 'Klan Axtarır' : 'Müqaviləli'}
                            </span>
                          </div>

                          <div>
                            {/* Header row: Game Category & Tag */}
                            <div className="flex justify-between items-center mb-3.5">
                              <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded border ${
                                ad.game === 'CS2' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                                ad.game === 'Valorant' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                                ad.game === 'Dota 2' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                'bg-blue-500/10 text-blue-400 border-blue-500/20'
                              }`}>
                                {ad.game}
                              </span>
                              {isOwnAd && (
                                <span className="text-[9px] bg-violet-600/20 text-violet-300 px-2 py-0.5 border border-violet-500/30 rounded-md font-mono font-bold uppercase">
                                  Sənin Kartın
                                </span>
                              )}
                            </div>

                            {/* Profile row */}
                            <div className="flex items-center gap-3.5 mb-4">
                              <img 
                                src={ad.avatarUrl} 
                                alt={ad.username} 
                                className="w-12 h-12 rounded-2xl object-cover border border-slate-800 shadow group-hover:scale-105 transition duration-300"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <div className="flex items-center gap-1.5">
                                  <h5 className="font-extrabold text-white text-sm font-display">{ad.username}</h5>
                                  <span className="text-[10px] text-slate-400 font-mono font-bold">[{ad.clanTag}]</span>
                                </div>
                                <p className="text-[10px] text-slate-500 font-mono">Rank: <span className="text-violet-400 font-semibold">{ad.rankTier}</span></p>
                              </div>
                            </div>

                            {/* Bio content */}
                            <p className="text-xs text-slate-400 line-clamp-3 mb-4 min-h-[48px] bg-[#090a0f]/40 p-2.5 rounded-xl border border-slate-800/40 leading-relaxed font-sans">
                              "{ad.bio}"
                            </p>

                            {/* Stats summary section */}
                            <div className="grid grid-cols-2 gap-2.5 bg-[#090a0f] p-3 rounded-xl border border-slate-800/80 text-[10px] font-mono mb-4">
                              <div>
                                <span className="text-slate-500 block text-[9px] uppercase">QƏLƏBƏ REYTİ</span>
                                <span className="text-slate-200 font-bold">{ad.winRate}%</span>
                              </div>
                              <div>
                                <span className="text-slate-500 block text-[9px] uppercase">MVP SAYI</span>
                                <span className="text-slate-200 font-bold flex items-center gap-1">
                                  <Flame className="w-3.5 h-3.5 text-violet-400 animate-pulse" />
                                  {ad.mvpCount} MVP
                                </span>
                              </div>
                              <div className="border-t border-slate-800/40 pt-1.5 col-span-1">
                                <span className="text-slate-500 block text-[9px] uppercase">GÖZLƏNİLƏN MAAŞ</span>
                                <span className="text-emerald-400 font-bold">${(ad.expectedSalary || 800).toLocaleString()}/ay</span>
                              </div>
                              <div className="border-t border-slate-800/40 pt-1.5 col-span-1">
                                <span className="text-slate-500 block text-[9px] uppercase">ZONA VƏ DİLLƏR</span>
                                <span className="text-slate-300 font-semibold block truncate" title={(ad.languages || ["AZ"]).join(", ")}>
                                  {ad.timezone || "GMT+4"} • {(ad.languages || ["AZ"]).join(", ")}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Card bottom: price & offer button */}
                          <div className="flex items-center justify-between pt-3 border-t border-slate-800 mt-2">
                            <div>
                              <span className="text-[9px] text-slate-500 block font-mono uppercase">Müqavilə Qiyməti</span>
                              <span className="text-amber-400 font-mono font-black text-lg">${ad.value.toLocaleString()}</span>
                            </div>

                            {!isOwnAd ? (
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedAdForOffer(ad);
                                  setIsOfferModalOpen(true);
                                }}
                                className="px-3.5 py-2 bg-[#12141c] hover:bg-white/[0.04] text-white border border-slate-800 hover:border-violet-500/30 font-bold text-[11px] uppercase tracking-wider rounded-xl transition cursor-pointer font-display"
                              >
                                Təklif Göndər
                              </button>
                            ) : (
                              <span className="text-[10px] text-slate-500 font-mono italic">Sənin Elanın</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>

          </div>
        </section>
      )}

      {/* CONTRACT OFFER MODAL FOR TRANSFER MARKET */}
      <AnimatePresence>
        {isOfferModalOpen && selectedAdForOffer && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-[#12141c] border border-slate-800 rounded-3xl p-6 w-full max-w-lg relative overflow-hidden shadow-2xl"
            >
              {/* Top ambient glow strip */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-[#7c3aed]" />

              <h3 className="text-lg font-black text-white font-display mb-1.5 flex items-center gap-2">
                <Handshake className="w-5.5 h-5.5 text-emerald-400" /> Rəsmi Müqavilə Təklifi
              </h3>
              <p className="text-xs text-slate-400 mb-5">
                Siz "{selectedAdForOffer.username} [{selectedAdForOffer.clanTag}]" oyunçusuna transfer təklifi göndərirsiniz.
              </p>

              <div className="p-3.5 bg-[#090a0f] border border-slate-800 rounded-2xl flex items-center gap-3.5 mb-5">
                <img 
                  src={selectedAdForOffer.avatarUrl} 
                  alt={selectedAdForOffer.username} 
                  className="w-10 h-10 rounded-xl object-cover border border-slate-800"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-white text-xs">{selectedAdForOffer.username}</span>
                    <span className="text-[9px] text-violet-400 font-mono">[{selectedAdForOffer.clanTag}]</span>
                  </div>
                  <span className="text-[9px] text-slate-500 block font-mono">İstənilən transfer qiyməti: ${selectedAdForOffer.value.toLocaleString()}</span>
                </div>
              </div>

              <form onSubmit={handleSendOfferSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] text-slate-400 uppercase tracking-wider mb-1.5 font-mono">İMZALAMA BONUSU ($)</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                        <DollarSign className="w-3.5 h-3.5" />
                      </div>
                      <input
                        type="number"
                        value={offerBonus}
                        onChange={(e) => setOfferBonus(e.target.value)}
                        className="w-full bg-[#090a0f] text-white pl-8 pr-3 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-violet-500 text-xs font-mono"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] text-slate-400 uppercase tracking-wider mb-1.5 font-mono">AYLIQ MAAŞ ($)</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                        <DollarSign className="w-3.5 h-3.5" />
                      </div>
                      <input
                        type="number"
                        value={offerSalary}
                        onChange={(e) => setOfferSalary(e.target.value)}
                        className="w-full bg-[#090a0f] text-white pl-8 pr-3 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-violet-500 text-xs font-mono"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] text-slate-400 uppercase tracking-wider mb-1.5 font-mono">TƏKLİF MESAJI / ŞƏRTLƏR</label>
                  <textarea
                    value={offerMessage}
                    onChange={(e) => setOfferMessage(e.target.value)}
                    rows={3}
                    placeholder="Məs: Bizim klanda əsas heyətdə entry-fraggerə ehtiyacımız var. Tezliklə başlayacaq Baku Masters turnirinə hazırlaşırıq."
                    className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-xl p-3 focus:outline-none focus:border-violet-500 text-xs font-sans resize-none"
                  />
                </div>

                <div className="flex gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsOfferModalOpen(false);
                      setSelectedAdForOffer(null);
                    }}
                    className="flex-1 py-2.5 bg-[#090a0f] hover:bg-[#12141c] text-slate-400 border border-slate-800 text-xs uppercase tracking-wider rounded-xl transition cursor-pointer font-bold font-display"
                  >
                    Ləğv Et
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:shadow-lg hover:shadow-emerald-500/25 transition cursor-pointer font-display"
                  >
                    Təklifi Göndər
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
