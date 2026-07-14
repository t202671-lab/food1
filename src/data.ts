import { Ingredient, Farm, Recipe } from './types';

export const INGREDIENTS: Ingredient[] = [
  // 1. 밥류 (Rice)
  {
    id: 'rice-1',
    name: '무농약 친환경 쌀밥',
    category: 'rice',
    emoji: '🍚',
    calories: 320,
    carbonEmission: 110,
    carbonGrade: 'A',
    nutrients: { carbs: 72, protein: 6, fat: 0.5, calcium: 10, vitamin: 0 },
    isAlternative: false,
    isLocal: true,
    description: '김포 친환경 농가에서 우렁이 농법으로 키운 무농약 쌀밥입니다.'
  },
  {
    id: 'rice-2',
    name: '무농약 발아현미밥',
    category: 'rice',
    emoji: '🌾',
    calories: 310,
    carbonEmission: 100,
    carbonGrade: 'A',
    nutrients: { carbs: 68, protein: 7, fat: 1.2, calcium: 15, vitamin: 0.5 },
    isAlternative: true,
    isLocal: true,
    description: '영양이 싹터 식이섬유와 가바(GABA) 성분이 풍부한 현미밥입니다.'
  },
  {
    id: 'rice-3',
    name: '로컬 찰보리밥',
    category: 'rice',
    emoji: '🥣',
    calories: 305,
    carbonEmission: 95,
    carbonGrade: 'A',
    nutrients: { carbs: 67, protein: 6.5, fat: 0.8, calcium: 18, vitamin: 0.2 },
    isAlternative: false,
    isLocal: true,
    description: '우리 지역에서 자란 보리를 섞어 톡톡 튀는 식감과 구수한 맛이 일품입니다.'
  },
  {
    id: 'rice-4',
    name: '곤약 다이어트 혼합밥',
    category: 'rice',
    emoji: '🍙',
    calories: 160,
    carbonEmission: 90,
    carbonGrade: 'A',
    nutrients: { carbs: 35, protein: 3, fat: 0.3, calcium: 12, vitamin: 0 },
    isAlternative: true,
    isLocal: false,
    description: '곤약과 쌀을 최상의 배합으로 섞어 칼로리와 부하를 줄인 저탄소 밥입니다.'
  },

  // 2. 국류 (Soup)
  {
    id: 'soup-1',
    name: '구수한 시래기된장국',
    category: 'soup',
    emoji: '🍲',
    calories: 75,
    carbonEmission: 55,
    carbonGrade: 'A',
    nutrients: { carbs: 12, protein: 4, fat: 1.5, calcium: 65, vitamin: 4 },
    isAlternative: true,
    isLocal: true,
    description: '말린 무청 시래기를 듬뿍 넣어 비타민C와 칼슘이 풍부하고 소화가 잘 됩니다.'
  },
  {
    id: 'soup-2',
    name: '얼큰한 두부만두국',
    category: 'soup',
    emoji: '🥟',
    calories: 145,
    carbonEmission: 180,
    carbonGrade: 'B',
    nutrients: { carbs: 22, protein: 7.5, fat: 3.5, calcium: 40, vitamin: 1.2 },
    isAlternative: false,
    isLocal: true,
    description: '국산 두부와 우리 밀로 만든 야채 만두를 넣은 맑고 시원한 만둣국입니다.'
  },
  {
    id: 'soup-3',
    name: '뜨끈한 사골곰탕',
    category: 'soup',
    emoji: '🍖',
    calories: 250,
    carbonEmission: 1350,
    carbonGrade: 'E',
    nutrients: { carbs: 2, protein: 18, fat: 19, calcium: 25, vitamin: 0 },
    isAlternative: false,
    isLocal: false,
    description: '소뼈를 고아 깊은 맛을 냈으나, 쇠고기 축산 과정에서 매우 많은 탄소가 배출됩니다.'
  },
  {
    id: 'soup-4',
    name: '얼큰한 쇠고기육개장',
    category: 'soup',
    emoji: '🌶️',
    calories: 210,
    carbonEmission: 980,
    carbonGrade: 'E',
    nutrients: { carbs: 8, protein: 14, fat: 13, calcium: 30, vitamin: 2 },
    isAlternative: false,
    isLocal: false,
    description: '쇠고기와 고사리를 넣은 얼큰한 국물 요리로, 소 사육 시 발생하는 메탄가스로 탄소 발자국이 큽니다.'
  },
  {
    id: 'soup-5',
    name: '맑은 어묵 무국',
    category: 'soup',
    emoji: '🍥',
    calories: 95,
    carbonEmission: 260,
    carbonGrade: 'C',
    nutrients: { carbs: 9, protein: 6, fat: 2.5, calcium: 35, vitamin: 3 },
    isAlternative: false,
    isLocal: false,
    description: '시원한 가을무와 담백한 어묵을 끓여 든든하고 따뜻하게 먹는 국입니다.'
  },

  // 3. 주반찬 (Main Dishes - Protein focused)
  {
    id: 'main-1',
    name: '매콤 달콤 제육볶음',
    category: 'main',
    emoji: '🐷',
    calories: 340,
    carbonEmission: 1650,
    carbonGrade: 'D',
    nutrients: { carbs: 12, protein: 24, fat: 21, calcium: 20, vitamin: 1.5 },
    isAlternative: false,
    isLocal: false,
    description: '돼지고기를 매콤하게 볶아 낸 급식 대표 반찬이나, 한돈 육류 소비로 탄소가 다소 높습니다.'
  },
  {
    id: 'main-2',
    name: '고소한 한우 소불고기',
    category: 'main',
    emoji: '🐮',
    calories: 380,
    carbonEmission: 4200,
    carbonGrade: 'E',
    nutrients: { carbs: 14, protein: 26, fat: 24, calcium: 18, vitamin: 0.5 },
    isAlternative: false,
    isLocal: false,
    description: '달콤 짭조름한 한국의 대표 불고기이지만, 쇠고기는 육류 중 탄소 배출량이 가장 높습니다(A등급의 40배!).'
  },
  {
    id: 'main-3',
    name: '바삭한 치킨가스',
    category: 'main',
    emoji: '🐔',
    calories: 310,
    carbonEmission: 720,
    carbonGrade: 'C',
    nutrients: { carbs: 18, protein: 20, fat: 16, calcium: 15, vitamin: 0.8 },
    isAlternative: false,
    isLocal: false,
    description: '국산 닭가슴살을 바삭하게 튀겼습니다. 가금류는 돼지나 소에 비해 탄소 발자국이 상대적으로 적습니다.'
  },
  {
    id: 'main-4',
    name: '대체육 고소한 콩고기 불고기',
    category: 'main',
    emoji: '🌱',
    calories: 185,
    carbonEmission: 140,
    carbonGrade: 'A',
    nutrients: { carbs: 16, protein: 18, fat: 4.5, calcium: 55, vitamin: 2 },
    isAlternative: true,
    isLocal: false,
    description: '대두 단백으로 고기 식감을 100% 재현해 영양은 높이고 탄소는 쇠고기 대비 30분의 1로 줄인 혁신 메뉴입니다!'
  },
  {
    id: 'main-5',
    name: '저탄소 양념 두부조림',
    category: 'main',
    emoji: '⬜',
    calories: 120,
    carbonEmission: 75,
    carbonGrade: 'A',
    nutrients: { carbs: 6, protein: 12, fat: 5, calcium: 110, vitamin: 1 },
    isAlternative: true,
    isLocal: true,
    description: '국산 콩 두부를 살짝 구워 특제 소스로 조려내 단백질과 칼슘이 뛰어난 최고의 저탄소 식단입니다.'
  },
  {
    id: 'main-6',
    name: '영양 가득 달걀말이',
    category: 'main',
    emoji: '🍳',
    calories: 130,
    carbonEmission: 230,
    carbonGrade: 'B',
    nutrients: { carbs: 2, protein: 11, fat: 9, calcium: 45, vitamin: 1.1 },
    isAlternative: false,
    isLocal: true,
    description: '우리 지역 농가에서 생산된 무항생제 계란을 겹겹이 말아낸 남녀노소 인기 반찬입니다.'
  },
  {
    id: 'main-7',
    name: '쫄깃한 표고버섯 떡갈비',
    category: 'main',
    emoji: '🍄',
    calories: 165,
    carbonEmission: 120,
    carbonGrade: 'A',
    nutrients: { carbs: 15, protein: 10, fat: 4, calcium: 30, vitamin: 3.5 },
    isAlternative: true,
    isLocal: true,
    description: '밀양 참나무 표고버섯과 식물성 단백질을 다져 넣어 숯불 맛을 낸 영양 만점 친환경 수제 떡갈비입니다.'
  },
  {
    id: 'main-8',
    name: '고소한 고갈비 구이',
    category: 'main',
    emoji: '🐟',
    calories: 220,
    carbonEmission: 320,
    carbonGrade: 'C',
    nutrients: { carbs: 0, protein: 21, fat: 14, calcium: 80, vitamin: 1.5 },
    isAlternative: false,
    isLocal: false,
    description: '오메가-3 지방산이 풍부한 통통한 고등어구이로 해산물은 육류보다 탄소 발자국이 낮습니다.'
  },

  // 4. 부반찬 (Side Dishes - Veggies/Fiber focused)
  {
    id: 'side-1',
    name: '친환경 배추김치',
    category: 'side',
    emoji: '🥬',
    calories: 25,
    carbonEmission: 35,
    carbonGrade: 'A',
    nutrients: { carbs: 4.5, protein: 1.5, fat: 0.2, calcium: 28, vitamin: 12 },
    isAlternative: false,
    isLocal: true,
    description: '국산 유기농 배추와 우리 고춧가루로 정성껏 담가 유산균과 비타민C가 가득합니다.'
  },
  {
    id: 'side-2',
    name: '아삭아삭 콩나물무침',
    category: 'side',
    emoji: '🌱',
    calories: 30,
    carbonEmission: 25,
    carbonGrade: 'A',
    nutrients: { carbs: 3, protein: 2.8, fat: 0.5, calcium: 24, vitamin: 6 },
    isAlternative: false,
    isLocal: true,
    description: '국산 유기농 콩나물을 살짝 데쳐 참기름과 깨소금으로 고소하게 무친 아삭한 반찬입니다.'
  },
  {
    id: 'side-3',
    name: '새콤달콤 오이무침',
    category: 'side',
    emoji: '🥒',
    calories: 20,
    carbonEmission: 20,
    carbonGrade: 'A',
    nutrients: { carbs: 3.5, protein: 0.8, fat: 0.1, calcium: 15, vitamin: 9 },
    isAlternative: false,
    isLocal: true,
    description: '창원 로컬 농가에서 아침에 갓 수확한 오이로 새콤달콤하게 무쳐 수분과 비타민이 넘칩니다.'
  },
  {
    id: 'side-4',
    name: '부드러운 시금치나물',
    category: 'side',
    emoji: '🌿',
    calories: 28,
    carbonEmission: 22,
    carbonGrade: 'A',
    nutrients: { carbs: 3.1, protein: 2.2, fat: 0.4, calcium: 40, vitamin: 18 },
    isAlternative: false,
    isLocal: true,
    description: '뽀빠이가 사랑하는 시금치를 마늘과 들기름으로 무쳐 철분과 칼슘, 엽산이 훌륭합니다.'
  },
  {
    id: 'side-5',
    name: '달콤한 로컬 감자조림',
    category: 'side',
    emoji: '🥔',
    calories: 85,
    carbonEmission: 40,
    carbonGrade: 'A',
    nutrients: { carbs: 18, protein: 1.8, fat: 0.2, calcium: 10, vitamin: 14 },
    isAlternative: false,
    isLocal: true,
    description: '우리 고장에서 생산한 포슬포슬한 감자를 달콤 짭조름하게 조려낸 포만감 가득한 한 그릇입니다.'
  },

  // 5. 디저트 (Dessert / Fruits)
  {
    id: 'dessert-1',
    name: '대저 친환경 방울토마토',
    category: 'dessert',
    emoji: '🍅',
    calories: 30,
    carbonEmission: 12,
    carbonGrade: 'A',
    nutrients: { carbs: 6, protein: 1, fat: 0.1, calcium: 12, vitamin: 22 },
    isAlternative: false,
    isLocal: true,
    description: '학교 바로 옆인 부산 강서구 대저동 친환경 농가에서 갓 따온 신선하고 달콤한 특산물 토마토입니다!'
  },
  {
    id: 'dessert-2',
    name: '제주 유기농 감귤',
    category: 'dessert',
    emoji: '🍊',
    calories: 45,
    carbonEmission: 42,
    carbonGrade: 'A',
    nutrients: { carbs: 10, protein: 0.8, fat: 0.1, calcium: 18, vitamin: 35 },
    isAlternative: false,
    isLocal: true,
    description: '제주의 맑은 바람을 머금고 농약 없이 키워 비타민C 보물상자라 불리는 유기농 귤입니다.'
  },
  {
    id: 'dessert-3',
    name: '수입산 항공 직송 골드망고',
    category: 'dessert',
    emoji: '🥭',
    calories: 90,
    carbonEmission: 940,
    carbonGrade: 'E',
    nutrients: { carbs: 22, protein: 0.6, fat: 0.2, calcium: 8, vitamin: 28 },
    isAlternative: false,
    isLocal: false,
    description: '달콤하지만 동남아시아에서 비행기를 타고 급하게 날아와, 엄청난 푸드 마일리지와 탄소를 배출한 망고입니다.'
  },
  {
    id: 'dessert-4',
    name: '우리 동네 가을 제철 사과',
    category: 'dessert',
    emoji: '🍎',
    calories: 55,
    carbonEmission: 18,
    carbonGrade: 'A',
    nutrients: { carbs: 13.5, protein: 0.3, fat: 0.1, calcium: 8, vitamin: 8 },
    isAlternative: false,
    isLocal: true,
    description: '가을 햇살을 가득 받고 자라 아삭아삭 씹는 재미와 식이섬유 펙틴이 가득한 영양 사과입니다.'
  },
  {
    id: 'dessert-5',
    name: '달콤한 살얼음 감혜 식혜',
    category: 'dessert',
    emoji: '🥤',
    calories: 120,
    carbonEmission: 50,
    carbonGrade: 'A',
    nutrients: { carbs: 29, protein: 0.5, fat: 0.1, calcium: 6, vitamin: 0 },
    isAlternative: false,
    isLocal: true,
    description: '우리 로컬 쌀과 엿기름을 발효하여 만든 한국 전통 디저트로 깔끔하게 급식을 마무리합니다.'
  },
  {
    id: 'dessert-6',
    name: '열대 우림 바나나',
    category: 'dessert',
    emoji: '🍌',
    calories: 80,
    carbonEmission: 280,
    carbonGrade: 'C',
    nutrients: { carbs: 20, protein: 1, fat: 0.2, calcium: 6, vitamin: 10 },
    isAlternative: false,
    isLocal: false,
    description: '에콰도르에서 선박으로 운송해 오는 수입산 과일로 국산 제철 과일에 비해 운송 탄소가 추가 발생합니다.'
  }
];

