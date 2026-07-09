import React, { createContext, useContext, useState, useEffect } from 'react';
import { dbService } from '../db/indexedDbService';
import type { 
  WeightRecord, 
  MeasurementRecord, 
  WorkoutHistoryRecord, 
  DailyStatsRecord, 
  Achievement,
  FoodLogRecord,
  CustomFoodRecord
} from '../db/indexedDbService';

export interface UserProfile {
  age: number;
  gender: string;
  height: number; // cm
  currentWeight: number; // kg
  goalWeight: number; // kg
  bmi: number;
}

interface AppContextType {
  userProfile: UserProfile;
  currentScreen: 'home' | 'workout' | 'diet' | 'exercises' | 'progress' | 'calendar' | 'settings';
  setCurrentScreen: (screen: 'home' | 'workout' | 'diet' | 'exercises' | 'progress' | 'calendar' | 'settings') => void;
  
  // History lists
  weightHistory: WeightRecord[];
  measurementsHistory: MeasurementRecord[];
  workoutHistory: WorkoutHistoryRecord[];
  dailyStatsList: DailyStatsRecord[];
  achievements: Achievement[];
  
  // Diet Specific Lists
  foodLogs: FoodLogRecord[];
  customFoods: CustomFoodRecord[];
  calorieTarget: number;
  
  // Today's Stats & Checklist
  todayDate: string;
  todayStats: DailyStatsRecord;
  updateTodaySteps: (steps: number) => Promise<void>;
  toggleTodayChecklist: (key: 'badmintonCompleted' | 'strengthCompleted' | 'hiitCompleted' | 'stepsCompleted' | 'stretchingCompleted') => Promise<void>;
  
  // Today's Calorie Balances
  todayCalorieIntake: number;
  todayProteinIntake: number;
  todayCarbsIntake: number;
  todayFatIntake: number;
  
  todayBurnedBadminton: number;
  todayBurnedStrength: number;
  todayBurnedHiit: number;
  todayBurnedSteps: number;
  todayBurnedTotal: number;
  
  // Database Operations
  addWeightLog: (weight: number) => Promise<void>;
  addMeasurementLog: (waist: number, chest: number, hip: number, neck: number) => Promise<void>;
  completeWorkout: (type: 'badminton' | 'strength' | 'hiit', duration: number, calories: number, completedExercises?: any[]) => Promise<void>;
  
  // Diet Operations
  logFoodMeal: (name: string, items: any[], cals: number, prot: number, carbs: number, fat: number) => Promise<void>;
  deleteFoodMeal: (id: number) => Promise<void>;
  addCustomFood: (name: string, category: 'vegetable' | 'meat', calories: number, protein: number, carbs: number, fat: number) => Promise<void>;
  deleteCustomFood: (id: string) => Promise<void>;
  updateCalorieTarget: (target: number) => void;

