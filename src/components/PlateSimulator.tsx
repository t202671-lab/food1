import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Leaf, 
  Flame, 
  Check, 
  ThumbsUp, 
  Plus, 
  Trash2, 
  Copy, 
  FileText, 
  Sparkles, 
  AlertCircle, 
  Award,
  TrendingDown,
  Info
} from 'lucide-react';
import { Ingredient, Recipe, FoodCategory } from '../types';
import { INGREDIENTS, INITIAL_RECIPES } from '../data';

interface PlateSimulatorProps {
  onAddEcoPoints: (points: number) => void;
}

export default function PlateSimulator({ onAddEcoPoints }: PlateSimulatorProps) {
  // Current plate selection (keyed by food category)
  const [selectedItems, setSelectedItems] = useState<Record<FoodCategory, Ingredient | null>>({
    rice: null,
    soup: null,
    main: null,
    side: null,
    dessert: null,
  });

  // Active category tab in selector
  const [activeTab, setActiveTab] = useState<FoodCategory>('rice');

  // Contest recipe list (saved in state + sync to localStorage)
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  
  // Contest form state
  const [recipeTitle, setRecipeTitle] = useState('');
  const [recipeDesc, setRecipeDesc] = useState('');
  const [studentName, setStudentName] = useState('');
  const [gradeClass, setGradeClass] = useState('5학년 1반');
  const [showSubmitSuccess, setShowSubmitSuccess] = useState(false);

  // PBL report modal/view state
  const [showPblReport, setShowPblReport] = useState(false);
  const [copiedReport, setCopiedReport] = useState(false);

  // Initialize recipes from localStorage or defaults
  useEffect(() => {
    const saved = localStorage.getItem('green_lunch_recipes');
    if (saved) {
      try {
        setRecipes(JSON.parse(saved));
      } catch (e) {
        setRecipes(INITIAL_RECIPES);
      }
    } else {
      setRecipes(INITIAL_RECIPES);
    }
  }, []);

  // Save recipes to localStorage when updated
  const saveRecipes = (updated: Recipe[]) => {
    setRecipes(updated);
    localStorage.setItem('green_lunch_recipes', JSON.stringify(updated));
  };

  // Drag & drop handlers
  const handleDragStart = (e: React.DragEvent, item: Ingredient) => {
    e.dataTransfer.setData('text/plain', JSON.stringify(item));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, category: FoodCategory) => {
    e.preventDefault();
    try {
      const item: Ingredient = JSON.parse(e.dataTransfer.getData('text/plain'));
      if (item.category === category) {
        placeItem(item);
      } else {
        alert(`이 칸에는 [${getCategoryKoreanName(category)}]만 놓을 수 있어요!`);
      }
    } catch (err) {
      // Ignored
    }
  };

  // Helper to place item on plate
  const placeItem = (item: Ingredient) => {
    setSelectedItems(prev => ({
      ...prev,
      [item.category]: item
    }));
  };

  // Helper to remove item from plate
  const removeItem = (category: FoodCategory) => {
    setSelectedItems(prev => ({
      ...prev,
      [category]: null
    }));
  };

  // Calculation of values
  const totalCalories = (Object.values(selectedItems) as (Ingredient | null)[]).reduce((sum, item) => sum + (item?.calories || 0), 0);
  const totalCarbon = (Object.values(selectedItems) as (Ingredient | null)[]).reduce((sum, item) => sum + (item?.carbonEmission || 0), 0);
  
  const selectedCount = (Object.values(selectedItems) as (Ingredient | null)[]).filter(item => item !== null).length;

  // Real-time Carbon Grade
  // A: < 350g CO2, B: 350-550g, C: 550-800g, D: 800-1200g, E: >= 1200g
  const getCarbonGrade = (co2: number): 'A' | 'B' | 'C' | 'D' | 'E' => {
    if (co2 === 0) return 'A';
    if (co2 < 350) return 'A';
    if (co2 < 550) return 'B';
    if (co2 < 800) return 'C';
    if (co2 < 1200) return 'D';
    return 'E';
  };

  const currentCarbonGrade = getCarbonGrade(totalCarbon);

  // Nutritional Satisfaction (Check if 5 major nutrients are within school lunch targets)
  // Targets: Carbs (55-110g), Protein (15-30g), Fat (12-25g), Calcium (>120mg), Vitamin (>20mg)
  const totalNutrients = (Object.values(selectedItems) as (Ingredient | null)[]).reduce((acc, item) => {
    if (!item) return acc;
    return {
      carbs: acc.carbs + item.nutrients.carbs,
      protein: acc.protein + item.nutrients.protein,
      fat: acc.fat + item.nutrients.fat,
      calcium: acc.calcium + item.nutrients.calcium,
      vitamin: acc.vitamin + item.nutrients.vitamin,
    };
  }, { carbs: 0, protein: 0, fat: 0, calcium: 0, vitamin: 0 });

  const nutritionChecked = {
    carbs: totalNutrients.carbs >= 50 && totalNutrients.carbs <= 120,
    protein: totalNutrients.protein >= 15,
    fat: totalNutrients.fat >= 10 && totalNutrients.fat <= 30,
    calcium: totalNutrients.calcium >= 100,
    vitamin: totalNutrients.vitamin >= 15,
  };

  const nutrientSatisfiedCount = Object.values(nutritionChecked).filter(Boolean).length;

  const isCompletePlate = selectedItems.rice !== null && selectedItems.soup !== null && selectedItems.main !== null;

  // Submit to contest handler
  const handleRecipeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipeTitle || !studentName) {
      alert('식단 이름과 학생 이름을 입력해주세요!');
      return;
    }

    const newRecipe: Recipe = {
      id: `custom-${Date.now()}`,
      title: recipeTitle,
      description: recipeDesc || '학생이 직접 가상 식판으로 설계한 맛있는 친환경 급식 식단입니다.',
      studentName,
      gradeClass,
      ingredients: (Object.values(selectedItems) as (Ingredient | null)[]).filter((item): item is Ingredient => item !== null),
      totalCalories,
      totalCarbon,
      carbonGrade: currentCarbonGrade,
      votes: 0,
      createdAt: new Date().toISOString(),
      isCustom: true
    };

    const updatedRecipes = [newRecipe, ...recipes];
    saveRecipes(updatedRecipes);
    setShowSubmitSuccess(true);
    onAddEcoPoints(100); // Earn 100 Eco-points for submitting!

    // Reset fields
    setRecipeTitle('');
    setRecipeDesc('');
    
    setTimeout(() => {
      setShowSubmitSuccess(false);
    }, 4000);
  };

  // Vote recipe handler
  const handleVote = (recipeId: string) => {
    const updated = recipes.map(rec => {
      if (rec.id === recipeId) {
        const voted = !rec.hasUserVoted;
        return {
          ...rec,
          votes: rec.votes + (voted ? 1 : -1),
          hasUserVoted: voted
        };
      }
      return rec;
    });
    saveRecipes(updated);
    
    // Give feedback point
    const r = recipes.find(rec => rec.id === recipeId);
    if (r && !r.hasUserVoted) {
      onAddEcoPoints(10); // 10 Eco-points for voting
    }
  };

  // Generate copyable text for PBL report
  const handleCopyReport = () => {
    const text = `
[나만의 그린 식판 PBL 학습 보고서]
소속: 부산강동초등학교 ${gradeClass}
작성자: ${studentName || '참가 학생'}
날짜: ${new Date().toLocaleDateString('ko-KR')}

1. 내가 설계한 탄소 저감 식단 정보
--------------------------------------
식단명: ${recipeTitle || '내가 만드는 초록 급식'}
총 칼로리: ${totalCalories} kcal
탄소 배출량: ${totalCarbon} g CO2e (탄소 등급: ${currentCarbonGrade}등급)

2. 식단 구성 식재료
--------------------------------------
- 밥: ${selectedItems.rice?.name || '(없음)'}
- 국: ${selectedItems.soup?.name || '(없음)'}
- 주반찬: ${selectedItems.main?.name || '(없음)'}
- 부반찬: ${selectedItems.side?.name || '(없음)'}
- 디저트: ${selectedItems.dessert?.name || '(없음)'}

3. 영양 균형 및 분석 결과
--------------------------------------
- 탄수화물: ${totalNutrients.carbs.toFixed(1)}g (${nutritionChecked.carbs ? '적정' : '보완 필요'})
- 단백질: ${totalNutrients.protein.toFixed(1)}g (${nutritionChecked.protein ? '적정' : '보완 필요'})
- 지방: ${totalNutrients.fat.toFixed(1)}g (${nutritionChecked.fat ? '적정' : '보완 필요'})
- 칼슘: ${totalNutrients.calcium.toFixed(1)}mg (${nutritionChecked.calcium ? '적정' : '보완 필요'})
- 비타민: ${totalNutrients.vitamin.toFixed(1)}mg (${nutritionChecked.vitamin ? '적정' : '보완 필요'})
* 5대 영양소 중 총 ${nutrientSatisfiedCount}개 요소를 만족했습니다.

4. 탄소 저감 효과 및 기후 변화 실천 소감
--------------------------------------
- 일반 고탄소 식단(사골곰탕 + 소불고기 + 수입망고 조합, 약 6490g CO2e) 대비 탄소 배출량을 약 ${((1 - totalCarbon / 6490) * 100).toFixed(0)}% 감축했습니다!
- 이는 연간 소나무 약 ${((6490 - totalCarbon) / 1000 * 365 / 12).toFixed(1)}그루를 심은 친환경 효과와 같습니다.
- 소감: 학교 급식에서 고기 반찬 대신 콩고기 불고기나 로컬 두부, 제철 야채와 같은 대체 식재료를 조금만 섞어 담아도 엄청난 양의 메탄가스와 이산화탄소를 줄일 수 있다는 것을 배웠습니다. 나부터 학교 급식을 남기지 않고 다 먹어 잔반 탄소까지 함께 줄이는 초록 급식 히어로가 되겠습니다!
    `.trim();

    navigator.clipboard.writeText(text);
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 2000);
  };

  const getCategoryKoreanName = (cat: FoodCategory): string => {
    switch (cat) {
      case 'rice': return '밥류';
      case 'soup': return '국류';
      case 'main': return '주반찬';
      case 'side': return '부반찬';
      case 'dessert': return '디저트';
    }
  };

  const getTrafficLightBg = () => {
    if (totalCarbon === 0) return 'bg-slate-200';
    if (currentCarbonGrade === 'A' || currentCarbonGrade === 'B') return 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]';
    if (currentCarbonGrade === 'C' || currentCarbonGrade === 'D') return 'bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]';
    return 'bg-rose-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]';
  };

  return (
    <div className="space-y-8">
      {/* Introduction Banner */}
      <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
            <Leaf className="w-3.5 h-3.5" />
            <span>나만의 저탄소 건강 급식</span>
          </div>
          <h2 className="text-2xl font-bold font-display text-emerald-950">🍽️ \"나만의 그린 식판\" 시뮬레이터</h2>
          <p className="text-slate-600 text-sm max-w-2xl leading-relaxed">
            가상의 급식 식판에 영양이 풍부한 저탄소 대체육, 우리 고장 로컬 채소, 맛있는 제철 과일을 담아보세요!
            실시간 탄소 발자국 신호등과 5대 영양성분 만족도를 확인하며 완벽한 그린 식단을 설계할 수 있습니다.
          </p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => {
              // Auto-fill an Eco-friendly plate
              setSelectedItems({
                rice: INGREDIENTS.find(i => i.id === 'rice-2')!, // 현미밥
                soup: INGREDIENTS.find(i => i.id === 'soup-1')!, // 시래기국
                main: INGREDIENTS.find(i => i.id === 'main-7')!, // 표고떡갈비
                side: INGREDIENTS.find(i => i.id === 'side-3')!, // 오이무침
                dessert: INGREDIENTS.find(i => i.id === 'dessert-1')!, // 대저토마토
              });
              onAddEcoPoints(20);
            }}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold transition-all shadow-sm cursor-pointer flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>추천 식단 불러오기</span>
          </button>
          <button 
            onClick={() => {
              setSelectedItems({ rice: null, soup: null, main: null, side: null, dessert: null });
            }}
            className="px-3 py-2 bg-white hover:bg-slate-50 text-slate-500 rounded-xl text-sm font-semibold border border-slate-200 transition-all cursor-pointer"
          >
            비우기
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: THE VISUAL MEAL TRAY (식판) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-150 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-800 font-display text-lg flex items-center gap-2">
                <span>🍱 나의 급식 식판</span>
                <span className="text-xs font-normal text-slate-500 font-sans">
                  *드래그하여 담거나 아래 음식 리스트에서 클릭하여 담아보세요!
                </span>
              </h3>
              <div className="flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>실시간 영양 검사 중</span>
              </div>
            </div>

            {/* School lunch steel plate rendering */}
            <div className="relative bg-slate-100 rounded-2xl p-6 md:p-8 border-4 border-slate-300 shadow-inner flex flex-col gap-6 md:gap-8 overflow-hidden">
              
              {/* Metallic highlights */}
              <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-white/30 to-transparent pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-black/5 to-transparent pointer-events-none"></div>

              {/* Top Row: Side Dishes & Dessert Slots */}
              <div className="grid grid-cols-3 gap-4 md:gap-6">
                
                {/* Slot: Side 1 (Kimchi or small side) */}
                <div 
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, 'side')}
                  onClick={() => setActiveTab('side')}
                  className={`relative aspect-square rounded-full border-4 ${
                    activeTab === 'side' ? 'border-emerald-400 bg-emerald-50/40' : 'border-slate-300 bg-slate-200/60'
                  } shadow-inner flex flex-col items-center justify-center cursor-pointer transition-all hover:scale-[1.02]`}
                >
                  <div className="absolute -top-3 px-2 py-0.5 rounded bg-slate-400 text-[10px] text-white font-bold tracking-tight">반찬 1</div>
                  <AnimatePresence mode="wait">
                    {selectedItems.side ? (
                      <motion.div 
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        className="text-center p-2 flex flex-col items-center"
                      >
                        <span className="text-4xl md:text-5xl filter drop-shadow-sm">{selectedItems.side.emoji}</span>
                        <span className="text-xs font-semibold text-slate-700 line-clamp-1 mt-1">{selectedItems.side.name}</span>
                        <button 
                          onClick={(e) => { e.stopPropagation(); removeItem('side'); }}
                          className="absolute -bottom-1 -right-1 p-1 bg-rose-50 rounded-full text-rose-500 border border-rose-200 hover:bg-rose-100 transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </motion.div>
                    ) : (
                      <div className="text-center p-2 flex flex-col items-center text-slate-400">
                        <Plus className="w-5 h-5 text-slate-300 mb-0.5" />
                        <span className="text-[10px] md:text-xs">반찬 선택</span>
                      </div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Slot: Main Dish (Meat/Alternative) */}
                <div 
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, 'main')}
                  onClick={() => setActiveTab('main')}
                  className={`relative aspect-square rounded-full border-4 ${
                    activeTab === 'main' ? 'border-emerald-400 bg-emerald-50/40' : 'border-slate-300 bg-slate-200/60'
                  } shadow-inner flex flex-col items-center justify-center cursor-pointer transition-all hover:scale-[1.02]`}
                >
                  <div className="absolute -top-3 px-2 py-0.5 rounded bg-amber-500 text-[10px] text-white font-bold tracking-tight">주반찬</div>
                  <AnimatePresence mode="wait">
                    {selectedItems.main ? (
                      <motion.div 
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        className="text-center p-2 flex flex-col items-center"
                      >
                        <span className="text-4xl md:text-5xl filter drop-shadow-sm">{selectedItems.main.emoji}</span>
                        <span className="text-xs font-semibold text-slate-700 line-clamp-1 mt-1">{selectedItems.main.name}</span>
                        <div className="absolute top-1 right-2">
                          {selectedItems.main.isAlternative && (
                            <span className="bg-emerald-100 text-emerald-800 text-[9px] px-1.5 py-0.2 rounded-full font-bold">비건</span>
                          )}
                        </div>
                        <button 
                          onClick={(e) => { e.stopPropagation(); removeItem('main'); }}
                          className="absolute -bottom-1 -right-1 p-1 bg-rose-50 rounded-full text-rose-500 border border-rose-200 hover:bg-rose-100 transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </motion.div>
                    ) : (
                      <div className="text-center p-2 flex flex-col items-center text-slate-400">
                        <Plus className="w-5 h-5 text-slate-300 mb-0.5" />
                        <span className="text-[10px] md:text-xs">주반찬 선택</span>
                      </div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Slot: Dessert (Fruit/Beverage) */}
                <div 
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, 'dessert')}
                  onClick={() => setActiveTab('dessert')}
                  className={`relative aspect-square rounded-full border-4 ${
                    activeTab === 'dessert' ? 'border-emerald-400 bg-emerald-50/40' : 'border-slate-300 bg-slate-200/60'
                  } shadow-inner flex flex-col items-center justify-center cursor-pointer transition-all hover:scale-[1.02]`}
                >
                  <div className="absolute -top-3 px-2 py-0.5 rounded bg-rose-400 text-[10px] text-white font-bold tracking-tight">디저트</div>
                  <AnimatePresence mode="wait">
                    {selectedItems.dessert ? (
                      <motion.div 
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        className="text-center p-2 flex flex-col items-center"
                      >
                        <span className="text-4xl md:text-5xl filter drop-shadow-sm">{selectedItems.dessert.emoji}</span>
                        <span className="text-xs font-semibold text-slate-700 line-clamp-1 mt-1">{selectedItems.dessert.name}</span>
                        <button 
                          onClick={(e) => { e.stopPropagation(); removeItem('dessert'); }}
                          className="absolute -bottom-1 -right-1 p-1 bg-rose-50 rounded-full text-rose-500 border border-rose-200 hover:bg-rose-100 transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </motion.div>
                    ) : (
                      <div className="text-center p-2 flex flex-col items-center text-slate-400">
                        <Plus className="w-5 h-5 text-slate-300 mb-0.5" />
                        <span className="text-[10px] md:text-xs">디저트 선택</span>
                      </div>
                    )}
                  </AnimatePresence>
                </div>

              </div>

              {/* Bottom Row: Rice & Soup Slots */}
              <div className="grid grid-cols-2 gap-6 md:gap-10">
                
                {/* Slot: Rice (밥 그릇 - Large) */}
                <div 
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, 'rice')}
                  onClick={() => setActiveTab('rice')}
                  className={`relative h-32 md:h-40 rounded-full border-4 ${
                    activeTab === 'rice' ? 'border-emerald-400 bg-emerald-50/40' : 'border-slate-300 bg-slate-200/60'
                  } shadow-inner flex flex-col items-center justify-center cursor-pointer transition-all hover:scale-[1.01]`}
                >
                  <div className="absolute -top-3 px-3 py-0.5 rounded bg-emerald-500 text-xs text-white font-bold tracking-tight">밥 그릇</div>
                  <AnimatePresence mode="wait">
                    {selectedItems.rice ? (
                      <motion.div 
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        className="text-center p-2 flex flex-col items-center"
                      >
                        <span className="text-5xl md:text-6xl filter drop-shadow-sm">{selectedItems.rice.emoji}</span>
                        <span className="text-sm font-semibold text-slate-700 line-clamp-1 mt-1.5">{selectedItems.rice.name}</span>
                        <button 
                          onClick={(e) => { e.stopPropagation(); removeItem('rice'); }}
                          className="absolute bottom-1 right-4 p-1.5 bg-rose-50 rounded-full text-rose-500 border border-rose-200 hover:bg-rose-100 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </motion.div>
                    ) : (
                      <div className="text-center p-2 flex flex-col items-center text-slate-400">
                        <Plus className="w-6 h-6 text-slate-300 mb-1" />
                        <span className="text-xs font-semibold">맛있는 친환경 밥 선택</span>
                      </div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Slot: Soup (국 그릇 - Large) */}
                <div 
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, 'soup')}
                  onClick={() => setActiveTab('soup')}
                  className={`relative h-32 md:h-40 rounded-full border-4 ${
                    activeTab === 'soup' ? 'border-emerald-400 bg-emerald-50/40' : 'border-slate-300 bg-slate-200/60'
                  } shadow-inner flex flex-col items-center justify-center cursor-pointer transition-all hover:scale-[1.01]`}
                >
                  <div className="absolute -top-3 px-3 py-0.5 rounded bg-sky-500 text-xs text-white font-bold tracking-tight">국 그릇</div>
                  <AnimatePresence mode="wait">
                    {selectedItems.soup ? (
                      <motion.div 
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        className="text-center p-2 flex flex-col items-center"
                      >
                        <span className="text-5xl md:text-6xl filter drop-shadow-sm">{selectedItems.soup.emoji}</span>
                        <span className="text-sm font-semibold text-slate-700 line-clamp-1 mt-1.5">{selectedItems.soup.name}</span>
                        <button 
                          onClick={(e) => { e.stopPropagation(); removeItem('soup'); }}
                          className="absolute bottom-1 right-4 p-1.5 bg-rose-50 rounded-full text-rose-500 border border-rose-200 hover:bg-rose-100 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </motion.div>
                    ) : (
                      <div className="text-center p-2 flex flex-col items-center text-slate-400">
                        <Plus className="w-6 h-6 text-slate-300 mb-1" />
                        <span className="text-xs font-semibold">시원한 저탄소 국 선택</span>
                      </div>
                    )}
                  </AnimatePresence>
                </div>

              </div>

            </div>
            
            {/* Visual warning of missing elements */}
            {!isCompletePlate && (
              <div className="flex items-center gap-2 text-xs bg-amber-50 text-amber-700 px-4 py-2.5 rounded-xl border border-amber-100">
                <AlertCircle className="w-4 h-4 flex-shrink-0 animate-bounce" />
                <span>기본적인 식단을 제출하려면 최소한 <strong>밥, 국, 주반찬</strong>을 식판에 채워주세요!</span>
              </div>
            )}
          </div>

          {/* PBL Report Section */}
          {isCompletePlate && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-900 text-slate-100 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-400">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold font-display text-white text-base">🏫 선도학교 PBL 탐구 보고서 도우미</h4>
                    <p className="text-slate-400 text-xs">학교 수행평가나 교육청 보고용 독창적 탐구 사례를 생성합니다.</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowPblReport(!showPblReport)}
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold transition-all cursor-pointer"
                >
                  {showPblReport ? '보고서 닫기' : '보고서 보기'}
                </button>
              </div>

              {showPblReport && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-4 pt-4 border-t border-slate-800"
                >
                  <div className="bg-slate-950 rounded-xl p-4 text-xs font-mono text-emerald-400 border border-slate-800 leading-relaxed max-h-60 overflow-y-auto">
                    <p className="text-white font-bold mb-2 text-center text-sm border-b border-slate-800 pb-2">나만의 그린 식판 저탄소 탐구 보고서</p>
                    <p>[학생 인적사항] 부산강동초등학교 5학년 1반</p>
                    <p>[식단구성 및 영양성분] {recipeTitle || '미정'} / {totalCalories}kcal</p>
                    <p>[탄소 배출 총량] {totalCarbon}g CO2e ({currentCarbonGrade}등급)</p>
                    <p className="text-emerald-500 mt-2 font-bold">[지구 구하기 성과분석]</p>
                    <p>고탄소 표준 식단(6490g CO2e) 대비 <strong className="text-white underline">{((1 - totalCarbon / 6490) * 100).toFixed(0)}%</strong>의 온실가스를 저감했습니다.</p>
                    <p>이 식단을 매달 1회 실천하는 경우, 연간 약 <strong className="text-white">{((6490 - totalCarbon) * 12 / 1000).toFixed(1)}kg</strong>의 이산화탄소를 감축하여 소나무 약 <strong className="text-white">{((6490 - totalCarbon) / 1000 * 12 * 3).toFixed(1)}</strong>그루를 새롭게 심는 생태 효과를 이끌어냅니다.</p>
                    <p className="text-emerald-500 mt-2 font-bold">[생태 배움 소감]</p>
                    <p>학교 급식에서 소고기와 돼지고기 같은 붉은 육류 대신 대두 단백 대체육, 우리 고장 대저 방울토마토, 시래기 나물 등 식물성 식재료와 로컬 푸드를 선택하는 단순한 행동만으로 온실가스의 주범인 이산화탄소와 메탄 배출을 혁신적으로 억제할 수 있음을 깨달았습니다.</p>
                  </div>
                  <div className="flex gap-2 justify-end">
                    <button 
                      onClick={handleCopyReport}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 border border-slate-700"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copiedReport ? '복사 완료!' : '텍스트 복사하기'}</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

        </div>

        {/* RIGHT COLUMN: REAL-TIME ANALYTICS & INGREDIENT SELECTOR */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Real-time Traffic Lights & Carbon Panel */}
          <div className="bg-white rounded-3xl p-6 border border-slate-150 shadow-sm space-y-5">
            <h3 className="font-bold text-slate-800 font-display text-lg pb-2 border-b border-slate-100 flex items-center gap-2">
              <span>🚦 실시간 영양 & 탄소 신호등</span>
            </h3>

            {/* Overall Score Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Carbon Signal Traffic Light */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-between gap-4">
                <div className="space-y-1.5 flex-1">
                  <span className="text-xs font-bold text-slate-500">탄소 배출 등급</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold font-display text-slate-800">{currentCarbonGrade}</span>
                    <span className="text-sm font-semibold text-slate-600">등급</span>
                  </div>
                  <div className="text-[10px] text-slate-500 leading-tight">
                    {totalCarbon > 0 ? (
                      <>총 <strong>{totalCarbon}g CO2e</strong> 배출<br/>{totalCarbon < 550 ? '🌱 훌륭한 저탄소 식단!' : '⚠️ 탄소가 다소 높아요!'}</>
                    ) : '음식을 올려주세요.'}
                  </div>
                </div>

                {/* PHYSICAL TRAFFIC LIGHT ANIMATION */}
                <div className="w-14 bg-slate-800 rounded-3xl p-2.5 flex flex-col gap-2 items-center border border-slate-700 shadow-md">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs text-white/95 ${
                    totalCarbon > 0 && (currentCarbonGrade === 'A' || currentCarbonGrade === 'B') ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]' : 'bg-slate-700'
                  }`}>초</div>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs text-white/95 ${
                    totalCarbon > 0 && (currentCarbonGrade === 'C' || currentCarbonGrade === 'D') ? 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.8)]' : 'bg-slate-700'
                  }`}>황</div>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs text-white/95 ${
                    totalCarbon > 0 && currentCarbonGrade === 'E' ? 'bg-rose-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]' : 'bg-slate-700'
                  }`}>적</div>
                </div>
              </div>

              {/* Nutrition Signal & Calories */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex flex-col justify-between">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-slate-500">열량 (칼로리)</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold font-display text-slate-800">{totalCalories}</span>
                    <span className="text-sm font-semibold text-slate-600">kcal</span>
                  </div>
                </div>

                {/* Calories Progress Gauge */}
                <div className="mt-2 space-y-1.5">
                  <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        totalCalories === 0 ? 'w-0' :
                        totalCalories < 500 ? 'bg-amber-400 w-1/3' :
                        totalCalories <= 800 ? 'bg-emerald-500 w-2/3' : 'bg-rose-500 w-full'
                      }`}
                      style={{ width: `${Math.min((totalCalories / 900) * 100, 100)}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-[9px] text-slate-400 font-semibold">
                    <span>최소 550kcal</span>
                    <span className="text-emerald-600">권장 (550~750)</span>
                    <span>최대 850kcal</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Nutrients Checklist */}
            <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">학교급식 5대 필수 영양소 충족도</span>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">{nutrientSatisfiedCount} / 5 충족</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                
                {/* Carbs */}
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-slate-100">
                  <div className={`p-0.5 rounded-full ${nutritionChecked.carbs ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-slate-600">탄수화물 ({totalNutrients.carbs.toFixed(0)}g)</span>
                </div>

                {/* Protein */}
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-slate-100">
                  <div className={`p-0.5 rounded-full ${nutritionChecked.protein ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-slate-600">단백질 ({totalNutrients.protein.toFixed(0)}g)</span>
                </div>

                {/* Fat */}
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-slate-100">
                  <div className={`p-0.5 rounded-full ${nutritionChecked.fat ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-slate-600">지방 ({totalNutrients.fat.toFixed(0)}g)</span>
                </div>

                {/* Calcium */}
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-slate-100">
                  <div className={`p-0.5 rounded-full ${nutritionChecked.calcium ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-slate-600">칼슘 ({totalNutrients.calcium.toFixed(0)}mg)</span>
                </div>

                {/* Vitamin C */}
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-slate-100 col-span-2">
                  <div className={`p-0.5 rounded-full ${nutritionChecked.vitamin ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-slate-600">비타민C ({totalNutrients.vitamin.toFixed(0)}mg)</span>
                </div>

              </div>
            </div>

            {/* Environmental Savings Statement */}
            {totalCarbon > 0 && (
              <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100 text-emerald-950 text-xs leading-relaxed space-y-1.5">
                <div className="flex items-center gap-1 font-bold text-emerald-800">
                  <TrendingDown className="w-4 h-4 text-emerald-600" />
                  <span>오늘의 식사로 지구를 구하는 가치</span>
                </div>
                <p>
                  고탄소 식단(쇠고기/수입과일 주 구성, 약 6.5kg CO2e) 대신 이 식단으로 하루를 섭취할 경우, 
                  탄소를 <strong>{((1 - totalCarbon / 6490) * 100).toFixed(0)}%</strong> 감축하고 온실가스 <strong>{((6490 - totalCarbon) / 1000).toFixed(1)}kg</strong>을 아낄 수 있습니다. 
                  이는 약 <strong>{((6490 - totalCarbon) / 1000 * 3).toFixed(1)}평</strong>의 숲을 보존한 기후 영웅의 한 끼입니다!
                </p>
              </div>
            )}
          </div>

          {/* Ingredient Selector / Food Bin */}
          <div className="bg-white rounded-3xl p-6 border border-slate-150 shadow-sm flex-1 flex flex-col min-h-[400px]">
            <h3 className="font-bold text-slate-800 font-display text-lg pb-2 border-b border-slate-100 flex items-center justify-between">
              <span>🌾 친환경 급식 재료 보관소</span>
              <span className="text-xs font-normal text-slate-500">원하는 메뉴를 클릭하여 식판에 채워요!</span>
            </h3>

            {/* Food Categories Selector Tabs */}
            <div className="grid grid-cols-5 gap-1 my-4 bg-slate-100 p-1.5 rounded-2xl">
              {(['rice', 'soup', 'main', 'side', 'dessert'] as FoodCategory[]).map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === cat 
                      ? 'bg-white text-slate-800 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-base">
                      {cat === 'rice' && '🍚'}
                      {cat === 'soup' && '🍲'}
                      {cat === 'main' && '🍗'}
                      {cat === 'side' && '🥗'}
                      {cat === 'dessert' && '🍎'}
                    </div>
                    <div className="scale-90 font-display mt-0.5">{getCategoryKoreanName(cat)}</div>
                  </div>
                </button>
              ))}
            </div>

            {/* Ingredients Cards Grid */}
            <div className="flex-1 overflow-y-auto max-h-[420px] pr-1 space-y-3">
              {INGREDIENTS.filter(item => item.category === activeTab).map(item => {
                const isSelected = selectedItems[activeTab]?.id === item.id;
                
                // Set text styling based on carbon grade
                let gradeBadgeColor = 'bg-slate-100 text-slate-800';
                if (item.carbonGrade === 'A') gradeBadgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-200';
                else if (item.carbonGrade === 'B') gradeBadgeColor = 'bg-emerald-50 text-emerald-700 border-emerald-100';
                else if (item.carbonGrade === 'C') gradeBadgeColor = 'bg-amber-100 text-amber-800 border-amber-200';
                else if (item.carbonGrade === 'D') gradeBadgeColor = 'bg-amber-50 text-amber-700 border-amber-100';
                else gradeBadgeColor = 'bg-rose-100 text-rose-800 border-rose-200';

                return (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, item)}
                    onClick={() => placeItem(item)}
                    className={`group relative p-3 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-4 hover:scale-[1.01] ${
                      isSelected 
                        ? 'border-emerald-500 bg-emerald-50/50 shadow-xs' 
                        : 'border-slate-150 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <span className="text-4xl filter drop-shadow-xs group-hover:animate-bounce flex-shrink-0 select-none">
                      {item.emoji}
                    </span>

                    <div className="flex-1 space-y-1.5 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h4 className="font-bold text-slate-800 text-sm truncate">{item.name}</h4>
                        {item.isLocal && (
                          <span className="bg-sky-50 text-sky-700 text-[10px] px-1.5 py-0.2 rounded-md font-extrabold border border-sky-100">로컬</span>
                        )}
                        {item.isAlternative && (
                          <span className="bg-emerald-50 text-emerald-700 text-[10px] px-1.5 py-0.2 rounded-md font-extrabold border border-emerald-100">대체육/비건</span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-1">{item.description}</p>
                      
                      <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400">
                        <span>{item.calories} kcal</span>
                        <span className="w-1 h-1 rounded-full bg-slate-200"></span>
                        <span className="flex items-center gap-0.5 text-slate-500">
                          탄소: {item.carbonEmission}g CO2
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 flex-shrink-0">
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${gradeBadgeColor}`}>
                        {item.carbonGrade}등급
                      </span>
                      {isSelected && (
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-100/50 px-2 py-0.5 rounded-md flex items-center gap-0.5">
                          <Check className="w-3 h-3" />
                          <span>식판에 올림</span>
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>

      {/* Recipe Submission Form */}
      {isCompletePlate && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-6 border border-slate-150 shadow-sm space-y-6"
        >
          <div className="flex items-center gap-2">
            <div className="p-2.5 bg-emerald-100 rounded-xl text-emerald-700">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 font-display text-lg">💡 '이달의 학생 레시피' 공모전 제출하기</h3>
              <p className="text-slate-500 text-xs">내가 설계한 나만의 친환경 급식을 제출하여 전교생 투표 대상에 등록해 보세요!</p>
            </div>
          </div>

          <form onSubmit={handleRecipeSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-3 space-y-2">
              <label className="text-xs font-bold text-slate-600">소속 학급</label>
              <select 
                value={gradeClass} 
                onChange={(e) => setGradeClass(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-emerald-500 text-slate-700 font-semibold"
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

            <div className="md:col-span-3 space-y-2">
              <label className="text-xs font-bold text-slate-600">작성자 학생 이름</label>
              <input 
                type="text" 
                placeholder="예: 김지구" 
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-emerald-500 text-slate-700 font-semibold"
                required
              />
            </div>

            <div className="md:col-span-6 space-y-2">
              <label className="text-xs font-bold text-slate-600">우리 식단 어필링 한마디 (식단 제목)</label>
              <input 
                type="text" 
                placeholder="예: 영양 만점 수제 참나무 표고 떡갈비 런치!" 
                value={recipeTitle}
                onChange={(e) => setRecipeTitle(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-emerald-500 text-slate-700 font-semibold"
                required
              />
            </div>

            <div className="md:col-span-9 space-y-2">
              <label className="text-xs font-bold text-slate-600">식단에 관한 설명과 다짐 (선택)</label>
              <textarea 
                placeholder="예: 고기 떡갈비만큼 쫄깃한 표고버섯을 넣고, 맛있는 대저 토마토를 곁들였습니다. 탄소를 무려 85%나 줄일 수 있어요!" 
                value={recipeDesc}
                onChange={(e) => setRecipeDesc(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-sm focus:outline-emerald-500 text-slate-700 font-semibold h-10 resize-none"
              />
            </div>

            <div className="md:col-span-3">
              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold transition-all shadow-sm cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>공모전 응모하기 (+100p)</span>
              </button>
            </div>
          </form>

          {/* Success Notification */}
          <AnimatePresence>
            {showSubmitSuccess && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-4 flex items-center gap-3 text-sm"
              >
                <Sparkles className="w-5 h-5 text-emerald-500 flex-shrink-0 animate-spin" />
                <div>
                  <span className="font-bold">와! 성실하게 참가를 완료했습니다! 🎉</span><br/>
                  학생님의 멋진 저탄소 급식 레시피가 아래 전교생 투표 게시판에 실시간으로 등록되었습니다. 
                  우수 식단으로 뽑히면 영양교사 선생님이 <strong>실제 급식('학생 설계 급식의 날')</strong> 메뉴로 구현해 주십니다! 
                  (환경 리워드 100포인트를 적립했습니다.)
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Recipe Contest Board - Voting Area */}
      <div className="bg-white rounded-3xl p-6 border border-slate-150 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <h3 className="font-bold text-slate-800 font-display text-lg flex items-center gap-2">
              <span>🗳️ 전교생 '이달의 레시피' 투표 게시판</span>
              <span className="bg-rose-100 text-rose-800 text-[10px] px-2 py-0.5 rounded-full font-bold">인기 급식 선정 중</span>
            </h3>
            <p className="text-slate-500 text-xs">친구들이 설계한 기발하고 맛있는 저탄소 건강 급식을 둘러보고 마음에 드는 식단에 투표하세요!</p>
          </div>
          <div className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl">
            총 등록 수: <strong className="text-slate-800">{recipes.length}</strong>개 식단
          </div>
        </div>

        {/* Recipe Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map(recipe => (
            <div 
              key={recipe.id}
              className={`bg-slate-50 rounded-2xl p-5 border flex flex-col justify-between gap-4 transition-all hover:shadow-xs relative overflow-hidden ${
                recipe.isCustom ? 'border-emerald-200 shadow-[0_4px_15px_rgba(16,185,129,0.04)] bg-emerald-50/10' : 'border-slate-150'
              }`}
            >
              {recipe.isCustom && (
                <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-bl-lg">
                  NEW 내 응모작
                </div>
              )}

              {/* Card Header */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="text-slate-700 bg-slate-200/60 px-2 py-0.5 rounded-md">{recipe.gradeClass}</span>
                  <span>{recipe.studentName} 학생</span>
                </div>
                <h4 className="font-extrabold text-slate-800 text-sm line-clamp-1">{recipe.title}</h4>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed min-h-[32px]">{recipe.description}</p>
              </div>

              {/* Virtual Tray Mini representation */}
              <div className="bg-white rounded-xl p-3 border border-slate-200 flex justify-center items-center gap-2.5">
                {recipe.ingredients.map((ing, idx) => (
                  <div key={idx} className="relative group/mini cursor-help">
                    <span className="text-2xl filter drop-shadow-sm">{ing.emoji}</span>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover/mini:block bg-slate-800 text-white text-[9px] rounded px-2 py-1 whitespace-nowrap z-30 font-bold">
                      {ing.name} ({ing.carbonGrade}급)
                    </div>
                  </div>
                ))}
              </div>

              {/* Metrics & Voting Action */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-150 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-1 font-bold text-slate-600">
                    <span>🔥 {recipe.totalCalories} kcal</span>
                    <span className="text-slate-300">|</span>
                    <span className={`px-1.5 py-0.1 text-[10px] rounded-md ${
                      recipe.carbonGrade === 'A' || recipe.carbonGrade === 'B' 
                        ? 'text-emerald-700 bg-emerald-50 font-bold' 
                        : 'text-slate-600 bg-slate-100 font-medium'
                    }`}>
                      탄소: {recipe.carbonGrade}등급 ({recipe.totalCarbon}g)
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleVote(recipe.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 border ${
                    recipe.hasUserVoted 
                      ? 'bg-rose-50 border-rose-200 text-rose-600 hover:bg-rose-100' 
                      : 'bg-white border-slate-200 hover:border-slate-300 text-slate-600'
                  }`}
                >
                  <ThumbsUp className={`w-3.5 h-3.5 ${recipe.hasUserVoted ? 'fill-rose-500 stroke-rose-600' : ''}`} />
                  <span>{recipe.votes}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
