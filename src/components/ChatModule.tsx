import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  Send, 
  UserPlus, 
  Users, 
  Gamepad2, 
  Search, 
  Trash2, 
  X, 
  UserCheck, 
  Sparkles, 
  AlertCircle, 
  CornerDownRight, 
  Tv, 
  ShieldCheck, 
  Check, 
  CheckCheck,
  Zap,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PlayerProfile } from '../types';

interface ChatModuleProps {
  userProfile: PlayerProfile;
  onShowAlert: (title: string, body: string, type: 'success' | 'warning' | 'error') => void;
  setCurrentTab?: (tab: string) => void;
}

interface Message {
  id: string;
  sender: 'me' | string; // 'me' or sender's username
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
  isInvite?: boolean;
  inviteGame?: string;
  inviteStatus?: 'pending' | 'accepted' | 'declined';
}

interface Friend {
  id: string;
  username: string;
  clanTag: string;
  avatarUrl: string;
  status: 'Online' | 'Oynayır' | 'Oflayn';
  activeGame?: string;
  bio: string;
  unreadCount: number;
}

export default function ChatModule({ userProfile, onShowAlert, setCurrentTab }: ChatModuleProps) {
  // 1. Mock Initial Friends List
  const [friends, setFriends] = useState<Friend[]>([
    {
      id: 'f-1',
      username: 'Spitfire',
      clanTag: 'AZE',
      avatarUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150',
      status: 'Online',
      bio: 'Professional CS2 Entry Fragger. Baku Masters 2025 finalist.',
      unreadCount: 1
    },
    {
      id: 'f-2',
      username: 'X-Treme',
      clanTag: 'FIRE',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      status: 'Oynayır',
      activeGame: 'Valorant',
      bio: 'Valorant Duelist. Always ready to click heads.',
      unreadCount: 0
    },
    {
      id: 'f-3',
      username: 'Viper_AZ',
      clanTag: 'WIN',
      avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
      status: 'Online',
      bio: 'LoL midlaner, tactical analyzer, Ganja Cup champion.',
      unreadCount: 0
    },
    {
      id: 'f-4',
      username: 'ShadowLord',
      clanTag: 'DOTA',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      status: 'Oflayn',
      bio: 'Dota 2 Support. Love deep macro strategies.',
      unreadCount: 0
    }
  ]);

  // Suggested players to add
  const [suggestedPlayers, setSuggestedPlayers] = useState<Omit<Friend, 'unreadCount' | 'status' | 'bio'>[]>([
    { id: 's-1', username: 'Karabakh_Rider', clanTag: 'QBR', avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150' },
    { id: 's-2', username: 'Overlord', clanTag: 'AZE', avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150' },
    { id: 's-3', username: 'Baku_Ghost', clanTag: 'GHS', avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150' }
  ]);

  // 2. Chat Histories Map
  const [chatHistories, setChatHistories] = useState<Record<string, Message[]>>({
    'global': [
      { id: 'g-1', sender: 'Spitfire', senderName: 'Spitfire', senderAvatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150', text: 'Salam hamıya! Bu gün lobi kim yığır?', timestamp: '12:15' },
      { id: 'g-2', sender: 'X-Treme', senderName: 'X-Treme', senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', text: 'Mən 30 dəfə Valorant reytinqli girəcəm, adam lazımdır.', timestamp: '12:18' },
      { id: 'g-3', sender: 'Viper_AZ', senderName: 'Viper_AZ', senderAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150', text: 'Axşam böyük CS2 turniri qeydiyyatı bitir, gecikməyin.', timestamp: '12:20' }
    ],
    'f-1': [
      { id: 'm-1-1', sender: 'Spitfire', senderName: 'Spitfire', senderAvatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150', text: 'Salam qardaş, necəsən? Komanda axtarışın necə gedir?', timestamp: '11:00' },
      { id: 'm-1-2', sender: 'me', senderName: userProfile.username, senderAvatar: userProfile.avatarUrl, text: 'Salam! Hələ ki transfer bazarında təklifləri nəzərdən keçirirəm. Yeni filtrlərlə yaxşı klanlar tapmaq rahatlaşıb.', timestamp: '11:02' },
      { id: 'm-1-3', sender: 'Spitfire', senderName: 'Spitfire', senderAvatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150', text: 'Əla! Bizə bir güclü oyunçu lazımdır. Bir yerdə yoxlama oyunu oynayaq?', timestamp: '11:05' }
    ],
    'f-2': [
      { id: 'm-2-1', sender: 'X-Treme', senderName: 'X-Treme', senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', text: 'Dostum, yeni CS2 xəritə taktikasını yoxlayaq?', timestamp: 'Yenicə' }
    ],
    'f-3': [],
    'f-4': [
      { id: 'm-4-1', sender: 'ShadowLord', senderName: 'ShadowLord', senderAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150', text: 'Dünənki matç əla keçdi, qələbə münasibətilə təbrik edirəm!', timestamp: 'Dünən' }
    ],
    'klan': [
      { id: 'k-1', sender: 'Sistem', senderName: 'Sistem Botu', senderAvatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150', text: 'Klan daxili rabitə kanalı aktivdir.', timestamp: '10:00' }
    ]
  });

  // Selected Chat Session ('global', 'klan', or friend.id)
  const [activeSession, setActiveSession] = useState<string>('global');
  const [typedMessage, setTypedMessage] = useState<string>('');
  const [friendsSearchQuery, setFriendsSearchQuery] = useState<string>('');
  const [isInviteModalOpen, setIsInviteModalOpen] = useState<boolean>(false);
  const [inviteTargetFriend, setInviteTargetFriend] = useState<Friend | null>(null);
  const [inviteGameSelected, setInviteGameSelected] = useState<string>('CS2');

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Auto Scroll to Chat Bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistories, activeSession]);

  // Clean unread counts when switching sessions
  useEffect(() => {
    if (activeSession.startsWith('f-')) {
      setFriends(prev => prev.map(f => f.id === activeSession ? { ...f, unreadCount: 0 } : f));
    }
  }, [activeSession]);

  // Simulated Incoming Game Invite on Component Mount (after 6 seconds)
  useEffect(() => {
    const timer = setTimeout(() => {
      const inviteId = `inv-inc-${Date.now()}`;
      const incomingInvite: Message = {
        id: inviteId,
        sender: 'f-1', // Spitfire
        senderName: 'Spitfire',
        senderAvatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150',
        text: 'Mənimlə CS2 Lobbisində oynamaq üçün dəvət göndərdi!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isInvite: true,
        inviteGame: 'CS2',
        inviteStatus: 'pending'
      };

      setChatHistories(prev => ({
        ...prev,
        'f-1': [...(prev['f-1'] || []), incomingInvite]
      }));

      // Highlight friend with unread & trigger alert
      setFriends(prev => prev.map(f => f.id === 'f-1' && activeSession !== 'f-1' ? { ...f, unreadCount: f.unreadCount + 1 } : f));
      onShowAlert("Yeni Oyun Dəvəti!", "Spitfire sizi CS2 Lobbisinə dəvət etdi. Söhbətdən qəbul edə bilərsiniz.", "success");
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  // Handle Sending a Message
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      sender: 'me',
      senderName: userProfile.username,
      senderAvatar: userProfile.avatarUrl,
      text: typedMessage.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const currentSession = activeSession;
    setChatHistories(prev => ({
      ...prev,
      [currentSession]: [...(prev[currentSession] || []), newMessage]
    }));

    setTypedMessage('');

    // If it's a DM to a friend, trigger an automatic response to demonstrate how it works
    if (currentSession.startsWith('f-')) {
      const friendObj = friends.find(f => f.id === currentSession);
      if (friendObj) {
        setTimeout(() => {
          simulateFriendReply(currentSession, friendObj.username);
        }, 1500);
      }
    }
    // If global lobby, simulate an active community reply
    else if (currentSession === 'global') {
      setTimeout(() => {
        simulateGlobalReply();
      }, 2000);
    }
  };

  // Simulate Azerbaijani esport friend replies
  const simulateFriendReply = (sessionId: string, friendName: string) => {
    const replies = [
      "Əla, qardaş! Məşqə hazıram, axşam birlikdə turnir xəritələrini keçək.",
      "Razıyam! Bu gün heyəti yığıb 5v5 taktikalarımızı sınayaq.",
      "Uğurlar! Mən də tam buna hazırlaşırdım, dəvət göndər gəlirəm.",
      "Super! Bizim komandaya da qoşula bilərsən, kapitanla danışaram.",
      "Yaxşı, mən 10 dəqiqəyə kompüter arxasındayam, lobbini qur gözləyirəm."
    ];
    const randomReply = replies[Math.floor(Math.random() * replies.length)];

    const responseMsg: Message = {
      id: `reply-${Date.now()}`,
      sender: sessionId,
      senderName: friendName,
      senderAvatar: friends.find(f => f.id === sessionId)?.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      text: randomReply,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatHistories(prev => ({
      ...prev,
      [sessionId]: [...(prev[sessionId] || []), responseMsg]
    }));

    // If not currently on this friend's chat, increment unread count
    if (activeSession !== sessionId) {
      setFriends(prev => prev.map(f => f.id === sessionId ? { ...f, unreadCount: f.unreadCount + 1 } : f));
      onShowAlert(`Yeni Mesaj: ${friendName}`, randomReply, "success");
    }
  };

  // Simulate Global Lobby replies
  const simulateGlobalReply = () => {
    const names = ['Baku_Ghost', 'Overlord', 'Karabakh_Rider'];
    const randomName = names[Math.floor(Math.random() * names.length)];
    const communityReplies = [
      "Bizdə 4 nəfər var, son 1 adam axtarırıq!",
      "Kim klan axtarırsa, transfer bazarındakı yeni ətraflı filtrləri yoxlasın.",
      "Dünənki turnir əla keçdi, Gəncə komandası kuboku götürdü.",
      "Bu gün kiber bazarda yeni endirimlər var, xalları xərcləmək vaxtıdır!"
    ];
    const randomReply = communityReplies[Math.floor(Math.random() * communityReplies.length)];

    const responseMsg: Message = {
      id: `global-reply-${Date.now()}`,
      sender: randomName,
      senderName: randomName,
      senderAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150',
      text: randomReply,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatHistories(prev => ({
      ...prev,
      'global': [...(prev['global'] || []), responseMsg]
    }));
  };

  // Send Game Invite
  const handleSendInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteTargetFriend) return;

    const inviteMsg: Message = {
      id: `invite-${Date.now()}`,
      sender: 'me',
      senderName: userProfile.username,
      senderAvatar: userProfile.avatarUrl,
      text: `Sizi ${inviteGameSelected} Lobbisinə qoşulmağa dəvət etdi!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isInvite: true,
      inviteGame: inviteGameSelected,
      inviteStatus: 'pending'
    };

    const targetSession = inviteTargetFriend.id;
    setChatHistories(prev => ({
      ...prev,
      [targetSession]: [...(prev[targetSession] || []), inviteMsg]
    }));

    onShowAlert(
      "Dəvət Göndərildi", 
      `"${inviteTargetFriend.username}" oyunçusuna rəsmi ${inviteGameSelected} dəvəti göndərildi.`, 
      "success"
    );

    setIsInviteModalOpen(false);
    setInviteTargetFriend(null);

    // Friend auto-accepts invitation after 3 seconds for demonstration
    setTimeout(() => {
      setChatHistories(prev => {
        const history = prev[targetSession] || [];
        const updatedHistory = history.map(msg => {
          if (msg.isInvite && msg.sender === 'me' && msg.inviteStatus === 'pending') {
            return { ...msg, inviteStatus: 'accepted' as const };
          }
          return msg;
        });
        return { ...prev, [targetSession]: updatedHistory };
      });

      // System notification
      onShowAlert(
        "Dəvət Qəbul Olundu!", 
        `"${inviteTargetFriend.username}" sizin ${inviteGameSelected} dəvətinizi qəbul etdi. Komanda yığılır!`, 
        "success"
      );
    }, 4000);
  };

  // Accept incoming invitation
  const handleAcceptInvite = (friendId: string, inviteMsgId: string) => {
    setChatHistories(prev => {
      const history = prev[friendId] || [];
      const updatedHistory = history.map(msg => {
        if (msg.id === inviteMsgId) {
          return { ...msg, inviteStatus: 'accepted' as const };
        }
        return msg;
      });
      return { ...prev, [friendId]: updatedHistory };
    });

    onShowAlert(
      "Oyun Lobbisi Qurulur", 
      "Dəvət qəbul edildi! Turnir otağına və səsləndirmə lobbisinə qoşulursunuz... 🚀", 
      "success"
    );
  };

  // Decline incoming invitation
  const handleDeclineInvite = (friendId: string, inviteMsgId: string) => {
    setChatHistories(prev => {
      const history = prev[friendId] || [];
      const updatedHistory = history.map(msg => {
        if (msg.id === inviteMsgId) {
          return { ...msg, inviteStatus: 'declined' as const };
        }
        return msg;
      });
      return { ...prev, [friendId]: updatedHistory };
    });

    onShowAlert(
      "Dəvət Rədd Edildi", 
      "Siz kiberidman dəvətindən imtina etdiniz.", 
      "warning"
    );
  };

  // Add friend from Suggested List
  const handleAddFriend = (player: Omit<Friend, 'unreadCount' | 'status' | 'bio'>) => {
    const newFriend: Friend = {
      ...player,
      status: 'Online',
      bio: `Azərbaycan kiberidman turniri iştirakçısı. [${player.clanTag}] üzvü.`,
      unreadCount: 0
    };

    setFriends(prev => [...prev, newFriend]);
    setSuggestedPlayers(prev => prev.filter(p => p.id !== player.id));
    setChatHistories(prev => ({
      ...prev,
      [player.id]: [
        {
          id: `sys-${Date.now()}`,
          sender: 'Sistem',
          senderName: 'Sistem',
          senderAvatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150',
          text: `Siz artıq "${player.username}" ilə dostsunuz. Bir-birinizə daxili mesajlar və oyun dəvətləri göndərə bilərsiniz!`,
          timestamp: 'Yenicə'
        }
      ]
    }));

    onShowAlert(
      "Dost Əlavə Olundu", 
      `"${player.username}" dostlar siyahınıza rəsmi olaraq daxil edildi.`, 
      "success"
    );
  };

  // Filter friends list
  const filteredFriends = friends.filter(f => 
    f.username.toLowerCase().includes(friendsSearchQuery.toLowerCase()) ||
    f.clanTag.toLowerCase().includes(friendsSearchQuery.toLowerCase())
  );

  const getActiveChatName = () => {
    if (activeSession === 'global') return 'Ümumi Lobi Söhbəti';
    if (activeSession === 'klan') return `Komanda Söhbəti [${userProfile.clanTag || 'KLAN'}]`;
    const friend = friends.find(f => f.id === activeSession);
    return friend ? `${friend.username} [${friend.clanTag}]` : 'Söhbət';
  };

  const getActiveChatAvatar = () => {
    if (activeSession === 'global') return 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150';
    if (activeSession === 'klan') return 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=150';
    const friend = friends.find(f => f.id === activeSession);
    return friend ? friend.avatarUrl : '';
  };

  const isUserInTeam = userProfile.teamName && userProfile.teamName !== "Klan Tapılmayıb";

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-black text-white font-display uppercase tracking-tight flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-violet-500 animate-pulse" /> Söhbət və Dostlar Sistemi
          </h3>
          <p className="text-xs text-slate-400">
            Digər kiberidmançılar ilə əlaqə saxlayın, klan üzvləri ilə yazışın və canlı lobi dəvətləri idarə edin.
          </p>
        </div>

        {/* Info panel */}
        <div className="bg-[#12141c] border border-slate-800/80 rounded-2xl px-4 py-2.5 flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
          <div className="text-xs font-mono">
            <span className="text-slate-400">Profiliniz: </span>
            <span className="text-violet-400 font-bold">{userProfile.username}</span>
            <span className="text-slate-600"> [{userProfile.clanTag}]</span>
          </div>
        </div>
      </div>

      {/* Main chat layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#12141c] border border-slate-800 rounded-3xl overflow-hidden min-h-[600px] shadow-2xl relative">
        
        {/* Left column - List of sessions & Friends */}
        <div className="lg:col-span-4 border-r border-slate-800/80 flex flex-col bg-[#0d0e15]/60">
          
          {/* Quick search bar */}
          <div className="p-4 border-b border-slate-800/60">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                <Search className="w-3.5 h-3.5" />
              </span>
              <input
                type="text"
                placeholder="Dost və ya klan axtar..."
                value={friendsSearchQuery}
                onChange={(e) => setFriendsSearchQuery(e.target.value)}
                className="w-full bg-[#090a0f] text-white pl-9 pr-3 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-violet-500 text-xs font-mono"
              />
            </div>
          </div>

          {/* Special Channels (Global Lobby & Klan Chat) */}
          <div className="p-2 space-y-1">
            <span className="px-3 text-[9px] text-slate-500 font-mono tracking-widest uppercase block mb-1">KANALLAR</span>
            
            {/* Global Lobby */}
            <button
              onClick={() => setActiveSession('global')}
              className={`w-full text-left p-3 rounded-2xl flex items-center justify-between transition cursor-pointer ${
                activeSession === 'global' 
                  ? 'bg-violet-600/10 border border-violet-500/20 text-white font-bold' 
                  : 'hover:bg-white/[0.02] text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 font-bold text-xs">
                  🌐
                </div>
                <div>
                  <h4 className="text-xs font-display">Ümumi Lobi Söhbəti</h4>
                  <p className="text-[10px] text-slate-500 font-mono truncate max-w-[150px]">Bütün aktiv kiberidmançılar</p>
                </div>
              </div>
              <span className="text-[9px] bg-[#090a0f] border border-slate-800 text-slate-400 font-mono px-1.5 py-0.5 rounded">
                Açık
              </span>
            </button>

            {/* Team/Klan Chat */}
            <button
              onClick={() => setActiveSession('klan')}
              className={`w-full text-left p-3 rounded-2xl flex items-center justify-between transition cursor-pointer ${
                activeSession === 'klan' 
                  ? 'bg-violet-600/10 border border-violet-500/20 text-white font-bold' 
                  : 'hover:bg-white/[0.02] text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold text-xs">
                  🛡️
                </div>
                <div>
                  <h4 className="text-xs font-display">Klan Söhbəti</h4>
                  <p className="text-[10px] text-slate-500 font-mono truncate max-w-[150px]">
                    {isUserInTeam ? `${userProfile.teamName}` : 'Klanınız tapılmadı'}
                  </p>
                </div>
              </div>
              {isUserInTeam ? (
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse mr-2" />
              ) : (
                <span className="text-[9px] text-slate-500 font-mono italic">Bağlı</span>
              )}
            </button>
          </div>

          {/* Friends List section */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
            <span className="px-3 text-[9px] text-slate-500 font-mono tracking-widest uppercase block mt-3 mb-1">
              DOSTLAR ({friends.length})
            </span>

            {filteredFriends.length === 0 ? (
              <div className="p-6 text-center text-slate-600 text-xs font-mono">
                Dost tapılmadı
              </div>
            ) : (
              filteredFriends.map(friend => {
                const isActive = activeSession === friend.id;
                return (
                  <button
                    key={friend.id}
                    onClick={() => setActiveSession(friend.id)}
                    className={`w-full text-left p-3 rounded-2xl flex items-center justify-between transition cursor-pointer ${
                      isActive 
                        ? 'bg-violet-600/10 border border-violet-500/20 text-white font-bold' 
                        : 'hover:bg-white/[0.02] text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Avatar with Status Indicator */}
                      <div className="relative shrink-0">
                        <img 
                          src={friend.avatarUrl} 
                          alt={friend.username} 
                          className="w-9 h-9 rounded-xl border border-slate-800 object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <span className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-[#12141c] ${
                          friend.status === 'Online' ? 'bg-emerald-500' :
                          friend.status === 'Oynayır' ? 'bg-violet-500 animate-pulse' : 'bg-slate-600'
                        }`} />
                      </div>

                      {/* Info */}
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-xs font-display truncate">{friend.username}</h4>
                          <span className="text-[9px] text-slate-500 font-mono">[{friend.clanTag}]</span>
                        </div>
                        <p className="text-[10px] text-slate-500 font-mono truncate">
                          {friend.status === 'Oynayır' ? `Oynayır: ${friend.activeGame}` : friend.status}
                        </p>
                      </div>
                    </div>

                    {/* Unread Message Counts */}
                    {friend.unreadCount > 0 && (
                      <span className="px-2 py-0.5 bg-violet-600 text-white text-[10px] font-mono font-black rounded-full animate-bounce">
                        {friend.unreadCount}
                      </span>
                    )}
                  </button>
                );
              })
            )}

            {/* Suggested Friends to Add section */}
            <div className="pt-4 border-t border-slate-800/40 mt-4 space-y-2">
              <span className="px-3 text-[9px] text-slate-500 font-mono tracking-widest uppercase block mb-1">
                ÖNERİLƏN OYUNÇULAR
              </span>

              {suggestedPlayers.map(player => (
                <div 
                  key={player.id} 
                  className="p-2.5 bg-[#090a0f]/40 border border-slate-800/40 rounded-2xl flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <img 
                      src={player.avatarUrl} 
                      alt={player.username} 
                      className="w-7 h-7 rounded-lg object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="text-xs font-bold text-slate-300 truncate font-display">{player.username}</span>
                        <span className="text-[8px] text-slate-500 font-mono">[{player.clanTag}]</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddFriend(player)}
                    className="p-1.5 bg-[#12141c] hover:bg-violet-600 text-slate-400 hover:text-white rounded-lg border border-slate-800 transition cursor-pointer"
                    title="Dostluq Göndər"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

          </div>

        </div>

        {/* Right column - Main Conversation Frame */}
        <div className="lg:col-span-8 flex flex-col justify-between bg-[#0a0b10]/40">
          
          {/* Active Chat Header */}
          <div className="p-4 border-b border-slate-800/60 flex items-center justify-between bg-[#12141c]/50">
            <div className="flex items-center gap-3">
              <img 
                src={getActiveChatAvatar()} 
                alt={getActiveChatName()} 
                className="w-10 h-10 rounded-xl object-cover border border-slate-800"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="text-sm font-black text-white font-display uppercase tracking-wider">{getActiveChatName()}</h4>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[10px] text-slate-400 font-mono">
                    {activeSession === 'global' ? 'Ümumi söhbət lobi serveri qoşulub' : 
                     activeSession === 'klan' ? 'Təhlükəsiz komanda daxili kanal' : 'Canlı əlaqə'}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions (e.g. Send Game Invite) */}
            {activeSession.startsWith('f-') && (
              <button
                type="button"
                onClick={() => {
                  const target = friends.find(f => f.id === activeSession);
                  if (target) {
                    setInviteTargetFriend(target);
                    setIsInviteModalOpen(true);
                  }
                }}
                className="px-3.5 py-1.5 bg-violet-600 hover:bg-violet-500 text-white font-mono font-bold text-[10px] uppercase tracking-wider rounded-xl transition cursor-pointer flex items-center gap-1.5 shadow-lg shadow-violet-600/15 border border-violet-400/20"
              >
                <Gamepad2 className="w-3.5 h-3.5" /> OYUN DƏVƏTİ
              </button>
            )}
          </div>

          {/* Custom fallback if Klan Chat and user is not in a klan */}
          {activeSession === 'klan' && !isUserInTeam ? (
            <div className="flex-1 p-8 flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-4">
              <div className="p-4 bg-cyan-500/10 border border-cyan-500/25 rounded-3xl text-cyan-400">
                <Users className="w-10 h-10" />
              </div>
              <h4 className="text-base font-black text-white font-display uppercase">Klan tapılmadı</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Siz hal-hazırda heç bir rəsmi klanın üzvü deyilsiniz. Klan Söhbətindən istifadə etmək üçün əvvəlcə öz klanınızı yaratmalı və ya mövcud klana daxil olmalısınız.
              </p>
              {setCurrentTab && (
                <button
                  type="button"
                  onClick={() => setCurrentTab('squad-manage')}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-cyan-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:shadow-lg hover:shadow-cyan-500/20 transition cursor-pointer font-mono"
                >
                  Klan Yaradın ➜
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Message History Scroller */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 custom-scrollbar">
                
                {/* Notice header */}
                <div className="flex justify-center my-2">
                  <span className="text-[9px] bg-slate-900 border border-slate-800 text-slate-500 font-mono px-2.5 py-1 rounded-full uppercase">
                    Şifrələnmiş Kiberidman Əlaqəsi // Canlı
                  </span>
                </div>

                {/* Messages array render */}
                {((chatHistories[activeSession]) || []).map((msg) => {
                  const isMe = msg.sender === 'me';
                  
                  return (
                    <div 
                      key={msg.id} 
                      className={`flex gap-3 max-w-[85%] ${isMe ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
                    >
                      {/* Avatar */}
                      <img 
                        src={msg.senderAvatar} 
                        alt={msg.senderName} 
                        className="w-8 h-8 rounded-lg object-cover shrink-0 mt-1 border border-slate-800"
                        referrerPolicy="no-referrer"
                      />

                      {/* Content block */}
                      <div className="space-y-1">
                        {/* Name and time */}
                        <div className={`flex items-center gap-1.5 text-[10px] font-mono ${isMe ? 'justify-end' : ''}`}>
                          <span className="text-slate-300 font-bold">{msg.senderName}</span>
                          <span className="text-slate-600">{msg.timestamp}</span>
                        </div>

                        {/* Text bubble or Game Invite specialized widget */}
                        {msg.isInvite ? (
                          <div className={`p-4 rounded-2xl border ${
                            isMe 
                              ? 'bg-slate-900/90 border-violet-500/30' 
                              : 'bg-violet-950/20 border-violet-500/30'
                          }`}>
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-violet-600/10 border border-violet-500/30 rounded-xl text-violet-400 shrink-0">
                                <Gamepad2 className="w-5 h-5" />
                              </div>
                              <div className="text-left">
                                <span className="text-[9px] text-slate-400 font-mono block uppercase">MÖVQEYƏ DƏVƏT</span>
                                <h5 className="text-xs font-bold text-white font-display">{msg.inviteGame} Oyun Lobbisi</h5>
                                <p className="text-[10px] text-slate-400 mt-0.5">{msg.text}</p>
                              </div>
                            </div>

                            {/* Action buttons inside the invite card */}
                            <div className="mt-3.5 pt-3.5 border-t border-slate-800 flex items-center justify-between gap-4 text-xs font-mono">
                              <span className="text-[10px] text-slate-500 uppercase">
                                STATUS: {' '}
                                <span className={`font-bold ${
                                  msg.inviteStatus === 'accepted' ? 'text-emerald-400' :
                                  msg.inviteStatus === 'declined' ? 'text-rose-400' : 'text-amber-400 animate-pulse'
                                }`}>
                                  {msg.inviteStatus === 'accepted' ? 'Qəbul Edildi ✔' :
                                   msg.inviteStatus === 'declined' ? 'Rədd Edildi ✖' : 'Gözlənilir...'}
                                </span>
                              </span>

                              {!isMe && msg.inviteStatus === 'pending' && (
                                <div className="flex gap-2 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => handleDeclineInvite(activeSession, msg.id)}
                                    className="px-2.5 py-1 bg-red-950/40 hover:bg-red-900/30 text-red-400 border border-red-900/30 rounded-lg text-[10px] transition cursor-pointer"
                                  >
                                    Rədd et
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleAcceptInvite(activeSession, msg.id)}
                                    className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-[10px] font-bold transition cursor-pointer"
                                  >
                                    Qəbul et
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        ) : (
                          /* Standard Message bubble */
                          <div className={`p-3 rounded-2xl text-xs font-sans leading-relaxed text-left border ${
                            isMe 
                              ? 'bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-600/10' 
                              : 'bg-slate-900 border-slate-800 text-slate-200'
                          }`}>
                            {msg.text}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Empty placeholder within chat */}
                {(!chatHistories[activeSession] || chatHistories[activeSession].length === 0) && (
                  <div className="h-full flex flex-col items-center justify-center p-12 text-center text-slate-600 text-xs font-mono">
                    <MessageSquare className="w-8 h-8 mb-2 text-slate-700" />
                    Söhbət tarixçəsi yoxdur.
                    <span className="text-[10px] text-slate-500 mt-1 block">Yazmağa başlayaraq söhbət açın!</span>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Chat Input form */}
              <form 
                onSubmit={handleSendMessage}
                className="p-4 border-t border-slate-800 bg-[#12141c]/40 flex gap-2.5 items-center"
              >
                <input
                  type="text"
                  placeholder="Mesaj yazın..."
                  value={typedMessage}
                  onChange={(e) => setTypedMessage(e.target.value)}
                  className="flex-1 bg-[#090a0f] text-white rounded-xl border border-slate-800 focus:outline-none focus:border-violet-500 px-4 py-2.5 text-xs font-sans"
                />
                <button
                  type="submit"
                  className="p-2.5 bg-violet-600 hover:bg-violet-500 text-white rounded-xl border border-violet-400/20 shadow-lg shadow-violet-600/15 transition cursor-pointer flex items-center justify-center"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          )}

        </div>

      </div>

      {/* GAME INVITE POPUP MODAL */}
      <AnimatePresence>
        {isInviteModalOpen && inviteTargetFriend && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-[#12141c] border border-slate-800 rounded-3xl p-6 w-full max-w-sm relative overflow-hidden shadow-2xl"
            >
              {/* Header */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-600 to-fuchsia-600" />

              <h3 className="text-base font-black text-white font-display mb-1 flex items-center gap-2">
                <Gamepad2 className="w-5 h-5 text-violet-400" /> Kiberidman Lobbi Dəvəti
              </h3>
              <p className="text-xs text-slate-400 mb-4">
                Siz "{inviteTargetFriend.username}" oyunçusuna canlı qoşulma dəvəti göndərirsiniz.
              </p>

              <form onSubmit={handleSendInviteSubmit} className="space-y-4">
                <div>
                  <label className="block text-[9px] text-slate-400 uppercase tracking-wider mb-1.5 font-mono">DƏVƏT OLUNACAQ OYUN</label>
                  <select
                    value={inviteGameSelected}
                    onChange={(e) => setInviteGameSelected(e.target.value)}
                    className="w-full bg-[#090a0f] text-white border border-slate-800 rounded-xl p-2.5 focus:outline-none focus:border-violet-500 text-xs font-mono cursor-pointer"
                  >
                    <option value="CS2">CS2 (Counter-Strike 2)</option>
                    <option value="Valorant">Valorant</option>
                    <option value="Dota 2">Dota 2</option>
                    <option value="LoL">League of Legends</option>
                  </select>
                </div>

                <div className="p-3 bg-[#090a0f] border border-slate-800 rounded-2xl flex items-center gap-3">
                  <Zap className="w-5 h-5 text-amber-400 shrink-0 animate-bounce" />
                  <p className="text-[10px] text-slate-400 leading-normal">
                    Qəbul etdikdən sonra oyunçu avtomatik olaraq sizin Discord səsləndirmə otağına və oyun içi xüsusi lobi mərkəzinə keçid edəcəkdir.
                  </p>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsInviteModalOpen(false);
                      setInviteTargetFriend(null);
                    }}
                    className="flex-1 py-2 bg-[#090a0f] hover:bg-[#12141c] text-slate-400 border border-slate-800 text-xs uppercase tracking-wider rounded-xl transition cursor-pointer font-bold font-display"
                  >
                    Ləğv Et
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:shadow-lg hover:shadow-violet-500/25 transition cursor-pointer font-display"
                  >
                    Dəvət Göndər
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