  // App settings & utilities
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  streak: number;
  motivationQuote: string;
  exportDb: () => Promise<string>;
  importDb: (json: string) => Promise<boolean>;
  resetProgress: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const CONSTANT_HEIGHT = 172; // cm
const GOAL_WEIGHT = 80; // kg
const HEIGHT_IN_M = CONSTANT_HEIGHT / 100;
const HEIGHT_SQ = HEIGHT_IN_M * HEIGHT_IN_M;

const calculateBmi = (weight: number): number => {
  return parseFloat((weight / HEIGHT_SQ).toFixed(1));
};

const MOTIVATION_QUOTES = [
  "Your only limit is you. Let's drop down to 80 kg!",
  "Badminton, Strength, HIIT. Consistency builds the lifestyle.",
  "Preserve muscle, reduce blood pressure, lose body fat. One day at a time.",
  "Anterior Pelvic Tilt improves with core and glute strength. Keep stretching!",
  "A healthy HbA1c starts with the habits you build today.",
  "Do it for the feeling after the workout. 10,000 steps await!",
  "Sweat now, smile later. You are stronger than your excuses.",
  "Progress, not perfection. Every step closer to 80 kg counts.",
  "Take care of your body. It's the only place you have to live.",
  "Discipline is choosing between what you want now and what you want most."
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<'home' | 'workout' | 'diet' | 'exercises' | 'progress' | 'calendar' | 'settings'>('home');
  const [weightHistory, setWeightHistory] = useState<WeightRecord[]>([]);
  const [measurementsHistory, setMeasurementsHistory] = useState<MeasurementRecord[]>([]);
  const [workoutHistory, setWorkoutHistory] = useState<WorkoutHistoryRecord[]>([]);
  const [dailyStatsList, setDailyStatsList] = useState<DailyStatsRecord[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [streak, setStreak] = useState<number>(0);
  const [motivationQuote, setMotivationQuote] = useState<string>('');

  // Diet Specific States
  const [foodLogs, setFoodLogs] = useState<FoodLogRecord[]>([]);
  const [customFoods, setCustomFoods] = useState<CustomFoodRecord[]>([]);
  const [calorieTarget, setCalorieTarget] = useState<number>(2000);

  const todayDate = new Date().toISOString().split('T')[0];

  const defaultTodayStats: DailyStatsRecord = {
    date: todayDate,
    steps: 0,
    badmintonCompleted: false,
    strengthCompleted: false,
    hiitCompleted: false,
    stepsCompleted: false,
    stretchingCompleted: false
  };

  const [todayStats, setTodayStats] = useState<DailyStatsRecord>(defaultTodayStats);

  // Calorie calculations
  const [todayCalorieIntake, setTodayCalorieIntake] = useState(0);
  const [todayProteinIntake, setTodayProteinIntake] = useState(0);
  const [todayCarbsIntake, setTodayCarbsIntake] = useState(0);
  const [todayFatIntake, setTodayFatIntake] = useState(0);

  const [todayBurnedBadminton, setTodayBurnedBadminton] = useState(0);
  const [todayBurnedStrength, setTodayBurnedStrength] = useState(0);
  const [todayBurnedHiit, setTodayBurnedHiit] = useState(0);
  const [todayBurnedSteps, setTodayBurnedSteps] = useState(0);
  const [todayBurnedTotal, setTodayBurnedTotal] = useState(0);

  // Initialize DB and fetch data
  const loadAllData = async () => {
    try {
      await dbService.init();
      await dbService.seedAchievements();
      
      const weights = await dbService.getWeightHistory();
      const measurements = await dbService.getMeasurementsHistory();
      const workouts = await dbService.getWorkoutHistory();
      const allDaily = await dbService.getAllDailyStats();
      const achs = await dbService.getAchievements();

      // Diet lists load
      const foods = await dbService.getFoodLogs();
      const customs = await dbService.getCustomFoods();
      const target = localStorage.getItem('fit_to_80_calorie_target');

      setWeightHistory(weights);
      setMeasurementsHistory(measurements);
      setWorkoutHistory(workouts);
      setDailyStatsList(allDaily);
      setAchievements(achs);
      setFoodLogs(foods);
      setCustomFoods(customs);
      if (target) setCalorieTarget(parseInt(target, 10));

      // Load today's stats
      const stats = await dbService.getDailyStats(todayDate);
      let activeStats = stats || defaultTodayStats;
      if (!stats) {
        await dbService.saveDailyStats(defaultTodayStats);
        activeStats = defaultTodayStats;
        const updatedDaily = await dbService.getAllDailyStats();
        setDailyStatsList(updatedDaily);
      }
      setTodayStats(activeStats);

      // Compute dynamic stats today
      computeTodayCalories(foods, workouts, activeStats);

      // Calculate streak
      calculateActiveStreak(allDaily, activeStats);

    } catch (e) {
      console.error('Error loading offline database:', e);
    }
  };

  // Re-calculate today's calorie balances
  const computeTodayCalories = (
    currentFoodLogs: FoodLogRecord[], 
    currentWorkouts: WorkoutHistoryRecord[],
    currentStepsStats: DailyStatsRecord
  ) => {
    // 1. Calories Intake (Food) today
    const foodToday = currentFoodLogs.filter(f => f.date === todayDate);
    const totalIntake = foodToday.reduce((sum, f) => sum + f.totalCalories, 0);
    const totalProt = foodToday.reduce((sum, f) => sum + f.totalProtein, 0);
    const totalCarbs = foodToday.reduce((sum, f) => sum + f.totalCarbs, 0);
    const totalFat = foodToday.reduce((sum, f) => sum + f.totalFat, 0);

    setTodayCalorieIntake(totalIntake);
    setTodayProteinIntake(Math.round(totalProt * 10) / 10);
    setTodayCarbsIntake(Math.round(totalCarbs * 10) / 10);
    setTodayFatIntake(Math.round(totalFat * 10) / 10);

    // 2. Calories Burned today (Workouts + Steps)
    const workoutsToday = currentWorkouts.filter(w => w.date === todayDate);
    
    const badmintonBurn = workoutsToday
      .filter(w => w.sessionType === 'badminton')
      .reduce((sum, w) => sum + w.caloriesBurned, 0);

    const strengthBurn = workoutsToday
      .filter(w => w.sessionType === 'strength')
      .reduce((sum, w) => sum + w.caloriesBurned, 0);

    const hiitBurn = workoutsToday
      .filter(w => w.sessionType === 'hiit')
      .reduce((sum, w) => sum + w.caloriesBurned, 0);

    // 40 kcal per 1000 steps
    const stepsBurn = Math.round((currentStepsStats.steps / 1000) * 40);

    setTodayBurnedBadminton(badmintonBurn);
    setTodayBurnedStrength(strengthBurn);
    setTodayBurnedHiit(hiitBurn);
    setTodayBurnedSteps(stepsBurn);
    setTodayBurnedTotal(badmintonBurn + strengthBurn + hiitBurn + stepsBurn);
  };

  useEffect(() => {
    loadAllData();
    const day = new Date().getDate();
    setMotivationQuote(MOTIVATION_QUOTES[day % MOTIVATION_QUOTES.length]);
  }, []);

  useEffect(() => {
    const body = document.body;
    if (theme === 'light') {
      body.classList.add('light-theme');
    } else {
      body.classList.remove('light-theme');
    }
  }, [theme]);

  // Calculate Active Streak
  const calculateActiveStreak = (allStats: DailyStatsRecord[], today: DailyStatsRecord) => {
    if (allStats.length === 0) {
      setStreak(0);
      return;
    }

    const statsMap = new Map<string, DailyStatsRecord>();
    allStats.forEach((s) => statsMap.set(s.date, s));
    statsMap.set(today.date, today);

    let currentStreak = 0;
    let checkDate = new Date();

    const isTodayActive = (t: DailyStatsRecord) => 
      t.badmintonCompleted || t.strengthCompleted || t.hiitCompleted || t.stretchingCompleted || t.steps > 0;

    const todayStatsInMap = statsMap.get(todayDate);
    const todayActive = todayStatsInMap ? isTodayActive(todayStatsInMap) : false;

    if (!todayActive) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yDateStr = yesterday.toISOString().split('T')[0];
      const yStats = statsMap.get(yDateStr);
      if (!yStats || !isTodayActive(yStats)) {
        setStreak(0);
        return;
      }
      checkDate.setDate(checkDate.getDate() - 1);
    }

    while (true) {
      const dateStr = checkDate.toISOString().split('T')[0];
      const dayStats = statsMap.get(dateStr);
      if (dayStats && isTodayActive(dayStats)) {
        currentStreak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }

    setStreak(currentStreak);
    
    if (currentStreak >= 7) {
      dbService.unlockAchievement('streak_7').then(() => {
        dbService.getAchievements().then(setAchievements);
      });
    }
  };

  const updateTodaySteps = async (steps: number) => {
    const isCompleted = steps >= 10000;
    const updated = {
      ...todayStats,
      steps,
      stepsCompleted: isCompleted
    };
    
    setTodayStats(updated);
    await dbService.saveDailyStats(updated);
    
    const allDaily = await dbService.getAllDailyStats();
    setDailyStatsList(allDaily);
    calculateActiveStreak(allDaily, updated);

    // Update steps calories burned in real-time
    computeTodayCalories(foodLogs, workoutHistory, updated);

    if (isCompleted) {
      await dbService.unlockAchievement('steps_10k');
      const achs = await dbService.getAchievements();
      setAchievements(achs);
    }
    
    checkAllCheckedAchievement(updated);
  };

  const toggleTodayChecklist = async (key: 'badmintonCompleted' | 'strengthCompleted' | 'hiitCompleted' | 'stepsCompleted' | 'stretchingCompleted') => {
    const updated = {
      ...todayStats,
      [key]: !todayStats[key]
    };

    if (key === 'stepsCompleted') {
      updated.steps = updated.stepsCompleted ? 10000 : 0;
    }

    setTodayStats(updated);
    await dbService.saveDailyStats(updated);

    const allDaily = await dbService.getAllDailyStats();
    setDailyStatsList(allDaily);
    calculateActiveStreak(allDaily, updated);
    
    // Sync steps calorie metrics
    computeTodayCalories(foodLogs, workoutHistory, updated);

    checkAllCheckedAchievement(updated);
  };

  const checkAllCheckedAchievement = async (stats: DailyStatsRecord) => {
    if (
      stats.badmintonCompleted && 
      stats.strengthCompleted && 
      stats.hiitCompleted && 
      stats.stepsCompleted && 
      stats.stretchingCompleted
    ) {
      await dbService.unlockAchievement('all_checked');
      const achs = await dbService.getAchievements();
      setAchievements(achs);
    }
  };

  const addWeightLog = async (weight: number) => {
    const record: WeightRecord = {
      date: todayDate,
      weight,
      bmi: calculateBmi(weight)
    };

    await dbService.saveWeight(record);
    const weights = await dbService.getWeightHistory();
    setWeightHistory(weights);

    await dbService.unlockAchievement('first_log');
    if (weight <= GOAL_WEIGHT) {
      await dbService.unlockAchievement('goal_weight');
    }
    const achs = await dbService.getAchievements();
    setAchievements(achs);
  };

  const addMeasurementLog = async (waist: number, chest: number, hip: number, neck: number) => {
    const record: MeasurementRecord = {
      date: todayDate,
      waist,
      chest,
      hip,
      neck
    };

    await dbService.saveMeasurements(record);
    const measurements = await dbService.getMeasurementsHistory();
    setMeasurementsHistory(measurements);
  };

  const completeWorkout = async (type: 'badminton' | 'strength' | 'hiit', duration: number, calories: number, completedExercises?: any[]) => {
    const record: WorkoutHistoryRecord = {
      date: todayDate,
      sessionType: type,
      duration,
      caloriesBurned: calories,
      completedExercises
    };

    await dbService.addWorkoutRecord(record);
    const workouts = await dbService.getWorkoutHistory();
    setWorkoutHistory(workouts);

    // Update calorie burn
    computeTodayCalories(foodLogs, workouts, todayStats);

    let checkboxKey: 'badmintonCompleted' | 'strengthCompleted' | 'hiitCompleted' | undefined;
    let achievementId: 'badminton_first' | 'strength_first' | 'hiit_first' | undefined;

    if (type === 'badminton') {
      checkboxKey = 'badmintonCompleted';
      achievementId = 'badminton_first';
    } else if (type === 'strength') {
      checkboxKey = 'strengthCompleted';
      achievementId = 'strength_first';
    } else if (type === 'hiit') {
      checkboxKey = 'hiitCompleted';
      achievementId = 'hiit_first';
    }

    if (checkboxKey && achievementId) {
      const updated = {
        ...todayStats,
        [checkboxKey]: true
      };
      setTodayStats(updated);
      await dbService.saveDailyStats(updated);
      
      const allDaily = await dbService.getAllDailyStats();
      setDailyStatsList(allDaily);
      calculateActiveStreak(allDaily, updated);

      await dbService.unlockAchievement(achievementId);
      const achs = await dbService.getAchievements();
      setAchievements(achs);
      checkAllCheckedAchievement(updated);
    }
  };

  // DIET OPERATIONS (NutriCalc Integration)
  const logFoodMeal = async (name: string, items: any[], cals: number, prot: number, carbs: number, fat: number) => {
    const record: FoodLogRecord = {
      date: todayDate,
      name: name || 'Calculated Meal',
      timestamp: new Date().toISOString(),
      items: items.map(it => ({
        id: it.id,
        name: it.name,
        weight: it.weight,
        calories: Math.round((it.calories * it.weight) / 100),
        protein: Math.round(((it.protein * it.weight) / 100) * 10) / 10,
        carbs: Math.round(((it.carbs * it.weight) / 100) * 10) / 10,
        fat: Math.round(((it.fat * it.weight) / 100) * 10) / 10
      })),
      totalCalories: Math.round(cals),
      totalProtein: Math.round(prot * 10) / 10,
      totalCarbs: Math.round(carbs * 10) / 10,
      totalFat: Math.round(fat * 10) / 10
    };

    await dbService.addFoodLog(record);
    const logs = await dbService.getFoodLogs();
    setFoodLogs(logs);

    // Update real-time calculations
    computeTodayCalories(logs, workoutHistory, todayStats);
  };

  const deleteFoodMeal = async (id: number) => {
    await dbService.deleteFoodLog(id);
    const logs = await dbService.getFoodLogs();
    setFoodLogs(logs);

    // Update real-time calculations
    computeTodayCalories(logs, workoutHistory, todayStats);
  };

  const addCustomFood = async (name: string, category: 'vegetable' | 'meat', calories: number, protein: number, carbs: number, fat: number) => {
    const record: CustomFoodRecord = {
      id: 'custom_' + Date.now(),
      name,
      category,
      calories: parseFloat(String(calories)) || 0,
      protein: parseFloat(String(protein)) || 0,
      carbs: parseFloat(String(carbs)) || 0,
      fat: parseFloat(String(fat)) || 0,
      icon: category === 'vegetable' ? 'egg' : 'chef-hat', // offline lucide icon name placeholders
      isCustom: true
    };

    await dbService.saveCustomFood(record);
    const customs = await dbService.getCustomFoods();
    setCustomFoods(customs);
  };

  const deleteCustomFood = async (id: string) => {
    await dbService.deleteCustomFood(id);
    const customs = await dbService.getCustomFoods();
    setCustomFoods(customs);
  };

  const updateCalorieTarget = (target: number) => {
    setCalorieTarget(target);
    localStorage.setItem('fit_to_80_calorie_target', target.toString());
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const exportDb = async () => {
    return await dbService.exportDatabase();
  };

  const importDb = async (json: string) => {
    try {
      await dbService.importDatabase(json);
      await loadAllData();
      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  };

  const resetProgress = async () => {
    await dbService.resetAllData();
    localStorage.removeItem('fit_to_80_calorie_target');
    setTodayStats(defaultTodayStats);
    await loadAllData();
  };

  const latestWeightRecord = weightHistory[weightHistory.length - 1];
  const currentWeight = latestWeightRecord ? latestWeightRecord.weight : 102;
  const currentBmi = latestWeightRecord ? latestWeightRecord.bmi : 34.5;

  const userProfile: UserProfile = {
    age: 28,
    gender: 'Male',
    height: CONSTANT_HEIGHT,
    currentWeight,
    goalWeight: GOAL_WEIGHT,
    bmi: currentBmi
  };

  return (
    <AppContext.Provider value={{
      userProfile,
      currentScreen,
      setCurrentScreen,
      weightHistory,
      measurementsHistory,
      workoutHistory,
      dailyStatsList,
      achievements,
      
      // Diet lists & targets
      foodLogs,
      customFoods,
      calorieTarget,
      
      todayDate,
      todayStats,
      updateTodaySteps,
      toggleTodayChecklist,
      
      // Calorie balances today
      todayCalorieIntake,
      todayProteinIntake,
      todayCarbsIntake,
      todayFatIntake,
      
      todayBurnedBadminton,
      todayBurnedStrength,
      todayBurnedHiit,
      todayBurnedSteps,
      todayBurnedTotal,
      
      addWeightLog,
      addMeasurementLog,
      completeWorkout,
      
      // Diet operations
      logFoodMeal,
      deleteFoodMeal,
      addCustomFood,
      deleteCustomFood,
      updateCalorieTarget,
      
      theme,
      toggleTheme,
      streak,
      motivationQuote,
      exportDb,
      importDb,
      resetProgress
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
