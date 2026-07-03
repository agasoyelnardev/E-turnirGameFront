import React, { useState } from 'react';
import { Newspaper, Sparkles, MessageSquare, Vote, Share2, Calendar, ThumbsUp, Eye, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: 'Turnir' | 'Transfer' | 'Yenilik' | 'Müsahibə';
  imageUrl: string;
  views: number;
  likes: number;
  author: string;
}

interface PollOption {
  id: string;
  label: string;
  votes: number;
  color: string;
}

interface NewsFeedProps {
  onShowAlert: (title: string, body: string, type?: 'success' | 'warning' | 'error') => void;
}

export default function NewsFeed({ onShowAlert }: NewsFeedProps) {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [articleLikes, setArticleLikes] = useState<Record<string, number>>({
    'news-1': 142,
    'news-2': 88,
    'news-3': 210,
    'news-4': 56
  });
  const [likedIds, setLikedIds] = useState<string[]>([]);
  
  // Interactive Poll state
  const [userVotedOptionId, setUserVotedOptionId] = useState<string | null>(null);
  const [pollOptions, setPollOptions] = useState<PollOption[]>([
    { id: 'opt-1', label: 'Qarabağ Sparks ⚡', votes: 412, color: 'bg-violet-500' },
    { id: 'opt-2', label: 'Baku Firebirds 🔥', votes: 345, color: 'bg-rose-500' },
    { id: 'opt-3', label: 'Sumqayıt Synth 🎹', votes: 198, color: 'bg-cyan-500' },
    { id: 'opt-4', label: 'Gəncə Gladiators 🛡️', votes: 142, color: 'bg-amber-500' }
  ]);

  const newsArticles: NewsArticle[] = [
    {
      id: 'news-1',
      title: 'AEL 2026 Yarımfinal Mərhələsi: "Qarabağ Sparks" Səhnədə!',
      excerpt: 'Böyük maraqla gözlənilən Valorant yarımfinal mərhələsinin açılış matçı bu axşam keçiriləcək. İki nəhəng klan qarşı-qarşıya gəlir.',
      content: `Azərbaycan Elektron İdman Liqası (AEL) 2026 turnirinin yarımfinal mərhələsi rəsmən başlayır!

Liqanın qrup mərhələsini məğlubiyyətsiz tamamlayan "Qarabağ Sparks" klanı rəqibi "Baku Firebirds" ilə böyük final uğrunda mübarizə aparacaq. Ekspertlərin fikrincə, matçın taleyi map seçimləri (Veto) zamanı bəlli olacaq.

Təşkilat komitəsinin bildirdiyinə görə, matçlar rəsmi E-Turnir platformasından və Twitch kanallarından canlı olaraq 4K keyfiyyətində yayımlanacaq. İzləyicilər canlı yayım zamanı ETP (Esports Points) qazanmaq şansı əldə edəcəklər. Bütün oyunçularımıza uğurlar arzulayırıq!`,
      date: '2026-07-02',
      category: 'Turnir',
      imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600',
      views: 1245,
      likes: 142,
      author: 'Elnar Ağasoy (Baş Administrator)'
    },
    {
      id: 'news-2',
      title: '"Sumqayıt Synth" Komandasında Gözlənilməz Transfer',
      excerpt: 'Məşhur CS2 oyunçusu "ApexAzerbaijan" rəsmən Sumqayıt Synth heyətinə qoşuldu. Müqavilənin müddəti və detalları açıqlanıb.',
      content: `Kiberidman transfer bazarında böyük səs-küy yaradacaq razılaşma əldə olunub!

"Sumqayıt Synth" klanı öz rəsmi sosial media hesablarında keçmiş "Baku Firebirds" kapitanı "ApexAzerbaijan" ləqəbli Kənan Məmmədov ilə rəsmi müqavilə imzaladıqlarını elan etdi. Kənan komandada İkinci Hücumçu (Entry Fragger) rolunu icra edəcək.

Mətbuat konfransında danışan Kənan: "Synth ailəsinə qoşulduğum üçün çox şadam. Hədəfimiz AEL kubokunu Sumqayıta gətirməkdir." - dedi. İlk rəsmi matçın gələn həftə baş tutacağı gözlənilir.`,
      date: '2026-07-01',
      category: 'Transfer',
      imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600',
      views: 934,
      likes: 88,
      author: 'AEL Transfer Mərkəzi'
    },
    {
      id: 'news-3',
      title: 'Valorant Sunset Xəritəsi və Yeni Taktiki Meta Təhlili',
      excerpt: 'Rəsmi turnirlərdə tez-tez seçilən Sunset xəritəsində qələbə qazanmaq üçün hansı xarakterlər və tüstü nöqtələri vacibdir?',
      content: `Son yeniləmələrdən sonra Sunset (Qürub) xəritəsində əhəmiyyətli dərəcədə meta dəyişikliyi müşahidə olunur.

Taktika mütəxəssislərimizin analizlərinə əsasən, xəritədə mərkəz (Mid) idarəsini ələ keçirən komandalar matçların 68%-ində qalib gəlirlər. Ascent və Bind ilə müqayisədə, Sunset-də Omen xarakterinin atdığı tək tərəfli "One-way" dumanlar hücumun qarşısını almaq üçün ən effektiv üsuldur.

Akademiyamız tərəfindən hazırlanan xüsusi Sunset taktikalarını yoxlamaq üçün tətbiqdəki "Strategiya və Taktika" bölməsinə daxil olub qum qutusunda öz klanınız üçün cızma-qara edə bilərsiniz!`,
      date: '2026-06-30',
      category: 'Yenilik',
      imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=600',
      views: 2450,
      likes: 210,
      author: 'Taktika Akademiyası'
    },
    {
      id: 'news-4',
      title: '"Gəncə Gladiators" Kapitanı ilə Eksklüziv Müsahibə',
      excerpt: 'AEL-də mövsümün ən gənc kapitanı olan "ShieldMaster" öz uğur hekayəsi və məşq rütubətləri barədə danışdı.',
      content: `Bu mövsümün ən böyük sürprizlərindən birini edən "Gəncə Gladiators" klanının kapitanı "ShieldMaster" (Fuad Əliyev) ilə söhbət etdik.

Sual: Fuad, turnirə çox ciddi hazırlaşmısınız. Məşq cədvəliniz necədir?
Fuad: "Hər gün komanda olaraq ən az 6 saat birgə məşq edirik. Hədəf alma, komanda daxili koordinasiya və xəritələrin fərqli nöqtələrindən əks-hücumlar üzərində çalışırıq."

Sual: Platformada rəqibləriniz barədə nə düşünürsünüz?
Fuad: "Bütün komandalar güclüdür, amma biz klan mühərrikimizə güvənirik. Gəncə azarkeşlərini sevindirmək üçün əlimizdən gələni edəcəyik!"`,
      date: '2026-06-28',
      category: 'Müsahibə',
      imageUrl: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&q=80&w=600',
      views: 742,
      likes: 56,
      author: 'AEL Redaksiya Heyəti'
    }
  ];

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (likedIds.includes(id)) {
      setLikedIds(prev => prev.filter(item => item !== id));
      setArticleLikes(prev => ({ ...prev, [id]: prev[id] - 1 }));
    } else {
      setLikedIds(prev => [...prev, id]);
      setArticleLikes(prev => ({ ...prev, [id]: prev[id] + 1 }));
      onShowAlert("Bəyənildi", "Məqalə bəyənildi! Rəyiniz üçün təşəkkürlər.", "success");
    }
  };

  const handleVote = (optionId: string) => {
    if (userVotedOptionId) {
      onShowAlert("Artıq Səs Vermisiniz", "Hər istifadəçi həftəlik səsvermədə yalnız bir dəfə səs verə bilər.", "warning");
      return;
    }

    setPollOptions(prev => prev.map(opt => {
      if (opt.id === optionId) {
        return { ...opt, votes: opt.votes + 1 };
      }
      return opt;
    }));

    setUserVotedOptionId(optionId);
    onShowAlert("Səsiniz Qeydə Alındı!", "Azərbaycan Elektron İdman Liqası çempionat səsverməsində iştirak etdiyiniz üçün təşəkkürlər!", "success");
  };

  const getTotalPollVotes = () => {
    return pollOptions.reduce((acc, opt) => acc + opt.votes, 0);
  };

  const filteredArticles = activeCategory === 'ALL'
    ? newsArticles
    : newsArticles.filter(art => art.category === activeCategory);

  return (
    <div className="space-y-8 font-sans pb-16">
      {/* Header Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-[#12141c] to-[#251224] border border-slate-800 p-6 md:p-8 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(236,72,153,0.1)_0%,transparent_70%)] pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 text-[10px] font-bold uppercase tracking-wider font-mono">
              <Newspaper className="w-3 h-3" /> Kiber Media Mərkəzi
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight font-display">
              Xəbərlər & Rəsmi Yeniliklər
            </h2>
            <p className="text-slate-400 text-xs md:text-sm max-w-xl">
              Liqa çərçivəsində baş verən ən son transferlər, matç xülasələri, analitik məqalələr və həftəlik rəsmi yenilikləri bir məkandan izləyin!
            </p>
          </div>
        </div>
      </div>

      {/* Main content grid split (8 cols news list, 4 cols interactive widgets) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: News list (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-1.5 border-b border-slate-800 pb-4">
            {['ALL', 'Turnir', 'Transfer', 'Yenilik', 'Müsahibə'].map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-pink-600 to-violet-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white bg-[#12141c] border border-slate-800 hover:border-slate-700'
                }`}
              >
                {category === 'ALL' ? 'Bütün Xəbərlər' : category}
              </button>
            ))}
          </div>

          {/* News articles layout list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredArticles.map((art) => {
              const isLiked = likedIds.includes(art.id);
              const likesCount = articleLikes[art.id] || art.likes;

              return (
                <div 
                  key={art.id}
                  onClick={() => setSelectedArticle(art)}
                  className="bg-[#12141c] border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                >
                  <div className="relative h-44 overflow-hidden bg-slate-950">
                    <img 
                      src={art.imageUrl} 
                      alt={art.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60 group-hover:opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#12141c] via-[#12141c]/40 to-transparent" />
                    
                    {/* Category badge */}
                    <div className="absolute top-3 left-3">
                      <span className="text-[9px] font-bold uppercase font-mono tracking-wider px-2 py-0.5 rounded bg-[#090a0f]/90 text-pink-400 border border-pink-500/20">
                        {art.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5 text-left">
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono">
                        <Calendar className="w-3 h-3" /> {art.date}
                      </div>
                      <h3 className="text-sm font-bold text-white group-hover:text-pink-400 transition-colors duration-200 line-clamp-2">
                        {art.title}
                      </h3>
                      <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                        {art.excerpt}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-[10px] font-mono text-slate-500">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {art.views}</span>
                        <button 
                          onClick={(e) => handleLike(art.id, e)}
                          className={`flex items-center gap-1 transition ${isLiked ? 'text-pink-400 font-bold' : 'hover:text-pink-400'}`}
                        >
                          <ThumbsUp className="w-3 h-3" /> {likesCount}
                        </button>
                      </div>
                      <div className="text-pink-400 font-semibold group-hover:underline flex items-center gap-1">
                        Daha çox <Sparkles className="w-2.5 h-2.5" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Widgets (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Weekly Esports Poll widget */}
          <div className="bg-[#12141c] border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center gap-2">
              <Vote className="w-5 h-5 text-pink-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-display">Həftəlik Çempion Poll-u</h3>
            </div>
            
            <div className="space-y-2">
              <p className="text-xs text-slate-400">
                Sizcə, <span className="font-semibold text-white">AEL 2026</span> mövsümünün böyük qalibi hansı klan olacaq? Rəyinizi bildirin!
              </p>
              <div className="text-[10px] text-slate-500 font-mono">
                Ümumi səs sayı: <span className="text-slate-300 font-bold">{getTotalPollVotes()} səs</span>
              </div>
            </div>

            {/* Poll options list */}
            <div className="space-y-3 pt-2">
              {pollOptions.map((opt) => {
                const totalVotes = getTotalPollVotes();
                const percentage = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                const isSelected = userVotedOptionId === opt.id;

                return (
                  <div key={opt.id} className="space-y-1">
                    <button
                      onClick={() => handleVote(opt.id)}
                      disabled={userVotedOptionId !== null}
                      className={`w-full text-left p-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all duration-300 cursor-pointer ${
                        isSelected 
                          ? 'bg-pink-500/10 border-pink-500/40 text-pink-300 font-bold' 
                          : 'bg-[#090a0f] border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {userVotedOptionId !== null && (
                        <span className="font-mono text-white font-bold">{percentage}%</span>
                      )}
                    </button>

                    {/* Animated custom bar chart */}
                    {userVotedOptionId !== null && (
                      <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden w-full border border-slate-900">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          className={`h-full rounded-full ${opt.color}`}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {userVotedOptionId && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] p-2.5 rounded-lg text-center font-mono font-medium">
                Səs verdiyiniz üçün təşəkkür edirik! 🎉
              </div>
            )}
          </div>

          {/* Social / Info box widget */}
          <div className="bg-[#12141c] border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4 text-left">
            <div className="flex items-center gap-2">
              <Share2 className="w-4.5 h-4.5 text-pink-400" />
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-display">Sosial Şəbəkələr</h4>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed">
              Azərbaycan kiberidman icmasına qoşulmaq və gündəlik turnir gedişatlarını izləmək üçün rəsmi platformalarımıza abunə olun:
            </p>

            <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[10px]">
              <a 
                href="https://twitch.tv" 
                target="_blank" 
                rel="noreferrer"
                className="p-2.5 bg-[#6441a5]/10 border border-[#6441a5]/30 hover:bg-[#6441a5]/20 hover:border-[#6441a5]/50 rounded-xl text-[#a970ff] text-center font-bold transition"
              >
                🟣 TWITCH CANLI
              </a>
              <a 
                href="https://discord.gg" 
                target="_blank" 
                rel="noreferrer"
                className="p-2.5 bg-[#7289da]/10 border border-[#7289da]/30 hover:bg-[#7289da]/20 hover:border-[#7289da]/50 rounded-xl text-[#7289da] text-center font-bold transition"
              >
                🔵 DISCORD İCMA
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Article Detail Reader Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="relative bg-[#12141c] border border-slate-800 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl text-left flex flex-col max-h-[85vh] z-10"
            >
              {/* Modal Banner */}
              <div className="relative h-56 bg-slate-950 shrink-0">
                <img 
                  src={selectedArticle.imageUrl} 
                  alt={selectedArticle.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12141c] to-transparent" />
                
                {/* Close Button */}
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-[#090a0f]/80 text-slate-400 hover:text-white border border-slate-800/80 hover:border-slate-700 transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Article Info Overlay */}
                <div className="absolute bottom-5 left-6 right-6 space-y-1.5">
                  <span className="text-[9px] font-bold uppercase font-mono tracking-wider px-2 py-0.5 rounded bg-pink-500/25 text-pink-300 border border-pink-500/30">
                    {selectedArticle.category}
                  </span>
                  <h3 className="text-md sm:text-lg font-black text-white leading-tight font-display">
                    {selectedArticle.title}
                  </h3>
                </div>
              </div>

              {/* Scrollable Article Content */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-4 flex-1 text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono border-b border-slate-800/80 pb-3">
                  <div>Yazdı: <span className="text-slate-300 font-bold">{selectedArticle.author}</span></div>
                  <div>Tarix: <span className="text-slate-400 font-bold">{selectedArticle.date}</span></div>
                </div>

                <div className="space-y-4">
                  {selectedArticle.content}
                </div>
              </div>

              {/* Modal footer with quick action feedback */}
              <div className="p-4 bg-[#090a0f]/60 border-t border-slate-800/80 shrink-0 flex items-center justify-between text-xs font-mono text-slate-500">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {selectedArticle.views} baxış</span>
                </div>
                <button
                  onClick={(e) => handleLike(selectedArticle.id, e)}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs transition cursor-pointer ${
                    likedIds.includes(selectedArticle.id) 
                      ? 'bg-pink-500/10 border-pink-500/20 text-pink-400 font-bold' 
                      : 'bg-[#12141c] border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" /> 
                  {likedIds.includes(selectedArticle.id) ? 'Bəyəndiniz' : 'Bəyən'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
