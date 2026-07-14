import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Leaf, 
  Compass, 
  Award, 
  Sparkles, 
  User, 
  School,
  Globe,
  Calendar
} from 'lucide-react';
import PlateSimulator from './components/PlateSimulator';
import GreenFoodRoad from './components/GreenFoodRoad';

export default function App() {
  const [activeTab, setActiveTab] = useState<'plate' | 'road'>('plate');
  const [ecoPoints, setEcoPoints] = useState<number>(150);
  const [floatingPoints, setFloatingPoints] = useState<{ id: number; text: string }[]>([]);

  // Load points from localStorage
  useEffect(() => {
    const savedPoints = localStorage.getItem('green_lunch_eco_points');
    if (savedPoints) {
      setEcoPoints(Number(savedPoints));
    }
  }, []);

  // Point addition helper with floating animations
  const addEcoPoints = (points: number) => {
    setEcoPoints(prev => {
      const next = prev + points;
      localStorage.setItem('green_lunch_eco_points', String(next));
      return next;
    });

    const newFloat = {
      id: Date.now(),
      text: `+${points}p`
    };
    setFloatingPoints(prev => [...prev, newFloat]);

    // Cleanup float after animation
    setTimeout(() => {
      setFloatingPoints(prev => prev.filter(f => f.id !== newFloat.id));
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col font-sans">
      
      {/* GLOBAL HIGH-FIDELITY SCHOOL HEADER */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18">
            
            {/* Logo/Title Section */}
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gradient-to-tr from-emerald-500 to-sky-400 rounded-2xl text-white shadow-md flex-shrink-0">
                <Leaf className="w-6 h-6 animate-pulse" />
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-extrabold px-1.5 py-0.2 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-100 uppercase">
                    환경교육 선도학교
                  </span>
                  <span className="text-[10px] font-extrabold px-1.5 py-0.2 rounded-md bg-sky-50 text-sky-700 border border-sky-100 flex items-center gap-0.5">
                    <School className="w-2.5 h-2.5" />
                    <span>부산강동초</span>
                  </span>
                </div>
                <h1 className="text-lg sm:text-xl font-extrabold tracking-tight font-display text-slate-800 flex items-center gap-1">
                  <span>초록 급식 탐험대</span>
                  <span className="text-emerald-500 text-xs sm:text-sm font-sans font-medium">(그린 런치 마스터)</span>
                </h1>
              </div>
            </div>

            {/* Profile & Live Gamified Eco-Points Badge */}
            <div className="flex items-center gap-4">
              
              {/* Point Indicator Badge */}
              <div className="relative flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 shadow-inner select-none">
                <div className="p-1 bg-amber-400 rounded-full text-white shadow-sm">
                  <Sparkles className="w-4 h-4 animate-spin-slow" />
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wider leading-none">나의 에코포인트</span>
                  <span className="text-sm font-extrabold font-display text-slate-700 leading-none block mt-0.5">
                    {ecoPoints} <span className="text-[10px] text-slate-500 font-sans">p</span>
                  </span>
                </div>

                {/* Animated Floating Points Feedback (+100p, etc.) */}
                <AnimatePresence>
                  {floatingPoints.map(item => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 15, scale: 0.8 }}
                      animate={{ opacity: 1, y: -25, scale: 1.1 }}
                      exit={{ opacity: 0, y: -45, scale: 0.9 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="absolute -top-3 -right-3 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[11px] font-extrabold shadow-md z-40"
                    >
                      {item.text}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Little Student Profile (Decorative) */}
              <div className="hidden sm:flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-xl px-3 py-1.5">
                <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shadow-xs">
                  <User className="w-3.5 h-3.5" />
                </div>
                <div className="text-left text-xs">
                  <span className="text-slate-400 block text-[9px] font-semibold">ECO HERO</span>
                  <span className="font-bold text-slate-700">지구사랑친구</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </header>

      {/* PRIMARY MODULE SWITCHER NAVIGATION */}
      <nav className="bg-slate-100/50 border-b border-slate-200/60 py-3.5 px-4">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Module Selector Button Group */}
          <div className="grid grid-cols-2 gap-2 bg-slate-200/80 p-1.5 rounded-2xl w-full sm:w-auto max-w-lg shadow-inner">
            <button
              onClick={() => setActiveTab('plate')}
              className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                activeTab === 'plate' 
                  ? 'bg-white text-emerald-950 shadow-md scale-[1.01]' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Leaf className={`w-4.5 h-4.5 ${activeTab === 'plate' ? 'text-emerald-500' : 'text-slate-400'}`} />
              <span className="font-display tracking-tight">🍽️ 나만의 그린 식판 (식단 설계)</span>
            </button>
            <button
              onClick={() => setActiveTab('road')}
              className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                activeTab === 'road' 
                  ? 'bg-white text-sky-950 shadow-md scale-[1.01]' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Compass className={`w-4.5 h-4.5 ${activeTab === 'road' ? 'text-sky-500' : 'text-slate-400'}`} />
              <span className="font-display tracking-tight">🗺️ 그린 푸드 로드 (산지 지도)</span>
            </button>
          </div>

          {/* Quick Informational / Environmental Quote */}
          <div className="hidden lg:flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50/70 border border-emerald-100/60 px-4 py-2 rounded-2xl shadow-xs">
            <Globe className="w-4 h-4 text-emerald-500" />
            <span>오늘도 맛있는 탄소 저감 밥상을 담아 지구 온도를 1.5도 낮추는 행동에 동참해요!</span>
          </div>

        </div>
      </nav>

      {/* CORE CONTENT CONTAINER */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === 'plate' ? (
              <PlateSimulator onAddEcoPoints={addEcoPoints} />
            ) : (
              <GreenFoodRoad onAddEcoPoints={addEcoPoints} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* MASTER SYSTEM FOOTER */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-10 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          
          <div className="space-y-1.5">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <Leaf className="w-5 h-5 text-emerald-500" />
              <span className="text-white font-extrabold font-display">초록 급식 탐험대</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              부산강동초등학교 친환경 그린캠퍼스 주도형(PBL) 식생활 교육 웹앱.<br/>
              우리가 담는 한 끼가 내일의 지구 환경을 결정합니다.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center gap-1 bg-slate-950 p-4 rounded-2xl border border-slate-800 max-w-xs mx-auto">
            <span className="text-[10px] text-emerald-500 font-extrabold uppercase flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>이달의 학생 설계 급식의 날</span>
            </span>
            <p className="text-xs font-bold text-white mt-1">2026년 7월 28일 (화요일)</p>
            <p className="text-[9px] text-slate-500">전교생 투표 1위 레시피가 실제 식단으로 구현됩니다!</p>
          </div>

          <div className="text-xs text-center md:text-right space-y-1 text-slate-500">
            <p>© 2026 부산강동초등학교 영양교육 연구회</p>
            <p className="text-[10px]">본 프로그램은 환경부 탄소 저감 선도학교 지원 프로젝트의 일환으로 기획되었습니다.</p>
          </div>

        </div>
      </footer>

    </div>
  );
}