export const FARMS: Farm[] = [
  {
    id: 'farm-1',
    name: '부산 대저 친환경 토마토 농장',
    producer: '김강동 농부님',
    location: '부산광역시 강서구 대저동',
    item: '대저 친환경 방울토마토',
    emoji: '🍅',
    mileage: 3, // 부산강동초에서 단 3km!
    message: '낙동강 하구의 비옥한 점토질 땅과 바다바람 덕분에 짭짤하고 속이 꽉 찬 친환경 방울토마토란다! 너희 학교 바로 옆에서 자라 더 건강하고 신선하지. 남김없이 맛있게 먹어주려무나!',
    carbonSaving: 2.1,
    coords: { x: 74, y: 78 } // Gyeongsang / Busan
  },
  {
    id: 'farm-2',
    name: '김포 들녘 우렁이 미가(米家)',
    producer: '이민우 농부님',
    location: '경기도 김포시 통진읍',
    item: '무농약 친환경 쌀',
    emoji: '🍚',
    mileage: 340,
    message: '안녕 강동초 친구들! 제초제(풀 죽이는 약) 대신 논에 조그만 우렁이를 가득 풀어 풀을 먹여 자란 무농약 쌀이란다. 매일 쌀밥을 든든히 먹고 운동장에서 신나게 뛰어노는 튼튼한 어린이가 되렴!',
    carbonSaving: 1.8,
    coords: { x: 34, y: 24 } // Gyeonggi / Gimpo
  },
  {
    id: 'farm-3',
    name: '제주 애월 오름 감귤 농원',
    producer: '한정원 농부님',
    location: '제주특별자치도 제주시 애월읍',
    item: '제주 유기농 친환경 감귤',
    emoji: '🍊',
    mileage: 290,
    message: '한라산 아래 맑은 바람과 뜨거운 태양이 키워낸 오리지널 감귤이야. 화학 비료를 일절 쓰지 않아 무당벌레와 지렁이가 친구하며 함께 일군 유기농 과일이지. 감기 예방에 직효란다!',
    carbonSaving: 2.5,
    coords: { x: 28, y: 92 } // Jeju
  },
  {
    id: 'farm-4',
    name: '밀양 단장면 표고 영농조합',
    producer: '박태경 농부님',
    location: '경상남도 밀양시 단장면',
    item: '밀양 친환경 참나무 표고버섯',
    emoji: '🍄',
    mileage: 45,
    message: '참나무 원목에 버섯 균을 심어 깊은 산속에서 자연 이슬을 먹이며 기른 전통 표고버섯이야. 영양교사 선생님이 요리해 주신 고소한 표고 반찬은 고기보다 더 쫄깃하고 맛이 일품이란다!',
    carbonSaving: 1.3,
    coords: { x: 69, y: 69 } // Miryang
  },
  {
    id: 'farm-5',
    name: '창원 아삭 로컬 하우스',
    producer: '최성호 농부님',
    location: '경상남도 창원시 의창구',
    item: '창원 유기농 파프리카 & 오이',
    emoji: '🥒',
    mileage: 35,
    message: '벌들이 하우스를 날아다니며 자연 수분하고, 나쁜 해충은 천적 곤충을 풀어 물리치는 친환경 벌레 퇴치 공법으로 키운 야채야. 씻어서 그냥 아작아작 씹어도 단맛이 날 정도로 건강하단다!',
    carbonSaving: 1.6,
    coords: { x: 61, y: 74 } // Changwon
  }
];

