import React, { useState } from 'react';
import { ShoppingBag, Sparkles, Coins, Gift, CheckCircle2, ShieldAlert, Award, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ShopItem {
  id: string;
  name: string;
  category: 'Skin' | 'Profil' | 'Geyim' | 'Booster';
  description: string;
  price: number;
  image: string;
  rarity: 'Legendary' | 'Epic' | 'Rare' | 'Common';
  stock: number;
}

interface EsportsShopProps {
  onShowAlert: (title: string, body: string, type?: 'success' | 'warning' | 'error') => void;
}

export default function EsportsShop({ onShowAlert }: EsportsShopProps) {
  const [etpBalance, setEtpBalance] = useState<number>(4250);
  const [purchasedIds, setPurchasedIds] = useState<string[]>([]);
  const [selectedItem, setSelectedItem] = useState<ShopItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const shopItems: ShopItem[] = [
    {
      id: 'shop-1',
      name: 'Vandal "Khazar Dragon" Neon Edition',
      category: 'Skin',
      description: 'Xəzər Əjdahası naxışları və xüsusi neon effektlərlə bəzədilmiş eksklüziv Valorant Vandal skini.',
      price: 2500,
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400',
      rarity: 'Legendary',
      stock: 4
    },
    {
      id: 'shop-2',
      name: 'Rəsmi "Qarabağ Sparks" Forması',
      category: 'Geyim',
      description: 'Yüksək keyfiyyətli kiberidman forması. Sifariş verildikdən sonra kuryer vasitəsilə ünvana çatdırılır.',
      price: 1800,
      image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&q=80&w=400',
      rarity: 'Epic',
      stock: 12
    },
    {
      id: 'shop-3',
      name: '"Qızıl Medalist" Profil Nişanı',
      category: 'Profil',
      description: 'Profilinizdə, liderlər lövhəsində və matç otağında adınızın yanında parıldayan eksklüziv nişan.',
      price: 600,
      image: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&q=80&w=400',
      rarity: 'Rare',
      stock: 99
    },
    {
      id: 'shop-4',
      name: '3 Günlük +50% XP Artırıcı',
      category: 'Booster',
      description: 'Oynadığınız turnirlərdə qazandığınız təcrübə xallarını 3 gün ərzində 50% artırır.',
      price: 350,
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400',
      rarity: 'Common',
      stock: 50
    },
    {
      id: 'shop-5',
      name: 'M4A4 "Flame of Baku" CS2 Skin',
      category: 'Skin',
      description: 'Alov şölələri və Bakı küləyi motivləri ilə hazırlanmış xüsusi CS2 tüfəng skini.',
      price: 2200,
      image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=400',
      rarity: 'Legendary',
      stock: 2
    },
    {
      id: 'shop-6',
      name: '"MVP Elite" Virtual Çərçivə',
      category: 'Profil',
      description: 'Gamer kartınız üçün dinamik animasiyalı tünd bənövşəyi rəngli lüks çərçivə dizaynı.',
      price: 850,
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400',
      rarity: 'Epic',
      stock: 25
    }
  ];

  const getRarityBadgeStyle = (rarity: ShopItem['rarity']) => {
    switch (rarity) {
      case 'Legendary':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'Epic':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
      case 'Rare':
        return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  const handleBuyClick = (item: ShopItem) => {
    setSelectedItem(item);
  };

  const confirmPurchase = () => {
    if (!selectedItem) return;

    if (etpBalance < selectedItem.price) {
      onShowAlert(
        "Xal Çatışmır", 
        `Bu məhsulu almaq üçün kifayət qədər ETP xalınız yoxdur. Sizin balansınız: ${etpBalance} ETP. Lazım olan: ${selectedItem.price} ETP.`, 
        "error"
      );
      setSelectedItem(null);
      return;
    }

    setEtpBalance(prev => prev - selectedItem.price);
    setPurchasedIds(prev => [...prev, selectedItem.id]);
    onShowAlert(
      "Satın Alma Uğurlu Oldu!", 
      `"${selectedItem.name}" uğurla alındı və inventarınıza əlavə edildi! Balansınızdan ${selectedItem.price} ETP çıxıldı.`, 
      "success"
    );
    setSelectedItem(null);
  };

  const filteredItems = activeCategory === 'ALL' 
    ? shopItems 
    : shopItems.filter(item => item.category === activeCategory);

  return (
    <div className="space-y-8 font-sans pb-16">
      {/* Header Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-[#12141c] to-[#1e152a] border border-slate-800 p-6 md:p-8 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(124,58,237,0.15)_0%,transparent_70%)] pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400 text-[10px] font-bold uppercase tracking-wider font-mono">
              <Gift className="w-3 h-3" /> Kiber Bazar Portalı
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight font-display">
              ETP Mükafat Mağazası
            </h2>
            <p className="text-slate-400 text-xs md:text-sm max-w-xl">
              Turnirlərdə və liqalarda qazandığınız <span className="font-semibold text-violet-400">E-Tournament Points (ETP)</span> xallarını eksklüziv skinlərə, profil nişanlarına və real kiberidman geyimlərinə dəyişin!
            </p>
          </div>

          {/* Points Status Display Card */}
          <div className="bg-[#090a0f] border border-slate-800 rounded-2xl p-4 md:p-5 flex items-center gap-4 shrink-0 shadow-lg min-w-[200px]">
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <Coins className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="text-[10px] text-slate-500 font-mono tracking-wider uppercase">Sənin Balansın</div>
              <div className="text-2xl font-black text-white font-mono flex items-center gap-1.5 mt-0.5">
                {etpBalance.toLocaleString()}
                <span className="text-xs text-amber-400 font-bold">ETP</span>
              </div>
              <div className="text-[9px] text-emerald-400 flex items-center gap-1 mt-1 font-mono">
                <span className="inline-block w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                Xallarınız aktivdir
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filters and Quick Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        {/* Filter buttons */}
        <div className="flex flex-wrap gap-1.5">
          {['ALL', 'Skin', 'Profil', 'Geyim', 'Booster'].map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-violet-600 to-[#c084fc] text-white shadow-md'
                  : 'text-slate-400 hover:text-white bg-[#12141c] border border-slate-800 hover:border-slate-700'
              }`}
            >
              {category === 'ALL' ? 'Hamısı' : category}
            </button>
          ))}
        </div>

        {/* Info label */}
        <div className="text-[11px] text-slate-500 font-mono">
          Nümayiş edilən məhsul: <span className="text-slate-300 font-bold font-sans">{filteredItems.length} ədəd</span>
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => {
          const isPurchased = purchasedIds.includes(item.id);
          return (
            <div 
              key={item.id}
              className="bg-[#12141c] border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all duration-300 flex flex-col justify-between group shadow-xl relative"
            >
              {/* Product Image Overlay */}
              <div className="relative h-44 overflow-hidden bg-slate-950">
                <img 
                  src={item.image} 
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70 group-hover:opacity-80"
                />
                
                {/* Gradient shade */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#12141c] via-[#12141c]/40 to-transparent" />

                {/* Rarity & stock tags */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  <span className={`text-[9px] font-bold tracking-wider px-2 py-0.5 rounded border uppercase font-mono ${getRarityBadgeStyle(item.rarity)}`}>
                    {item.rarity}
                  </span>
                </div>

                <div className="absolute top-3 right-3">
                  <span className="text-[10px] bg-slate-900/90 border border-slate-800 px-2 py-0.5 rounded text-slate-400 font-mono">
                    Stokda: {isPurchased ? item.stock - 1 : item.stock} ədəd
                  </span>
                </div>
              </div>

              {/* Product info details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <div className="text-[10px] text-violet-400 font-mono uppercase tracking-wider">{item.category}</div>
                  <h3 className="text-md font-bold text-white group-hover:text-violet-300 transition-colors duration-200">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between">
                  {/* Price */}
                  <div className="flex flex-col">
                    <span className="text-[9px] text-slate-500 font-mono uppercase">Məbləğ</span>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Coins className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="text-md font-black text-white font-mono">{item.price.toLocaleString()}</span>
                      <span className="text-[10px] text-amber-400 font-bold font-mono">ETP</span>
                    </div>
                  </div>

                  {/* Actions */}
                  {isPurchased ? (
                    <div className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-xs font-semibold font-mono">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Alındı
                    </div>
                  ) : (
                    <button
                      onClick={() => handleBuyClick(item)}
                      className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-[#c084fc] hover:from-violet-500 hover:to-fuchsia-500 text-white text-xs font-bold transition duration-300 hover:shadow-lg hover:shadow-violet-500/10 active:scale-[0.98] cursor-pointer"
                    >
                      Satın al
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Confirmation Purchase Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#12141c] border border-slate-800 rounded-2xl max-w-md w-full overflow-hidden shadow-2xl text-left"
            >
              {/* Modal top bar */}
              <div className="relative h-3 w-full bg-gradient-to-r from-[#7c3aed] via-[#c084fc] to-[#f59e0b]" />

              <div className="p-6 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-violet-500/10 border border-violet-500/20 rounded-xl text-violet-400 shrink-0">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-display">Sifarişi Təsdiqləyin</h3>
                    <p className="text-xs text-slate-400 mt-1">Götürmək istədiyiniz məhsul inventarınıza və ya ünvanınıza göndəriləcək.</p>
                  </div>
                </div>

                {/* Item Summary Card */}
                <div className="bg-[#090a0f] border border-slate-800 rounded-xl p-4 flex items-center gap-3.5">
                  <img 
                    src={selectedItem.image} 
                    alt={selectedItem.name} 
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 object-cover rounded-lg border border-slate-800"
                  />
                  <div className="min-w-0">
                    <div className="text-[10px] text-violet-400 font-mono uppercase">{selectedItem.category}</div>
                    <div className="text-xs font-bold text-white truncate">{selectedItem.name}</div>
                    <div className="text-[10px] text-slate-500 font-mono mt-0.5">Balansdan çıxılacaq məbləğ:</div>
                  </div>
                  <div className="ml-auto font-mono text-sm font-black text-amber-400 whitespace-nowrap">
                    -{selectedItem.price.toLocaleString()} ETP
                  </div>
                </div>

                {/* User Balance Check Info */}
                <div className="flex justify-between items-center text-xs border-b border-slate-800 pb-3 font-mono">
                  <span className="text-slate-500">Mövcud Balansınız:</span>
                  <span className="text-white font-bold">{etpBalance.toLocaleString()} ETP</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-500">Alışdan Sonra Balans:</span>
                  <span className={`font-bold ${etpBalance - selectedItem.price < 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                    {(etpBalance - selectedItem.price).toLocaleString()} ETP
                  </span>
                </div>

                {etpBalance < selectedItem.price && (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-lg flex gap-2">
                    <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Yetersiz balans! Mükafatı almaq üçün daha çox turnir xalı (ETP) qazanmalısınız.</span>
                  </div>
                )}

                {/* Action buttons */}
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 font-semibold text-xs transition cursor-pointer"
                  >
                    Ləğv et
                  </button>
                  <button
                    onClick={confirmPurchase}
                    disabled={etpBalance < selectedItem.price}
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-[#c084fc] text-white font-bold text-xs transition uppercase tracking-wider cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    Təsdiq et
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
