import React, { useState, useRef } from 'react';
import { BookOpen, Sparkles, MapPin, Map, HelpCircle, Save, PlusCircle, Trash2, Crosshair, Users } from 'lucide-react';

interface TacticalPoint {
  id: string;
  label: string;
  coordinates: { x: number; y: number };
}

interface MapTactics {
  id: string;
  name: string;
  description: string;
  recommendedAgent: string;
  difficulty: 'Asan' | 'Orta' | 'Peşəkar';
  utilityRequired: string[];
}

interface MapDetail {
  id: string;
  name: string;
  imageUrl: string;
  points: TacticalPoint[];
  tactics: MapTactics[];
}

interface UserTacticalPin {
  id: string;
  type: 'smoke' | 'flash' | 'recon' | 'molotov';
  x: number;
  y: number;
  label: string;
}

interface SavedStrategy {
  id: string;
  mapId: string;
  title: string;
  notes: string;
  pins: UserTacticalPin[];
}

interface StrategyCenterProps {
  onShowAlert: (title: string, body: string, type?: 'success' | 'warning' | 'error') => void;
}

export default function StrategyCenter({ onShowAlert }: StrategyCenterProps) {
  const [selectedMapId, setSelectedMapId] = useState<string>('sunset');
  const [selectedPresetTactic, setSelectedPresetTactic] = useState<string>('preset-1');
  const [pinType, setPinType] = useState<'smoke' | 'flash' | 'recon' | 'molotov'>('smoke');
  const [customPins, setCustomPins] = useState<UserTacticalPin[]>([]);
  const [strategyTitle, setStrategyTitle] = useState<string>('');
  const [strategyNotes, setStrategyNotes] = useState<string>('');
  const [savedStrategies, setSavedStrategies] = useState<SavedStrategy[]>([
    {
      id: 'saved-1',
      mapId: 'sunset',
      title: 'Site A Default Smoke Setup',
      notes: 'Böyük çempionatda istifadə edəcəyimiz 2-li duman rəngləri və flash daxilolma ssenarisi.',
      pins: [
        { id: 'pin-1', type: 'smoke', x: 42, y: 35, label: 'Smoke 1' },
        { id: 'pin-2', type: 'smoke', x: 65, y: 32, label: 'Smoke 2' },
        { id: 'pin-3', type: 'flash', x: 50, y: 55, label: 'Flash 1' }
      ]
    }
  ]);

  const mapsData: MapDetail[] = [
    {
      id: 'sunset',
      name: 'Sunset (Qürub)',
      imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=600',
      points: [
        { id: 'p-1', label: 'Spawn (Başlanğıc)', coordinates: { x: 50, y: 90 } },
        { id: 'p-2', label: 'Mid (Mərkəz daxili)', coordinates: { x: 50, y: 50 } },
        { id: 'p-3', label: 'Site A (Bomba A nöqtəsi)', coordinates: { x: 25, y: 30 } },
        { id: 'p-4', label: 'Site B (Bomba B nöqtəsi)', coordinates: { x: 75, y: 30 } }
      ],
      tactics: [
        {
          id: 'preset-1',
          name: 'Site A Giriş // 3-li Smoke Dəstəyi',
          description: 'A nöqtəsini tutmaq üçün sol-keçid və sağ-küçə hissələrini dumanlayaraq, flash-bombası ilə daxil olma taktiki planı.',
          recommendedAgent: 'Omen / Brimstone',
          difficulty: 'Orta',
          utilityRequired: ['2x Smoke', '1x Flash', '1x Incendiary']
        },
        {
          id: 'preset-2',
          name: 'B Saytı Post-Plant Müdafiəsi',
          description: 'Bombanı quraşdırdıqdan sonra, əks-hücum edən rəqiblərin qarşısını almaq üçün arxa divar və künc bucaqlarını saxlamaq ssenarisi.',
          recommendedAgent: 'Cypher / Viper',
          difficulty: 'Peşəkar',
          utilityRequired: ['1x Cage', '1x Poison Cloud', '1x Molly']
        }
      ]
    },
    {
      id: 'ascent',
      name: 'Ascent (Yüksəliş)',
      imageUrl: 'https://images.unsplash.com/photo-1601987177651-8edfe6c20009?auto=format&fit=crop&q=80&w=600',
      points: [
        { id: 'p-5', label: 'Spawn (Başlanğıc)', coordinates: { x: 50, y: 88 } },
        { id: 'p-6', label: 'Mid Courtyard', coordinates: { x: 50, y: 48 } },
        { id: 'p-7', label: 'Site A (Main)', coordinates: { x: 20, y: 35 } },
        { id: 'p-8', label: 'Site B (Boathouse)', coordinates: { x: 80, y: 35 } }
      ],
      tactics: [
        {
          id: 'preset-3',
          name: 'Mid Control Default Hücumu',
          description: 'Mərkəz bucağını idarə altına almaq üçün 2-li tüstü atılır və mərkəz qapısı qırılaraq cinahlara təzyiq qurulur.',
          recommendedAgent: 'Jett / Astra',
          difficulty: 'Peşəkar',
          utilityRequired: ['2x Nebula Smoke', '1x Sova Recon Bolt']
        }
      ]
    },
    {
      id: 'bind',
      name: 'Bind (Düvün)',
      imageUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=600',
      points: [
        { id: 'p-9', label: 'Spawn (Başlanğıc)', coordinates: { x: 50, y: 85 } },
        { id: 'p-10', label: 'Teleporter A-B', coordinates: { x: 30, y: 55 } },
        { id: 'p-11', label: 'Site A Hookah', coordinates: { x: 25, y: 25 } },
        { id: 'p-12', label: 'Site B Long', coordinates: { x: 75, y: 25 } }
      ],
      tactics: [
        {
          id: 'preset-4',
          name: 'Teleport Aldatma Manevri',
          description: 'Bütün komanda A nöqtəsində ses çıxardır və teleport vasitəsilə sürətli şəkildə B saytına keçid edərək rəqibi çaşdırır.',
          recommendedAgent: 'Fade / Yoru',
          difficulty: 'Asan',
          utilityRequired: ['1x Fake Teleport', '2x Flash']
        }
      ]
    }
  ];

  const currentMap = mapsData.find(m => m.id === selectedMapId) || mapsData[0];
  const activeTacticDetail = currentMap.tactics.find(t => t.id === selectedPresetTactic) || currentMap.tactics[0];

  // Handle placing pins on the whiteboard by clicking on the map canvas
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);

    const pinLabel = pinType === 'smoke' ? 'Duman' : pinType === 'flash' ? 'Flaş' : pinType === 'recon' ? 'Skan' : 'Alov';
    const newPin: UserTacticalPin = {
      id: `pin-${Date.now()}`,
      type: pinType,
      x,
      y,
      label: `${pinLabel} ${customPins.length + 1}`
    };

    setCustomPins(prev => [...prev, newPin]);
    onShowAlert(
      "İndikator Yerləşdirildi", 
      `Xəritədə [X: ${x}%, Y: ${y}%] koordinatına yeni "${pinLabel}" nişanı əlavə olundu.`, 
      "success"
    );
  };

  const clearSandbox = () => {
    setCustomPins([]);
    onShowAlert("Təmizləndi", "Bütün şəxsi taktik pinləri xəritədən silindi.", "warning");
  };

  const handleSaveStrategy = () => {
    if (!strategyTitle.trim()) {
      onShowAlert("Başlıq Buraxılıb", "Zəhmət olmasa yaratdığınız strategiya üçün qısa bir başlıq qeyd edin.", "error");
      return;
    }

    const newStrategy: SavedStrategy = {
      id: `saved-${Date.now()}`,
      mapId: selectedMapId,
      title: strategyTitle,
      notes: strategyNotes || 'Qeyd yazılmayıb.',
      pins: [...customPins]
    };

    setSavedStrategies(prev => [newStrategy, ...prev]);
    onShowAlert(
      "Strategiya Yadda Saxlanıldı!", 
      `"${strategyTitle}" taktiki planı uğurla klan daxili yaddaşa yazıldı.`, 
      "success"
    );
    
    // Reset inputs
    setStrategyTitle('');
    setStrategyNotes('');
    setCustomPins([]);
  };

  const handleDeleteStrategy = (id: string) => {
    setSavedStrategies(prev => prev.filter(s => s.id !== id));
    onShowAlert("Silindi", "Seçilmiş strategiya qeydlərdən silindi.", "warning");
  };

  const handleLoadStrategy = (strat: SavedStrategy) => {
    setSelectedMapId(strat.mapId);
    setCustomPins(strat.pins);
    setStrategyTitle(strat.title);
    setStrategyNotes(strat.notes);
    onShowAlert("Yükləndi", `"${strat.title}" taktiki ssenarisi sandbox xəritəsinə köçürüldü.`, "success");
  };

  return (
    <div className="space-y-8 font-sans pb-16">
      {/* Header Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-[#12141c] to-[#121a24] border border-slate-800 p-6 md:p-8 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(56,189,248,0.1)_0%,transparent_70%)] pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-bold uppercase tracking-wider font-mono">
              <BookOpen className="w-3 h-3" /> Taktiki Akademiya
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight font-display">
              Strategiya və Taktika Mərkəzi
            </h2>
            <p className="text-slate-400 text-xs md:text-sm max-w-xl">
              Turnirlərdə qalib gəlməyin sirri güclü hədəf deyil, düzgün qurulmuş taktikadır. Xəritələr üzərində mövqeləri təhlil edin, klan üçün ssenarilər hazırlayın və idarə edin.
            </p>
          </div>
        </div>
      </div>

      {/* Main Sandbox Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Interactive Map Sandbox (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-[#12141c] border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Map className="w-5 h-5 text-cyan-400" />
                <h3 className="text-md font-bold text-white font-display">Taktiki Təbaşir Sandbox-ı</h3>
              </div>

              {/* Map Selector */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-slate-500 font-mono">Xəritə:</span>
                <select
                  value={selectedMapId}
                  onChange={(e) => {
                    setSelectedMapId(e.target.value);
                    setCustomPins([]);
                    // Auto select first preset of the new map
                    const targetMap = mapsData.find(m => m.id === e.target.value);
                    if (targetMap && targetMap.tactics.length > 0) {
                      setSelectedPresetTactic(targetMap.tactics[0].id);
                    }
                  }}
                  className="bg-[#090a0f] text-slate-300 text-xs font-semibold py-1 px-2.5 rounded-lg border border-slate-800 focus:outline-none focus:border-cyan-500 cursor-pointer"
                >
                  {mapsData.map(m => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Instruction bar */}
            <p className="text-xs text-slate-400">
              💡 <span className="font-semibold text-cyan-400">Sandbox Rejimi:</span> Aşağıdan indikator növünü seçin və xəritə üzərində istənilən yerə klikləyərək tüstü (smoke) və ya flaş nişanları yerləşdirin.
            </p>

            {/* Interactive Image Whiteboard */}
            <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950 aspect-video max-h-[380px] mx-auto select-none cursor-crosshair group shadow-inner">
              <div 
                className="absolute inset-0 w-full h-full"
                onClick={handleMapClick}
              >
                <img 
                  src={currentMap.imageUrl} 
                  alt={currentMap.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-30"
                />
              </div>

              {/* Gridlines to look futuristic */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:25px_25px] pointer-events-none" />

              {/* Map Preset Point Labels */}
              {currentMap.points.map(pt => (
                <div 
                  key={pt.id}
                  className="absolute p-1 bg-black/80 border border-slate-800 rounded-md text-[9px] font-mono font-bold text-slate-400 pointer-events-none"
                  style={{ top: `${pt.coordinates.y}%`, left: `${pt.coordinates.x}%`, transform: 'translate(-50%, -50%)' }}
                >
                  📍 {pt.label}
                </div>
              ))}

              {/* Dynamic User Pin Placements */}
              {customPins.map(pin => (
                <div 
                  key={pin.id}
                  className="absolute flex flex-col items-center group pointer-events-auto"
                  style={{ top: `${pin.y}%`, left: `${pin.x}%`, transform: 'translate(-50%, -50%)' }}
                >
                  {/* Pin Dot Icon */}
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center font-bold text-[9px] shadow-lg animate-scale-in ${
                    pin.type === 'smoke' ? 'bg-indigo-600 border-indigo-400 text-white shadow-indigo-500/40 animate-pulse' :
                    pin.type === 'flash' ? 'bg-amber-500 border-amber-300 text-slate-950 shadow-amber-500/40' :
                    pin.type === 'recon' ? 'bg-emerald-600 border-emerald-400 text-white shadow-emerald-500/40' :
                    'bg-red-600 border-red-400 text-white shadow-red-500/40'
                  }`}>
                    {pin.type === 'smoke' ? '💨' : pin.type === 'flash' ? '⚡' : pin.type === 'recon' ? '👁️' : '🔥'}
                  </div>
                  
                  {/* Pin Hover Detail Card */}
                  <div className="opacity-0 group-hover:opacity-100 absolute bottom-7 bg-slate-950 border border-slate-800 rounded px-2 py-0.5 text-[8px] font-mono text-white whitespace-nowrap transition-opacity duration-200 pointer-events-none z-20">
                    {pin.label} ({pin.x}%, {pin.y}%)
                  </div>
                </div>
              ))}
            </div>

            {/* Tactical Paint Toolkit Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800/60 bg-[#090a0f]/30 p-3 rounded-xl border border-dashed border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-slate-500 font-mono uppercase">Element:</span>
                <div className="grid grid-cols-4 gap-1.5">
                  <button 
                    onClick={() => setPinType('smoke')}
                    className={`px-2.5 py-1 text-xs rounded font-semibold font-mono flex items-center gap-1 cursor-pointer transition ${pinType === 'smoke' ? 'bg-indigo-600 text-white font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'}`}
                  >
                    💨 Smoke
                  </button>
                  <button 
                    onClick={() => setPinType('flash')}
                    className={`px-2.5 py-1 text-xs rounded font-semibold font-mono flex items-center gap-1 cursor-pointer transition ${pinType === 'flash' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'}`}
                  >
                    ⚡ Flash
                  </button>
                  <button 
                    onClick={() => setPinType('recon')}
                    className={`px-2.5 py-1 text-xs rounded font-semibold font-mono flex items-center gap-1 cursor-pointer transition ${pinType === 'recon' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'}`}
                  >
                    👁️ Skan
                  </button>
                  <button 
                    onClick={() => setPinType('molotov')}
                    className={`px-2.5 py-1 text-xs rounded font-semibold font-mono flex items-center gap-1 cursor-pointer transition ${pinType === 'molotov' ? 'bg-red-600 text-white font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'}`}
                  >
                    🔥 Molotov
                  </button>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={clearSandbox}
                  disabled={customPins.length === 0}
                  className="px-3 py-1 bg-slate-900 text-slate-400 hover:text-white rounded border border-slate-800 hover:border-slate-700 text-[10px] transition font-bold uppercase cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  Xəritəni Təmizlə
                </button>
              </div>
            </div>
          </div>

          {/* Preset tactics breakdown */}
          <div className="bg-[#12141c] border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center gap-2">
              <Crosshair className="w-4.5 h-4.5 text-cyan-400" />
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display">Taktiki Təlimlər (Pre-setlər)</h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentMap.tactics.map(tac => (
                <button
                  key={tac.id}
                  onClick={() => setSelectedPresetTactic(tac.id)}
                  className={`text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                    selectedPresetTactic === tac.id 
                      ? 'bg-cyan-500/5 border-cyan-500/40 text-white shadow-lg' 
                      : 'bg-[#090a0f] border-slate-800 text-slate-400 hover:bg-[#12141c]'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-cyan-400 font-bold uppercase">Hazır Taktika</span>
                      <span className={`px-1.5 py-0.2 rounded border uppercase font-bold ${
                        tac.difficulty === 'Asan' ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5' :
                        tac.difficulty === 'Orta' ? 'text-amber-400 border-amber-500/20 bg-amber-500/5' :
                        'text-red-400 border-red-500/20 bg-red-500/5'
                      }`}>{tac.difficulty}</span>
                    </div>
                    <h5 className={`text-xs font-bold ${selectedPresetTactic === tac.id ? 'text-cyan-300' : 'text-slate-300'}`}>
                      {tac.name}
                    </h5>
                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed mt-1">
                      {tac.description}
                    </p>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[10px] font-mono">
                    <div>
                      🔑 <span className="text-slate-500">Karakter:</span> <span className="text-slate-300 font-semibold">{tac.recommendedAgent}</span>
                    </div>
                    <div className="text-slate-400">
                      🛠️ {tac.utilityRequired.join(', ')}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Detailed current tactic guide */}
            <div className="p-4 bg-[#090a0f] border border-slate-800 rounded-xl space-y-2 text-xs">
              <div className="text-cyan-400 font-mono font-bold text-[10px] uppercase">Seçilmiş Təlimat:</div>
              <p className="text-slate-300 leading-relaxed">
                {activeTacticDetail.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="bg-slate-900 border border-slate-800 rounded px-2 py-0.5 text-[10px] font-mono text-slate-400">
                  Tələb olunan xüsusiyyətlər: {activeTacticDetail.utilityRequired.join(' + ')}
                </span>
                <span className="bg-slate-900 border border-slate-800 rounded px-2 py-0.5 text-[10px] font-mono text-slate-400">
                  Uğur Şansı: High 🚀
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Tactical Strategy Planner Creator (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Custom Strategy Creator form */}
          <div className="bg-[#12141c] border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center gap-2">
              <PlusCircle className="w-4.5 h-4.5 text-cyan-400" />
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-display">Şəxsi Strategiya Yazıcı</h4>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-[10px] text-slate-500 font-mono uppercase block mb-1">Strategiya Başlığı:</label>
                <input
                  type="text"
                  placeholder="Məsələn: Rush A Default Sunset"
                  value={strategyTitle}
                  onChange={(e) => setStrategyTitle(e.target.value)}
                  className="w-full bg-[#090a0f] border border-slate-800 hover:border-slate-700 text-white rounded-lg p-2 text-xs focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-500 font-mono uppercase block mb-1">Taktiki Qeydlər / İzahlar:</label>
                <textarea
                  rows={4}
                  placeholder="Klan üzvləri üçün xüsusi göstərişlər, smoke nöqtələrinin izahları və s."
                  value={strategyNotes}
                  onChange={(e) => setStrategyNotes(e.target.value)}
                  className="w-full bg-[#090a0f] border border-slate-800 hover:border-slate-700 text-white rounded-lg p-2 text-xs focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                />
              </div>

              <div className="pt-2">
                <div className="flex justify-between items-center text-[10px] font-mono mb-2 text-slate-500">
                  <span>Plansa Yerləşdirilən Pinlər:</span>
                  <span className="text-cyan-400 font-bold">{customPins.length} ədəd</span>
                </div>
                
                <button
                  onClick={handleSaveStrategy}
                  className="w-full py-2 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" /> Strategiyanı Yadda Saxla
                </button>
              </div>
            </div>
          </div>

          {/* Saved Custom Strategies List */}
          <div className="bg-[#12141c] border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-4.5 h-4.5 text-cyan-400" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-display">Klan Strategiyaları ({savedStrategies.length})</h4>
              </div>
            </div>

            {savedStrategies.length === 0 ? (
              <div className="text-center py-6 text-slate-500 text-xs font-mono">
                Hələ heç bir xüsusi klan strategiyası yazılmayıb.
              </div>
            ) : (
              <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                {savedStrategies.map(strat => (
                  <div 
                    key={strat.id}
                    className="p-3 bg-[#090a0f] border border-slate-800 hover:border-slate-700 rounded-xl flex items-start justify-between gap-3 group/item transition"
                  >
                    <button
                      onClick={() => handleLoadStrategy(strat)}
                      className="flex-1 text-left"
                    >
                      <span className="text-[9px] bg-cyan-500/15 text-cyan-400 font-mono uppercase border border-cyan-500/20 px-1 rounded">
                        {strat.mapId.toUpperCase()}
                      </span>
                      <h5 className="text-xs font-bold text-white hover:text-cyan-400 mt-1 transition-colors">
                        {strat.title}
                      </h5>
                      <p className="text-[10px] text-slate-400 line-clamp-2 mt-0.5 leading-relaxed">
                        {strat.notes}
                      </p>
                      <div className="text-[8px] text-slate-500 font-mono mt-2">
                        📌 {strat.pins.length} taktiki pin
                      </div>
                    </button>

                    <button
                      onClick={() => handleDeleteStrategy(strat.id)}
                      className="text-slate-500 hover:text-red-400 p-1 rounded transition opacity-0 group-hover/item:opacity-100 cursor-pointer"
                      title="Sil"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