export const INITIAL_RECIPES: Recipe[] = [
  {
    id: 'rec-1',
    title: '지구를 구하는 초록 채식 식단',
    description: '육류 대신 고소한 콩고기 불고기와 시래기된장국을 조합하여 단백질과 식이섬유를 완벽하게 챙기고 탄소 배출량을 최고 수준(A등급)으로 낮춘 모범 건강 식단입니다.',
    studentName: '강초록',
    gradeClass: '5학년 2반',
    ingredients: [
      INGREDIENTS.find(i => i.id === 'rice-2')!, // 발아현미밥 (A)
      INGREDIENTS.find(i => i.id === 'soup-1')!, // 시래기된장국 (A)
      INGREDIENTS.find(i => i.id === 'main-4')!, // 콩고기 불고기 (A)
      INGREDIENTS.find(i => i.id === 'side-1')!, // 배추김치 (A)
      INGREDIENTS.find(i => i.id === 'dessert-1')! // 대저 방울토마토 (A)
    ],
    totalCalories: 590,
    totalCarbon: 317,
    carbonGrade: 'A',
    votes: 45,
    createdAt: '2026-07-10T14:30:00Z'
  },
  {
    id: 'rec-2',
    title: '영양 만점 수제 떡갈비 로컬 런치',
    description: '밀양 참나무 표고버섯 떡갈비를 주반찬으로 하고 시원한 배추된장국과 우리 동네 대저 토마토를 디저트로 배치한 로컬 식재료 듬뿍 단백질 식단입니다.',
    studentName: '김민준',
    gradeClass: '6학년 1반',
    ingredients: [
      INGREDIENTS.find(i => i.id === 'rice-3')!, // 로컬 보리밥 (A)
      INGREDIENTS.find(i => i.id === 'soup-2')!, // 두부만두국 (B)
      INGREDIENTS.find(i => i.id === 'main-7')!, // 표고버섯 떡갈비 (A)
      INGREDIENTS.find(i => i.id === 'side-3')!, // 오이무침 (A)
      INGREDIENTS.find(i => i.id === 'dessert-4')! // 제철 사과 (A)
    ],
    totalCalories: 690,
    totalCarbon: 333,
    carbonGrade: 'A',
    votes: 38,
    createdAt: '2026-07-12T09:15:00Z'
  },
  {
    id: 'rec-3',
    title: '바다 향기 가득 저탄소 식단',
    description: '오메가-3와 단백질이 가득한 고등어구이를 배치하고 식이섬유 듬뿍 시금치나물과 보리밥을 곁들인 전통 한식 저탄소 건강 급식 식단입니다.',
    studentName: '이하은',
    gradeClass: '4학년 3반',
    ingredients: [
      INGREDIENTS.find(i => i.id === 'rice-3')!, // 로컬 보리밥 (A)
      INGREDIENTS.find(i => i.id === 'soup-1')!, // 시래기된장국 (A)
      INGREDIENTS.find(i => i.id === 'main-8')!, // 고등어구이 (C)
      INGREDIENTS.find(i => i.id === 'side-4')!, // 시금치나물 (A)
      INGREDIENTS.find(i => i.id === 'dessert-2')! // 감귤 (A)
    ],
    totalCalories: 673,
    totalCarbon: 514,
    carbonGrade: 'B',
    votes: 29,
    createdAt: '2026-07-13T11:20:00Z'
  }
];

