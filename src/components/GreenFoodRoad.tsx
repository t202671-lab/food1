import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Map, 
  MapPin, 
  Mail, 
  Send, 
  Heart, 
  Smile, 
  Info, 
  Award, 
  Sparkles,
  TrendingUp,
  Compass,
  Check
} from 'lucide-react';
import { Farm, Postcard, BingoItem } from '../types';
import { FARMS, INITIAL_POSTCARDS } from '../data';

interface GreenFoodRoadProps {
  onAddEcoPoints: (points: number) => void;
}

export default function GreenFoodRoad({ onAddEcoPoints }: GreenFoodRoadProps) {
  // Selected farm on map
  const [selectedFarm, setSelectedFarm] = useState<Farm | null>(FARMS[0]);
  
  // Postcards state
  const [postcards, setPostcards] = useState<Postcard[]>([]);
  const [postcardWriter, setPostcardWriter] = useState('');
  const [postcardClass, setPostcardClass] = useState('5학년 1반');
  const [postcardContent, setPostcardContent] = useState('');
  const [postcardTheme, setPostcardTheme] = useState('bg-green-50 text-green-800 border-green-200');
  const [postcardTargetFarm, setPostcardTargetFarm] = useState(FARMS[0].id);
  const [postcardSuccess, setPostcardSuccess] = useState(false);
  const [postcardLikes, setPostcardLikes] = useState<Record<string, boolean>>({});

  // Bingo state (3x3 grid)
  const [bingoGrid, setBingoGrid] = useState<BingoItem[]>([]);
  const [bingoCount, setBingoCount] = useState(0);

  // Initialize postcards and bingo grid from localStorage or defaults
  useEffect(() => {
    // Postcards setup
    const savedCards = localStorage.getItem('green_lunch_postcards');
    if (savedCards) {
      try {
        setPostcards(JSON.parse(savedCards));
      } catch (e) {
        setPostcards(INITIAL_POSTCARDS);
      }
    } else {
      setPostcards(INITIAL_POSTCARDS);
    }

    // Bingo board setup (9 ingredients)
    const savedBingo = localStorage.getItem('green_lunch_bingo');
    if (savedBingo) {
      try {
        setBingoGrid(JSON.parse(savedBingo));
      } catch (e) {
        initDefaultBingo();
      }
    } else {
      initDefaultBingo();
    }
  }, []);

  // Save postcards helper
  const savePostcards = (updated: Postcard[]) => {
    setPostcards(updated);
    localStorage.setItem('green_lunch_postcards', JSON.stringify(updated));
  };

  const initDefaultBingo = () => {
    const items: BingoItem[] = [
      { id: 'b-1', name: '친환경 쌀밥', emoji: '🍚', isCleared: false },
      { id: 'b-2', name: '대저 방울토마토', emoji: '🍅', isCleared: false },
      { id: 'b-3', name: '유기농 참나무 표고', emoji: '🍄', isCleared: false },
      { id: 'b-4', name: '유기농 파프리카', emoji: '🫑', isCleared: false },
      { id: 'b-5', name: '시래기 된장국', emoji: '🍲', isCleared: false },
      { id: 'b-6', name: '국산 유기농 두부', emoji: '⬜', isCleared: false },
      { id: 'b-7', name: '무농약 발아현미', emoji: '🌾', isCleared: false },
      { id: 'b-8', name: '아삭한 로컬 오이', emoji: '🥒', isCleared: false },
      { id: 'b-9', name: '제주 친환경 감귤', emoji: '🍊', isCleared: false }
    ];
    setBingoGrid(items);
    localStorage.setItem('green_lunch_bingo', JSON.stringify(items));
  };

  // Toggle bingo item
  const handleToggleBingo = (id: string) => {
    const updated = bingoGrid.map(item => {
      if (item.id === id) {
        const nextState = !item.isCleared;
        if (nextState) {
          onAddEcoPoints(15); // Get 15 points per item consumed!
        }
        return { ...item, isCleared: nextState };
      }
      return item;
    });
    setBingoGrid(updated);
    localStorage.setItem('green_lunch_bingo', JSON.stringify(updated));
  };

  // Calculate bingo rows completed
  useEffect(() => {
    if (bingoGrid.length === 0) return;
    
    let bingos = 0;
    
    // Rows
    if (bingoGrid[0].isCleared && bingoGrid[1].isCleared && bingoGrid[2].isCleared) bingos++;
    if (bingoGrid[3].isCleared && bingoGrid[4].isCleared && bingoGrid[5].isCleared) bingos++;
    if (bingoGrid[6].isCleared && bingoGrid[7].isCleared && bingoGrid[8].isCleared) bingos++;
    
    // Cols
    if (bingoGrid[0].isCleared && bingoGrid[3].isCleared && bingoGrid[6].isCleared) bingos++;
    if (bingoGrid[1].isCleared && bingoGrid[4].isCleared && bingoGrid[7].isCleared) bingos++;
    if (bingoGrid[2].isCleared && bingoGrid[5].isCleared && bingoGrid[8].isCleared) bingos++;
    
    // Diagonals
    if (bingoGrid[0].isCleared && bingoGrid[4].isCleared && bingoGrid[8].isCleared) bingos++;
    if (bingoGrid[2].isCleared && bingoGrid[4].isCleared && bingoGrid[6].isCleared) bingos++;

    // If new bingo achieved, give big rewards
    if (bingos > bingoCount) {
      const diff = bingos - bingoCount;
      onAddEcoPoints(diff * 50); // 50 points per bingo completed!
    }
    setBingoCount(bingos);
  }, [bingoGrid]);

  const handlePostcardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postcardWriter || !postcardContent) {
      alert('이름과 엽서 내용을 작성해주세요!');
      return;
    }

    const selectedTargetFarm = FARMS.find(f => f.id === postcardTargetFarm)!;

    const newCard: Postcard = {
      id: `card-${Date.now()}`,
      farmId: postcardTargetFarm,
      farmName: selectedTargetFarm.name,
      producer: selectedTargetFarm.producer,
      studentName: postcardWriter,
      gradeClass: postcardClass,
      content: postcardContent,
      theme: postcardTheme,
      createdAt: new Date().toISOString()
    };

    const updated = [newCard, ...postcards];
    savePostcards(updated);
    setPostcardSuccess(true);
    onAddEcoPoints(80); // 80 points for sending thank-you card to farmer

    setPostcardContent('');
    setPostcardWriter('');
    
    setTimeout(() => {
      setPostcardSuccess(false);
    }, 4000);
  };

  const handleLikeCard = (id: string) => {
    setPostcardLikes(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const getBingoTier = (count: number) => {
    if (count === 0) return { title: '새싹 가디언 🌱', desc: '급식실에서 친환경 식재료를 맛보며 로컬 빙고를 한 칸씩 채워보세요!' };
    if (count <= 2) return { title: '초록 푸드 가디언 🛡️', desc: '우리 농가를 생각하며 다양한 로컬 급식을 골고루 잘 섭취하고 있습니다!' };
    return { title: '👑 초록 급식 마스터', desc: '최상급의 생태 지성과 건강한 식습관을 보유한 부산강동초 최고 영웅입니다!' };
  };

  const activeTier = getBingoTier(bingoCount);

  return (
    <div className="space-y-8">
      {/* Introduction Banner */}
      <div className="bg-sky-50 rounded-2xl p-6 border border-sky-100 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-semibold">
            <Compass className="w-3.5 h-3.5" />
            <span>로컬 식재료 탐험 지도</span>
          </div>
          <h2 className="text-2xl font-bold font-display text-sky-950">🗺️ \"그린 푸드 로드\" 로컬 식재료 탐험</h2>
          <p className="text-slate-600 text-sm max-w-2xl leading-relaxed">
            우리 학교 급식에 올라오는 건강한 친환경·로컬 식재료들이 과연 어느 지역의 농가에서, 누구의 손을 거쳐 왔는지 알아볼까요?
            푸드 마일리지(음식의 이동 거리)를 눈으로 확인하며 로컬 푸드의 환경 보호 가치를 체험해 보아요!
          </p>
        </div>
        <div className="bg-white px-4 py-3 rounded-xl border border-sky-100 shadow-xs text-center flex-shrink-0">
          <span className="text-[10px] font-bold text-slate-400 block uppercase">나의 로컬 농가 방문</span>
          <span className="text-2xl font-extrabold font-display text-sky-600">{FARMS.length}</span>
          <span className="text-xs font-bold text-slate-600"> 군데 완료</span>
        </div>
      </div>

      {/* MAP & FARM DETAILED PANEL SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: INTERACTIVE MAP OF KOREA */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-150 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800 font-display text-lg flex items-center gap-2">
              <span>📍 친환경·로컬 푸드 산지 탐색</span>
            </h3>
            <span className="text-xs font-bold text-sky-600 bg-sky-50 px-2.5 py-1 rounded-lg">
              목적지: 부산강동초등학교
            </span>
          </div>

          {/* CUSTOM STYLIZED SOUTH KOREA SVG MAP */}
          <div className="relative bg-sky-50/50 rounded-2xl border border-slate-150 h-[480px] overflow-hidden flex items-center justify-center">
            
            {/* Map Compass */}
            <div className="absolute top-4 left-4 flex flex-col items-center text-sky-700/40 select-none">
              <Compass className="w-10 h-10 animate-spin-slow" />
              <span className="text-[9px] font-extrabold mt-1">GREEN NAVIGATOR</span>
            </div>

            {/* Stylized Korea Outline Map (Vector SVG) */}
            <svg 
              viewBox="0 0 350 500" 
              className="w-full h-full max-w-[340px] max-h-[460px] opacity-90 transition-all filter drop-shadow-md"
              style={{ contentVisibility: 'auto' }}
            >
              {/* Mainland Outline (Stylized modern abstract shape of South Korea) */}
              <path
                d="M 120 40 
                   C 140 45, 170 30, 190 35 
                   C 210 40, 225 60, 230 90 
                   C 235 120, 260 140, 255 180 
                   C 250 220, 265 250, 275 280 
                   C 285 310, 280 340, 260 360 
                   C 240 380, 245 400, 220 410 
                   C 195 420, 160 415, 140 390 
                   C 120 365, 95 360, 90 320 
                   C 85 280, 75 260, 85 220 
                   C 95 180, 80 150, 100 120 
                   C 120 90, 100 65, 120 40 Z"
                fill="#ecfdf5"
                stroke="#10b981"
                strokeWidth="2.5"
                strokeDasharray="none"
              />

              {/* Jeju Island */}
              <path
                d="M 110 460 C 125 455, 145 460, 140 470 C 135 480, 115 480, 110 460 Z"
                fill="#f0fdf4"
                stroke="#10b981"
                strokeWidth="2"
              />

              {/* Ulleungdo & Dokdo */}
              <circle cx="310" cy="180" r="6" fill="#f0fdf4" stroke="#10b981" strokeWidth="1.5" />
              <circle cx="328" cy="190" r="3" fill="#f0fdf4" stroke="#10b981" strokeWidth="1" />

              {/* Provincial Borders (Dotted lines inside) */}
              <path d="M 130 110 C 160 120, 190 125, 230 120" stroke="#a7f3d0" strokeWidth="1.5" strokeDasharray="3,3" fill="none" />
              <path d="M 120 200 C 160 210, 195 190, 245 210" stroke="#a7f3d0" strokeWidth="1.5" strokeDasharray="3,3" fill="none" />
              <path d="M 150 280 C 180 285, 210 320, 265 300" stroke="#a7f3d0" strokeWidth="1.5" strokeDasharray="3,3" fill="none" />
              <path d="M 140 360 C 170 355, 190 365, 220 395" stroke="#a7f3d0" strokeWidth="1.5" strokeDasharray="3,3" fill="none" />

              {/* Destination Point: BUSAN (Pusan Gangdong Elementary School) */}
              <g transform="translate(245, 388)">
                {/* Glowing target rings */}
                <circle cx="0" cy="0" r="14" fill="none" stroke="#0284c7" strokeWidth="1.5" className="animate-ping" />
                <circle cx="0" cy="0" r="6" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />
                <text x="10" y="4" fill="#0369a1" fontSize="10" fontWeight="900" fontFamily="sans-serif">부산강동초 🏫</text>
              </g>

              {/* Major Cities indicators (Reference points) */}
              <g transform="translate(145, 105)">
                <circle cx="0" cy="0" r="3" fill="#64748b" />
                <text x="5" y="-3" fill="#64748b" fontSize="8" fontWeight="bold">서울</text>
              </g>
              <g transform="translate(170, 220)">
                <circle cx="0" cy="0" r="3" fill="#64748b" />
                <text x="5" y="3" fill="#64748b" fontSize="8" fontWeight="bold">대전</text>
              </g>
              <g transform="translate(225, 310)">
                <circle cx="0" cy="0" r="3" fill="#64748b" />
                <text x="5" y="3" fill="#64748b" fontSize="8" fontWeight="bold">대구</text>
              </g>
              <g transform="translate(140, 325)">
                <circle cx="0" cy="0" r="3" fill="#64748b" />
                <text x="5" y="3" fill="#64748b" fontSize="8" fontWeight="bold">광주</text>
              </g>

              {/* Transportation Flow Lines to Busan for the selected farm */}
              {selectedFarm && (
                <path
                  d={`M ${selectedFarm.coords.x} ${selectedFarm.coords.y} 
                     Q ${(selectedFarm.coords.x + 245) / 2} ${(selectedFarm.coords.y + 388) / 2 - 20}, 
                     245 388`}
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="2.5"
                  strokeDasharray="4,4"
                  className="animate-dash"
                />
              )}
            </svg>

            {/* FARM MARKERS - PLACED VIA COORDINATE STATE */}
            {FARMS.map(farm => {
              const isSelected = selectedFarm?.id === farm.id;
              // Map container dimensions are 350x500 in viewport. We map coords.x and coords.y directly in percentage positions!
              // Since it's absolutely positioned, we can use percentage translation:
              return (
                <button
                  key={farm.id}
                  onClick={() => setSelectedFarm(farm)}
                  style={{ 
                    left: `${(farm.coords.x / 350) * 100}%`, 
                    top: `${(farm.coords.y / 500) * 100}%` 
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group z-20 focus:outline-none cursor-pointer"
                >
                  {/* Glowing pulsing background ring */}
                  <span className={`absolute inset-0 rounded-full scale-[2.2] animate-pulse ${
                    isSelected ? 'bg-emerald-500/25' : 'bg-amber-500/10 group-hover:bg-amber-500/20'
                  }`}></span>
                  
                  {/* Pin Circle */}
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm transition-all shadow-md ${
                    isSelected 
                      ? 'bg-emerald-500 border-white text-white scale-110' 
                      : 'bg-white border-amber-500 hover:border-amber-600 text-slate-700'
                  }`}>
                    {farm.emoji}
                  </div>

                  {/* Marker label popover on hover */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 hidden group-hover:block bg-slate-800 text-white text-[10px] font-bold py-1 px-2 rounded-md whitespace-nowrap shadow-md z-30">
                    {farm.name} ({farm.mileage}km)
                  </div>
                </button>
              );
            })}

            {/* Farm Legend */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-xs p-3 rounded-xl border border-slate-200 shadow-sm flex items-center justify-around text-xs font-semibold gap-2">
              <div className="flex items-center gap-1.5 text-emerald-700">
                <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                <span>유기농 산지 농가</span>
              </div>
              <div className="flex items-center gap-1.5 text-sky-700">
                <span className="w-3 h-3 rounded-full bg-sky-500"></span>
                <span>급식 배달 로드</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-500">
                <span>학교까지의 실시간 거리 측정 가능</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: SELECTED FARM DETAIL VIEWER & MILEAGE PANEL */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <AnimatePresence mode="wait">
            {selectedFarm ? (
              <motion.div
                key={selectedFarm.id}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                className="bg-white rounded-3xl p-6 border border-slate-150 shadow-sm space-y-5"
              >
                {/* Farmer Title */}
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                      친환경 지정 생산 농가
                    </span>
                    <h3 className="text-xl font-bold font-display text-slate-800 mt-1">{selectedFarm.name}</h3>
                    <p className="text-xs text-slate-500 font-medium flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span>{selectedFarm.location}</span>
                    </p>
                  </div>
                  <span className="text-5xl filter drop-shadow-sm select-none">{selectedFarm.emoji}</span>
                </div>

                {/* Main Crop Spec Card */}
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold">주요 급식 재료</span>
                    <p className="text-sm font-extrabold text-slate-800">{selectedFarm.item}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold">책임 생산자</span>
                    <p className="text-sm font-extrabold text-slate-800">{selectedFarm.producer}</p>
                  </div>
                </div>

                {/* Farmer Word Balloon Message */}
                <div className="bg-emerald-50/50 rounded-2xl p-4 border border-emerald-100 relative">
                  {/* Balloon notch */}
                  <div className="absolute top-4 -right-2 w-4 h-4 bg-emerald-50/50 border-t border-r border-emerald-100 rotate-45 hidden md:block"></div>
                  <div className="flex items-center gap-1.5 font-bold text-emerald-800 text-xs mb-1.5">
                    <Smile className="w-4 h-4 text-emerald-600" />
                    <span>농부 아저씨의 친근한 편지</span>
                  </div>
                  <p className="text-xs text-emerald-950 leading-relaxed font-medium">
                    \" {selectedFarm.message} \"
                  </p>
                </div>

                {/* Environmental mileage comparison details */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    <Compass className="w-3.5 h-3.5 text-sky-600" />
                    <span>푸드 마일리지 & 탄소 저감 효과</span>
                  </h4>

                  <div className="grid grid-cols-2 gap-3 text-center">
                    
                    {/* Mileage */}
                    <div className="bg-sky-50/50 border border-sky-100 rounded-xl p-3">
                      <span className="text-[9px] text-sky-700 font-bold block">이동 거리 (마일리지)</span>
                      <span className="text-lg font-extrabold font-display text-sky-950">{selectedFarm.mileage}</span>
                      <span className="text-xs font-bold text-sky-800"> km</span>
                    </div>

                    {/* CO2 Saved */}
                    <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3">
                      <span className="text-[9px] text-emerald-700 font-bold block">나무 심기 구호 기여</span>
                      <span className="text-lg font-extrabold font-display text-emerald-950">+{selectedFarm.carbonSaving}</span>
                      <span className="text-xs font-bold text-emerald-800"> kg CO2e</span>
                    </div>

                  </div>

                  {/* Informational notice */}
                  <div className="flex gap-2 text-[10px] text-slate-500 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <Info className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <p>
                      <strong>푸드 마일리지(Food Mileage)</strong>가 낮을수록 먼 거리 수입 시 발생하는 대형 선박·항공기의 운송 연료 소모를 차단하여, 온실가스로부터 소나무 숲과 바다를 건강하게 지키는 최선의 지름길입니다.
                    </p>
                  </div>

                </div>

              </motion.div>
            ) : (
              <div className="bg-white rounded-3xl p-6 border border-slate-150 shadow-sm h-full flex flex-col items-center justify-center text-slate-400 text-sm py-12">
                <MapPin className="w-8 h-8 text-slate-300 mb-2 animate-bounce" />
                <span>지도 위의 로컬 농장 마커를 클릭하여<br/>산지 정보를 직접 탐색해 보세요!</span>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* PRODUCER THANK YOU POSTCARD SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* POSTCARD WRITING FORM */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-150 shadow-sm space-y-5">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-100 rounded-xl text-emerald-700">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 font-display text-lg">💌 고마운 농부님께 감사 엽서 보내기</h3>
              <p className="text-slate-500 text-xs">급식 재료를 길러주신 친환경 영양 생산 농부님께 고마움을 전하세요.</p>
            </div>
          </div>

          <form onSubmit={handlePostcardSubmit} className="space-y-4">
            
            {/* Target Farm */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">수신인 (농부님 선택)</label>
              <select
                value={postcardTargetFarm}
                onChange={(e) => setPostcardTargetFarm(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-emerald-500 text-slate-700 font-semibold"
              >
                {FARMS.map(f => (
                  <option key={f.id} value={f.id}>{f.name} ({f.producer} 농부님)</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Class */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">학반</label>
                <select
                  value={postcardClass}
                  onChange={(e) => setPostcardClass(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-emerald-500 text-slate-700 font-semibold"
                >
                  <option>5학년 1반</option>
                  <option>5학년 2반</option>
                  <option>5학년 3반</option>
                  <option>6학년 1반</option>
                  <option>6학년 2반</option>
                  <option>6학년 3반</option>
                  <option>4학년 1반</option>
                  <option>4학년 2반</option>
                </select>
              </div>

              {/* Writer name */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">작성 학생 이름</label>
                <input
                  type="text"
                  placeholder="예: 김소통"
                  value={postcardWriter}
                  onChange={(e) => setPostcardWriter(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-emerald-500 text-slate-700 font-semibold"
                  required
                />
              </div>
            </div>

            {/* Postcard Background Theme */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">엽서 스킨 디자인</label>
              <div className="grid grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => setPostcardTheme('bg-green-50 text-green-800 border-green-200')}
                  className={`py-2 rounded-xl text-xs font-bold cursor-pointer border ${
                    postcardTheme.includes('green') ? 'ring-2 ring-emerald-500 border-emerald-500 bg-green-100' : 'bg-green-50 text-green-800'
                  }`}
                >
                  초록 새싹 🌿
                </button>
                <button
                  type="button"
                  onClick={() => setPostcardTheme('bg-amber-50 text-amber-800 border-amber-200')}
                  className={`py-2 rounded-xl text-xs font-bold cursor-pointer border ${
                    postcardTheme.includes('amber') ? 'ring-2 ring-amber-500 border-amber-500 bg-amber-100' : 'bg-amber-50 text-amber-800'
                  }`}
                >
                  노란 밀밭 🌾
                </button>
                <button
                  type="button"
                  onClick={() => setPostcardTheme('bg-sky-50 text-sky-800 border-sky-200')}
                  className={`py-2 rounded-xl text-xs font-bold cursor-pointer border ${
                    postcardTheme.includes('sky') ? 'ring-2 ring-sky-500 border-sky-500 bg-sky-100' : 'bg-sky-50 text-sky-800'
                  }`}
                >
                  맑은 하늘 ☁️
                </button>
                <button
                  type="button"
                  onClick={() => setPostcardTheme('bg-rose-50 text-rose-800 border-rose-200')}
                  className={`py-2 rounded-xl text-xs font-bold cursor-pointer border ${
                    postcardTheme.includes('rose') ? 'ring-2 ring-rose-500 border-rose-500 bg-rose-100' : 'bg-rose-50 text-rose-800'
                  }`}
                >
                  달콤 토마토 🍅
                </button>
              </div>
            </div>

            {/* Postcard Content */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">엽서에 보낼 편지 내용</label>
              <textarea
                placeholder="농부님! 오늘 급식에 나온 방울토마토가 너무 맛있었어요. 친환경 우수 농법으로 키워주셔서 감사합니다..."
                value={postcardContent}
                onChange={(e) => setPostcardContent(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-emerald-500 text-slate-700 font-semibold h-24 resize-none"
                maxLength={200}
                required
              />
              <span className="text-[10px] text-slate-400 text-right block font-semibold">
                {postcardContent.length} / 200자 제한
              </span>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-sm font-bold transition-all shadow-sm cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Send className="w-4 h-4" />
              <span>농부님께 보내기 (+80p)</span>
            </button>

            {/* Success Animation Notification */}
            <AnimatePresence>
              {postcardSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-sky-50 border border-sky-200 text-sky-800 rounded-xl p-3 text-xs flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-sky-500 animate-spin" />
                  <span>농부님께 감사 엽서가 배달되었습니다! 💌 (80p 적립)</span>
                </motion.div>
              )}
            </AnimatePresence>

          </form>
        </div>

        {/* POSTCARDS CORK BOARD GALLERY */}
        <div className="lg:col-span-7 bg-amber-950/5 rounded-3xl p-6 border border-amber-900/10 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-amber-900/10 pb-3">
            <h3 className="font-bold text-amber-950 font-display text-lg flex items-center gap-2">
              <span>📌 전교생이 쓴 감사 엽서 게시판</span>
            </h3>
            <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
              총 {postcards.length}장 엽서 부착
            </span>
          </div>

          {/* Corkboard layout */}
          <div className="flex-1 overflow-y-auto max-h-[460px] pr-1 grid grid-cols-1 md:grid-cols-2 gap-4">
            {postcards.map(card => {
              const liked = postcardLikes[card.id];
              return (
                <div
                  key={card.id}
                  className={`p-4 rounded-xl border shadow-xs relative flex flex-col justify-between gap-3 ${card.theme}`}
                >
                  {/* Push Pin decorative emoji */}
                  <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 text-lg filter drop-shadow-sm rotate-12">
                    📌
                  </span>

                  <div className="space-y-1.5 pt-1.5">
                    <div className="flex justify-between text-[10px] font-extrabold border-b border-black/5 pb-1">
                      <span>받는이: {card.producer}</span>
                      <span>{card.gradeClass} {card.studentName}</span>
                    </div>
                    <p className="text-[11px] leading-relaxed font-medium whitespace-pre-wrap">
                      {card.content}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[9px] font-bold border-t border-black/5 pt-1">
                    <span className="text-slate-400">
                      {new Date(card.createdAt).toLocaleDateString('ko-KR')}
                    </span>
                    <button
                      onClick={() => handleLikeCard(card.id)}
                      className="flex items-center gap-1 hover:scale-105 active:scale-95 text-rose-500 cursor-pointer"
                    >
                      <Heart className={`w-3 h-3 ${liked ? 'fill-rose-500' : ''}`} />
                      <span>{liked ? '고마워요! (1)' : '공감'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* LOCAL FOOD BINGO GAME SECTION */}
      <div className="bg-white rounded-3xl p-6 border border-slate-150 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <h3 className="font-bold text-slate-800 font-display text-lg flex items-center gap-2">
              <span>🎲 로컬 푸드 3x3 빙고 판</span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                <Award className="w-3.5 h-3.5" />
                <span>에코 칭호 획득 도전!</span>
              </span>
            </h3>
            <p className="text-slate-500 text-xs">
              이번 주 학교 급식실에서 섭취한 친환경 로컬 식재료 아이템을 눌러 빙고판을 한 줄씩 완성해 보세요! (빙고 1줄 완성 시 +50p 보너스)
            </p>
          </div>

          <div className="flex gap-4 items-center bg-slate-50 p-3 rounded-2xl border border-slate-100">
            <div className="text-center px-3 border-r border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 block">달성 빙고 수</span>
              <span className="text-2xl font-extrabold font-display text-emerald-600">{bingoCount} 줄</span>
            </div>
            <div>
              <span className="text-[10px] font-extrabold text-emerald-700 block uppercase">나의 환경 활동 칭호</span>
              <span className="text-xs font-bold text-slate-800 block mt-0.5">{activeTier.title}</span>
              <span className="text-[10px] text-slate-500 font-medium block leading-tight mt-0.5 max-w-[180px]">{activeTier.desc}</span>
            </div>
          </div>
        </div>

        {/* BINGO GRID & BADGES SUMMARY */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* THE 3x3 BINGO GRID */}
          <div className="md:col-span-6 flex justify-center">
            <div className="grid grid-cols-3 gap-3 w-full max-w-[340px] aspect-square bg-slate-100 p-3.5 rounded-3xl border border-slate-200 shadow-inner">
              {bingoGrid.map(item => (
                <button
                  key={item.id}
                  onClick={() => handleToggleBingo(item.id)}
                  className={`relative flex flex-col items-center justify-center p-2 rounded-2xl border-2 transition-all cursor-pointer aspect-square ${
                    item.isCleared 
                      ? 'bg-emerald-500 border-white text-white shadow-md scale-[1.01]' 
                      : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <span className="text-3xl filter drop-shadow-xs mb-1">{item.emoji}</span>
                  <span className={`text-[10px] font-bold text-center line-clamp-1 leading-tight ${
                    item.isCleared ? 'text-white' : 'text-slate-600'
                  }`}>
                    {item.name}
                  </span>

                  {item.isCleared && (
                    <div className="absolute top-1 right-1 bg-white text-emerald-600 p-0.5 rounded-full border border-emerald-500 shadow-xs">
                      <Check className="w-2.5 h-2.5" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* REWARDS CLASSROOM */}
          <div className="md:col-span-6 space-y-4">
            <h4 className="text-sm font-bold text-slate-700 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-500" />
              <span>로컬푸드 빙고 챌린지 미션 현황</span>
            </h4>

            <div className="space-y-3">
              
              {/* Mission 1 */}
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">🥗</span>
                  <div>
                    <p className="font-bold text-slate-800">로컬푸드 한 개라도 섭취하기</p>
                    <p className="text-[10px] text-slate-400 font-semibold">1회 참여 시마다 에코 포인트 +15p</p>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  bingoGrid.some(item => item.isCleared) ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-500'
                }`}>
                  {bingoGrid.some(item => item.isCleared) ? '달성 완료!' : '도전 중'}
                </span>
              </div>

              {/* Mission 2 */}
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">🎯</span>
                  <div>
                    <p className="font-bold text-slate-800">빙고 1줄 완성하기</p>
                    <p className="text-[10px] text-slate-400 font-semibold">완성 시 에코포인트 +50p 지급</p>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  bingoCount >= 1 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-500'
                }`}>
                  {bingoCount >= 1 ? '달성 완료!' : '도전 중'}
                </span>
              </div>

              {/* Mission 3 */}
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">👑</span>
                  <div>
                    <p className="font-bold text-slate-800">빙고 올클리어 (모든 판 클리어)</p>
                    <p className="text-[10px] text-slate-400 font-semibold">마스터 칭호 획득 및 상위 랭크</p>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  bingoCount >= 8 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-500'
                }`}>
                  {bingoCount >= 8 ? '달성 완료!' : '도전 중'}
                </span>
              </div>

            </div>

            <button
              onClick={() => {
                initDefaultBingo();
                onAddEcoPoints(10);
              }}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              빙고판 초기화하기
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
