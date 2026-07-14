export type FoodCategory = 'rice' | 'soup' | 'main' | 'side' | 'dessert';

export interface NutrientInfo {
  carbs: number; // 탄수화물 (g)
  protein: number; // 단백질 (g)
  fat: number; // 지방 (g)
  calcium: number; // 칼슘 (mg)
  vitamin: number; // 비타민 (mg)
}

export interface Ingredient {
  id: string;
  name: string;
  category: FoodCategory;
  emoji: string;
  calories: number; // kcal
  carbonEmission: number; // g CO2e per serving
  carbonGrade: 'A' | 'B' | 'C' | 'D' | 'E';
  nutrients: NutrientInfo;
  isAlternative: boolean; // 대체육/비건 푸드 여부
  isLocal: boolean; // 로컬 식재료 여부
  description: string;
}

export interface Farm {
  id: string;
  name: string;
  producer: string;
  location: string;
  item: string;
  emoji: string;
  mileage: number; // km
  message: string;
  carbonSaving: number; // kg CO2e saved vs imported
  coords: { x: number; y: number }; // Percentage coords on custom Korea map
}

export interface Postcard {
  id: string;
  farmId: string;
  farmName: string;
  producer: string;
  studentName: string;
  gradeClass: string;
  content: string;
  theme: string; // Tailwind background style
  createdAt: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  studentName: string;
  gradeClass: string;
  ingredients: Ingredient[];
  totalCalories: number;
  totalCarbon: number;
  carbonGrade: 'A' | 'B' | 'C' | 'D' | 'E';
  votes: number;
  hasUserVoted?: boolean;
  createdAt: string;
  isCustom?: boolean;
}

export interface BingoItem {
  id: string;
  name: string;
  emoji: string;
  isCleared: boolean;
}