export const INITIAL_POSTCARDS = [
  {
    id: 'card-1',
    farmId: 'farm-1',
    farmName: '부산 대저 친환경 토마토 농장',
    producer: '김강동 농부님',
    studentName: '윤지민',
    gradeClass: '3학년 1반',
    content: '농부님! 급식에서 나오는 방울토마토가 진짜 새콤하고 설탕 뿌린 것처럼 엄청 달고 맛있어요! 우리 학교 바로 옆 대저동에서 친환경으로 길러 주셔서 감사해요. 남김없이 쏙 다 먹고 튼튼하게 자랄게요!',
    theme: 'bg-green-50 text-green-800 border-green-200',
    createdAt: '2026-07-13T10:05:00Z'
  },
  {
    id: 'card-2',
    farmId: 'farm-2',
    farmName: '김포 들녘 우렁이 미가(米家)',
    producer: '이민우 농부님',
    studentName: '박건우',
    gradeClass: '5학년 3반',
    content: '안녕히 주무셨어요 이민우 농부님! 우렁이가 풀을 갉아먹으면서 쌀을 지켰다는 이야기를 과학 시간에 배우고 오늘 급식 밥을 먹으니 훨씬 맛있고 고소하게 느껴졌어요. 건강한 쌀을 보내주셔서 감사합니다!',
    theme: 'bg-amber-50 text-amber-800 border-amber-200',
    createdAt: '2026-07-12T15:40:00Z'
  }
];
