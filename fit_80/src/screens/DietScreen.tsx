import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, 
  Plus, 
  Trash2, 
  Utensils, 
  PlusCircle, 
  Scale, 
  Layers, 
  Check, 
  Apple
} from 'lucide-react';

interface FoodItem {
  id: string;
  name: string;
  category: 'vegetable' | 'meat';
  calories: number; // per 100g
  protein: number;
  carbs: number;
  fat: number;
  icon: string;
  isCustom?: boolean;
}

// Preloaded popular Indian and healthy food items (NutriCalc core food databank subset)
const PRELOADED_FOODS: FoodItem[] = [
  { id: 'cooked_rice', name: 'Rice (Annam Cooked)', category: 'vegetable', calories: 130, protein: 2.7, carbs: 28, fat: 0.3, icon: '🍛' },
  { id: 'chapati', name: 'Chapati (Wheat Roti)', category: 'vegetable', calories: 275, protein: 9, carbs: 55, fat: 1.2, icon: '🫓' },
  { id: 'cooked_pappu', name: 'Pappu (Lentil Dal)', category: 'vegetable', calories: 116, protein: 6, carbs: 20, fat: 1.5, icon: '🥣' },
  { id: 'chicken_curry', name: 'Chicken Curry (Telangana style)', category: 'meat', calories: 220, protein: 18, carbs: 5, fat: 14, icon: '🍗' },
  { id: 'egg_boil', name: 'Boiled Egg (Single Egg = 50g)', category: 'meat', calories: 155, protein: 13, carbs: 1.1, fat: 11, icon: '🥚' },
  { id: 'yogabar_oats', name: 'Yogabar High Protein Oats', category: 'vegetable', calories: 364, protein: 26, carbs: 57.3, fat: 5.9, icon: '🥣' },
  { id: 'soya_chunks', name: 'Soya Chunks (Dry)', category: 'vegetable', calories: 345, protein: 52, carbs: 33, fat: 0.5, icon: '🧆' },
  { id: 'majjiga', name: 'Majjiga / Buttermilk', category: 'vegetable', calories: 30, protein: 1.5, carbs: 2.5, fat: 0.8, icon: '🥛' },
  { id: 'idli', name: 'Idli (South Indian)', category: 'vegetable', calories: 120, protein: 2.5, carbs: 26, fat: 0.2, icon: '⚪' },
  { id: 'dosa', name: 'Dosa (South Indian Plain)', category: 'vegetable', calories: 168, protein: 3, carbs: 29, fat: 4.3, icon: '🥞' },
  { id: 'paneer_curry', name: 'Paneer Butter Masala', category: 'vegetable', calories: 265, protein: 18, carbs: 3, fat: 20, icon: '🧀' },
  { id: 'whey_protein', name: 'Whey Protein Scoop (30g)', category: 'meat', calories: 380, protein: 80, carbs: 6, fat: 3, icon: '🥤' },
  { id: 'banana', name: 'Banana (Aratipandu)', category: 'vegetable', calories: 89, protein: 1.1, carbs: 23, fat: 0.3, icon: '🍌' },
  { id: 'apple', name: 'Apple (Aapil)', category: 'vegetable', calories: 52, protein: 0.3, carbs: 14, fat: 0.2, icon: '🍎' },
  { id: 'oats_cooked', name: 'Oats (Cooked in water)', category: 'vegetable', calories: 71, protein: 2.5, carbs: 12, fat: 1.4, icon: '🥣' },
  { id: 'cow_milk', name: 'Cow Milk (Toned)', category: 'vegetable', calories: 65, protein: 3.2, carbs: 4.7, fat: 3.5, icon: '🥛' },
  { id: 'almonds', name: 'Almonds (Badam per 10g)', category: 'vegetable', calories: 579, protein: 21, carbs: 22, fat: 49, icon: '🥜' },
  { id: 'peanut_butter', name: 'Peanut Butter (1 tbsp)', category: 'vegetable', calories: 588, protein: 25, carbs: 20, fat: 50, icon: '🍯' },
  { id: 'yogurt', name: 'Yogurt / Curd (Perugulu)', category: 'vegetable', calories: 61, protein: 3.5, carbs: 4.7, fat: 3.3, icon: '🥣' },
  { id: 'fish_fry', name: 'Fish Fry', category: 'meat', calories: 240, protein: 19, carbs: 6, fat: 15, icon: '🐟' },
  { id: 'mutton_curry', name: 'Mutton Curry (Telangana style)', category: 'meat', calories: 280, protein: 20, carbs: 4, fat: 20, icon: '🥩' },
  { id: 'irani_chai', name: 'Irani Chai / Tea', category: 'vegetable', calories: 65, protein: 1.2, carbs: 10, fat: 2, icon: '☕' }
];

export const DietScreen: React.FC = () => {
  const {
    foodLogs,
    customFoods,
    calorieTarget,
    todayDate,
    todayCalorieIntake,
    todayProteinIntake,
    todayCarbsIntake,
    todayFatIntake,
    logFoodMeal,
    deleteFoodMeal,
    addCustomFood,
    deleteCustomFood
  } = useApp();

  const [activeTab, setActiveTab] = useState<'log' | 'plate' | 'custom'>('log');
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  
  // Weigh/Portion sizing state
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [portionWeight, setPortionWeight] = useState(100); // default 100g

  // Calculator / Meal Builder state
  const [calculatorIngredients, setCalculatorIngredients] = useState<Array<{ food: FoodItem; weight: number }>>([]);
  const [customMealName, setCustomMealName] = useState('');

  // Custom food creator form state
  const [newFoodName, setNewFoodName] = useState('');
  const [newFoodCategory, setNewFoodCategory] = useState<'vegetable' | 'meat'>('vegetable');
  const [newFoodCalories, setNewFoodCalories] = useState('');
  const [newFoodProtein, setNewFoodProtein] = useState('');
  const [newFoodCarbs, setNewFoodCarbs] = useState('');
  const [newFoodFat, setNewFoodFat] = useState('');
  const [showCreatorSuccess, setShowCreatorSuccess] = useState(false);

  // Combine preloaded and custom foods
  const allAvailableFoods = [...customFoods.map(cf => ({
    id: cf.id,
    name: cf.name,
    category: cf.category,
    calories: cf.calories,
    protein: cf.protein,
    carbs: cf.carbs,
    fat: cf.fat,
    icon: cf.category === 'vegetable' ? '🥬' : '🍗',
    isCustom: true
  })), ...PRELOADED_FOODS];

  // Filtering
  const filteredFoods = allAvailableFoods.filter(f => 
    f.name.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  // Calculations for Ring
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const progressPercent = Math.min(100, Math.round((todayCalorieIntake / calorieTarget) * 100));
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  // Macro standard goals
  const proteinGoal = 120; // 120g
  const carbsGoal = 250;   // 250g
  const fatGoal = 70;      // 70g

  // Confirming and logging food to target logs or calculator plate
  const handleAddToPlate = () => {
    if (!selectedFood) return;
    setCalculatorIngredients(prev => {
      // Check if already in plate
      const existing = prev.find(item => item.food.id === selectedFood.id);
      if (existing) {
        return prev.map(item => 
          item.food.id === selectedFood.id 
            ? { ...item, weight: item.weight + portionWeight }
            : item
        );
      }
      return [...prev, { food: selectedFood, weight: portionWeight }];
    });
    setSelectedFood(null);
    setPortionWeight(100);
    setActiveTab('plate');
  };

  const handleLogDirectly = async () => {
    if (!selectedFood) return;
    const cals = (selectedFood.calories * portionWeight) / 100;
    const prot = (selectedFood.protein * portionWeight) / 100;
    const carbs = (selectedFood.carbs * portionWeight) / 100;
    const fat = (selectedFood.fat * portionWeight) / 100;

    await logFoodMeal(
      selectedFood.name, 
      [{ id: selectedFood.id, name: selectedFood.name, weight: portionWeight, calories: selectedFood.calories, protein: selectedFood.protein, carbs: selectedFood.carbs, fat: selectedFood.fat }],
      cals, prot, carbs, fat
    );

    setSelectedFood(null);
    setPortionWeight(100);
    alert('Logged meal successfully!');
  };

  const handleSaveMealFromPlate = async () => {
    if (calculatorIngredients.length === 0) return;
    
    let totalCals = 0;
    let totalProt = 0;
    let totalCarbs = 0;
    let totalFat = 0;

    calculatorIngredients.forEach(item => {
      totalCals += (item.food.calories * item.weight) / 100;
      totalProt += (item.food.protein * item.weight) / 100;
      totalCarbs += (item.food.carbs * item.weight) / 100;
      totalFat += (item.food.fat * item.weight) / 100;
    });

    const mealName = customMealName.trim() || 'Calculated Meal';
    
    await logFoodMeal(
      mealName,
      calculatorIngredients.map(item => ({
        id: item.food.id,
        name: item.food.name,
        weight: item.weight,
        calories: item.food.calories,
        protein: item.food.protein,
        carbs: item.food.carbs,
        fat: item.food.fat
      })),
      totalCals, totalProt, totalCarbs, totalFat
    );

    setCalculatorIngredients([]);
    setCustomMealName('');
    alert('Logged meal successfully!');
  };

  const handleCreateCustomFood = async (e: React.FormEvent) => {
    e.preventDefault();
    const c = parseFloat(newFoodCalories);
    const p = parseFloat(newFoodProtein) || 0;
    const cb = parseFloat(newFoodCarbs) || 0;
    const f = parseFloat(newFoodFat) || 0;

    if (newFoodName.trim() && !isNaN(c)) {
      await addCustomFood(newFoodName, newFoodCategory, c, p, cb, f);
      setNewFoodName('');
      setNewFoodCalories('');
      setNewFoodProtein('');
      setNewFoodCarbs('');
      setNewFoodFat('');
      setShowCreatorSuccess(true);
      setTimeout(() => setShowCreatorSuccess(false), 3000);
    }
  };

  // Calculator totals
  const getPlateTotals = () => {
    let cals = 0;
    let prot = 0;
    let carbs = 0;
    let fat = 0;
    calculatorIngredients.forEach(item => {
      cals += (item.food.calories * item.weight) / 100;
      prot += (item.food.protein * item.weight) / 100;
      carbs += (item.food.carbs * item.weight) / 100;
      fat += (item.food.fat * item.weight) / 100;
    });
    return {
      cals: Math.round(cals),
      prot: Math.round(prot * 10) / 10,
      carbs: Math.round(carbs * 10) / 10,
      fat: Math.round(fat * 10) / 10
    };
  };

  const plateTotals = getPlateTotals();
  const todayFoodLogs = foodLogs.filter(f => f.date === todayDate);

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '30px' }}>
      {/* Header */}
      <div className="screen-header">
        <div>
          <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Nutrition</span>
          <h1 style={{ marginTop: '2px', fontSize: '26px' }}>Calorie Tracker</h1>
        </div>
      </div>

      <div style={{ padding: '0 20px' }}>
        {/* Ring & Macros Panel */}
        <div className="glass-card-no-press" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '16px', alignItems: 'center' }}>
          {/* Ring */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ position: 'relative', width: '96px', height: '96px' }}>
              <svg width="96" height="96" viewBox="0 0 96 96">
                <circle cx="48" cy="48" r={radius} fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="7" />
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  fill="transparent"
                  stroke={todayCalorieIntake > calorieTarget ? 'var(--error-color)' : 'var(--tertiary-color)'}
                  strokeWidth="7"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className="progress-ring-circle"
                  style={{ filter: todayCalorieIntake > calorieTarget ? '' : 'drop-shadow(0 0 4px rgba(20, 184, 166, 0.2))' }}
                />
              </svg>
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
              }}>
                <span style={{ fontSize: '16px', fontWeight: 800 }}>{todayCalorieIntake}</span>
                <span style={{ fontSize: '8px', color: 'var(--text-muted)', fontWeight: 600 }}>OF {calorieTarget} KCAL</span>
              </div>
            </div>
          </div>

          {/* Macro Bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px', textAlign: 'left' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px', fontSize: '11px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>🍗 Protein</span>
                <strong>{todayProteinIntake}g / {proteinGoal}g</strong>
              </div>
              <div style={{ height: '5px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{ width: `${Math.min(100, (todayProteinIntake / proteinGoal) * 100)}%`, height: '100%', background: 'var(--primary-color)' }} />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px', fontSize: '11px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>🌾 Carbs</span>
                <strong>{todayCarbsIntake}g / {carbsGoal}g</strong>
              </div>
              <div style={{ height: '5px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{ width: `${Math.min(100, (todayCarbsIntake / carbsGoal) * 100)}%`, height: '100%', background: 'var(--secondary-color)' }} />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px', fontSize: '11px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>🥑 Fat</span>
                <strong>{todayFatIntake}g / {fatGoal}g</strong>
              </div>
              <div style={{ height: '5px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{ width: `${Math.min(100, (todayFatIntake / fatGoal) * 100)}%`, height: '100%', background: 'var(--tertiary-color)' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Tab Controls */}
        <div style={{
          display: 'flex',
          background: 'rgba(255, 255, 255, 0.03)',
          borderRadius: '16px',
          padding: '4px',
          margin: '0 0 20px 0',
          border: '1px solid var(--surface-border)'
        }}>
          {(['log', 'plate', 'custom'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                flex: 1,
                padding: '8px',
                borderRadius: '12px',
                border: 'none',
                background: activeTab === tab ? 'var(--primary-color)' : 'transparent',
                color: activeTab === tab ? 'white' : 'var(--text-secondary)',
                fontWeight: 700,
                fontSize: '12px',
                cursor: 'pointer',
                textTransform: 'capitalize',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px'
              }}
            >
              {tab === 'log' && <Search size={14} />}
              {tab === 'plate' && <Layers size={14} />}
              {tab === 'custom' && <PlusCircle size={14} />}
              {tab === 'plate' && calculatorIngredients.length > 0 && (
                <span style={{ fontSize: '9px', background: 'white', color: 'var(--primary-color)', padding: '1px 5px', borderRadius: '50%', fontWeight: 800 }}>
                  {calculatorIngredients.length}
                </span>
              )}
              {tab === 'log' ? 'Search & Log' : tab === 'plate' ? 'Meal Plate' : 'Custom food'}
            </button>
          ))}
        </div>

        {/* ==================================================== */}
        {/* VIEW TAB: SEARCH & LOG FOODS */}
        {/* ==================================================== */}
        {activeTab === 'log' && (
          <div className="animate-scale-in">
            {/* Search Input */}
            <div style={{ position: 'relative', marginBottom: '16px' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                placeholder="Search food items (e.g. Rice, Idli...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '40px' }}
              />
            </div>

            {/* Scale/Weight sheet overlay if selected */}
            {selectedFood && (
              <div className="glass-card-no-press animate-scale-in" style={{ borderColor: 'var(--tertiary-color)', padding: '16px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h4 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '6px', fontSize: '15px' }}>
                    <Scale size={16} style={{ color: 'var(--tertiary-color)' }} /> Weigh {selectedFood.name}
                  </h4>
                  <button onClick={() => setSelectedFood(null)} style={{ border: 'none', background: 'transparent', color: 'var(--text-muted)', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}>Cancel</button>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: '4px', margin: '14px 0' }}>
                  <span style={{ fontSize: '32px', fontWeight: 800, color: 'var(--tertiary-color)' }}>{portionWeight}</span>
                  <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>grams</span>
                </div>

                {/* Slider */}
                <input
                  type="range"
                  min="5"
                  max="1000"
                  step="5"
                  value={portionWeight}
                  onChange={(e) => setPortionWeight(parseInt(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--tertiary-color)', marginBottom: '16px' }}
                />

                {/* Live scaled calculations */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', fontSize: '11px', textAlign: 'center', background: 'rgba(0,0,0,0.1)', padding: '8px', borderRadius: '10px', marginBottom: '16px' }}>
                  <div>
                    <div style={{ color: 'var(--text-muted)' }}>CALORIES</div>
                    <strong>{Math.round((selectedFood.calories * portionWeight) / 100)} kcal</strong>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-muted)' }}>PROTEIN</div>
                    <strong>{Math.round(((selectedFood.protein * portionWeight) / 100) * 10) / 10}g</strong>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-muted)' }}>CARBS</div>
                    <strong>{Math.round(((selectedFood.carbs * portionWeight) / 100) * 10) / 10}g</strong>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-muted)' }}>FAT</div>
                    <strong>{Math.round(((selectedFood.fat * portionWeight) / 100) * 10) / 10}g</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={handleLogDirectly} className="btn-primary" style={{ flex: 1, background: 'var(--tertiary-color)', boxShadow: '0 4px 12px rgba(20, 184, 166, 0.2)', fontSize: '13px', padding: '10px' }}>
                    Log Eaten
                  </button>
                  <button onClick={handleAddToPlate} className="btn-secondary" style={{ flex: 1, fontSize: '13px', padding: '10px' }}>
                    Add to Plate
                  </button>
                </div>
              </div>
            )}

            {/* List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '350px', overflowY: 'auto' }}>
              {filteredFoods.slice(0, 15).map((f) => (
                <div 
                  key={f.id} 
                  onClick={() => { setSelectedFood(f); setPortionWeight(100); }}
                  className="glass-card" 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    padding: '12px 14px', 
                    marginBottom: 0,
                    cursor: 'pointer' 
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', textAlign: 'left' }}>
                    <span style={{ fontSize: '20px' }}>{f.icon}</span>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '14px' }}>{f.name}</h4>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                        {f.calories} kcal/100g • P: {f.protein}g C: {f.carbs}g F: {f.fat}g
                      </span>
                    </div>
                  </div>
                  <PlusCircle size={20} style={{ color: 'var(--tertiary-color)' }} />
                </div>
              ))}
              {filteredFoods.length === 0 && (
                <div style={{ color: 'var(--text-muted)', padding: '20px 0' }}>No matching items. Add a custom food!</div>
              )}
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* VIEW TAB: MEAL PLATE BUILDER */}
        {/* ==================================================== */}
        {activeTab === 'plate' && (
          <div className="animate-scale-in" style={{ textAlign: 'left' }}>
            {calculatorIngredients.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>
                <Apple size={36} style={{ color: 'var(--text-muted)', marginBottom: '8px' }} />
                <p style={{ fontSize: '13px' }}>Your plate is empty. Search and add ingredients to compute dynamic meal calories!</p>
              </div>
            ) : (
              <div>
                <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', color: 'var(--text-secondary)' }}>🍽️ Plate Calculator Ingredients</h4>
                
                {calculatorIngredients.map((item, index) => {
                  const itemCals = Math.round((item.food.calories * item.weight) / 100);
                  return (
                    <div key={item.food.id} style={{ 
                      background: 'rgba(255,255,255,0.02)', 
                      border: '1px solid var(--surface-border)', 
                      borderRadius: '12px', 
                      padding: '10px 14px', 
                      marginBottom: '10px'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <div>
                          <strong>{item.food.name}</strong>
                          <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>{itemCals} kcal | {item.weight}g</span>
                        </div>
                        <button 
                          onClick={() => setCalculatorIngredients(prev => prev.filter(c => c.food.id !== item.food.id))}
                          style={{ background: 'transparent', border: 'none', color: 'var(--error-color)', cursor: 'pointer' }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      
                      {/* Portion slider inside plate */}
                      <input
                        type="range"
                        min="5"
                        max="1000"
                        step="5"
                        value={item.weight}
                        onChange={(e) => setCalculatorIngredients(prev => prev.map((c, i) => i === index ? { ...c, weight: parseInt(e.target.value) } : c))}
                        style={{ width: '100%', accentColor: 'var(--primary-color)' }}
                      />
                    </div>
                  );
                })}

                {/* Totals card */}
                <div style={{ background: 'rgba(168, 85, 247, 0.08)', border: '1px dashed var(--primary-color)', borderRadius: '16px', padding: '14px', margin: '20px 0' }}>
                  <div style={{ fontWeight: 700, fontSize: '13px', marginBottom: '6px', color: 'var(--primary-color)' }}>Plate Totals:</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '4px', textAlign: 'center', fontSize: '12px' }}>
                    <div>
                      <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>CALORIES</div>
                      <strong>{plateTotals.cals} kcal</strong>
                    </div>
                    <div>
                      <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>PROTEIN</div>
                      <strong>{plateTotals.prot}g</strong>
                    </div>
                    <div>
                      <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>CARBS</div>
                      <strong>{plateTotals.carbs}g</strong>
                    </div>
                    <div>
                      <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>FAT</div>
                      <strong>{plateTotals.fat}g</strong>
                    </div>
                  </div>
                </div>

                {/* Form to save */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
                  <input
                    type="text"
                    placeholder="Meal name (e.g. Hyderabad Biryani, Afternoon Oats)"
                    value={customMealName}
                    onChange={(e) => setCustomMealName(e.target.value)}
                    className="form-input"
                  />
                  <button onClick={handleSaveMealFromPlate} className="btn-primary" style={{ width: '100%' }}>
                    💾 Save Meal to Logs
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================================================== */}
        {/* VIEW TAB: CUSTOM FOOD CREATOR */}
        {/* ==================================================== */}
        {activeTab === 'custom' && (
          <div className="animate-scale-in" style={{ textAlign: 'left' }}>
            {showCreatorSuccess && (
              <div style={{ background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.3)', color: 'var(--color-strength)', padding: '10px', borderRadius: '12px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '16px' }}>
                <Check size={16} /> Custom food created successfully!
              </div>
            )}

            <form onSubmit={handleCreateCustomFood} className="glass-card-no-press" style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '16px', margin: 0 }}>Create Custom Food Item</h3>
              
              <div>
                <label style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>Food Name</label>
                <input type="text" value={newFoodName} onChange={(e) => setNewFoodName(e.target.value)} className="form-input" placeholder="e.g. Masala Dosa (Ghee)" required />
              </div>

              <div>
                <label style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>Category</label>
                <select value={newFoodCategory} onChange={(e) => setNewFoodCategory(e.target.value as any)} className="form-input" style={{ background: 'rgba(0,0,0,0.2)' }}>
                  <option value="vegetable">Vegetable / Carb / Plant</option>
                  <option value="meat">Meat / Protein / Egg</option>
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>Calories (kcal/100g)</label>
                  <input type="number" value={newFoodCalories} onChange={(e) => setNewFoodCalories(e.target.value)} className="form-input" placeholder="e.g. 195" required />
                </div>
                <div>
                  <label style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>Protein (g/100g)</label>
                  <input type="number" step="0.1" value={newFoodProtein} onChange={(e) => setNewFoodProtein(e.target.value)} className="form-input" placeholder="e.g. 6.2" />
                </div>
                <div>
                  <label style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>Carbs (g/100g)</label>
                  <input type="number" step="0.1" value={newFoodCarbs} onChange={(e) => setNewFoodCarbs(e.target.value)} className="form-input" placeholder="e.g. 29.5" />
                </div>
                <div>
                  <label style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>Fat (g/100g)</label>
                  <input type="number" step="0.1" value={newFoodFat} onChange={(e) => setNewFoodFat(e.target.value)} className="form-input" placeholder="e.g. 4.8" />
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ padding: '12px', borderRadius: '14px', marginTop: '6px' }}>
                <Plus size={16} /> Create Food
              </button>
            </form>

            {/* Custom foods list */}
            {customFoods.length > 0 && (
              <div>
                <h4 style={{ margin: '10px 0 8px 0', fontSize: '13px', color: 'var(--text-muted)' }}>Created Foods</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {customFoods.map((cf) => (
                    <div key={cf.id} className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', marginBottom: 0 }}>
                      <div style={{ textAlign: 'left' }}>
                        <strong>{cf.name}</strong>
                        <span style={{ fontSize: '11px', color: 'var(--text-secondary)', display: 'block' }}>
                          {cf.calories} kcal • P: {cf.protein}g C: {cf.carbs}g F: {cf.fat}g (per 100g)
                        </span>
                      </div>
                      <button 
                        onClick={() => deleteCustomFood(cf.id)}
                        style={{ background: 'transparent', border: 'none', color: 'var(--error-color)', cursor: 'pointer', padding: '4px' }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================================================== */}
        {/* HISTORY LIST: TODAY'S LOGGED MEALS */}
        {/* ==================================================== */}
        <h3 style={{ margin: '24px 0 12px 0', fontSize: '18px', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Utensils size={18} style={{ color: 'var(--tertiary-color)' }} /> Eaten Meals Logs Today
        </h3>

        {todayFoodLogs.length === 0 ? (
          <div className="glass-card-no-press" style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-muted)' }}>
            No meals logged today.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {todayFoodLogs.map((log) => {
              const logTime = new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
              return (
                <div key={log.id} className="glass-card-no-press" style={{ padding: '12px 16px', marginBottom: 0, textAlign: 'left' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div>
                      <strong style={{ fontSize: '15px' }}>{log.name}</strong>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>{logTime}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '15px', fontWeight: 800, color: 'var(--tertiary-color)' }}>{log.totalCalories} kcal</span>
                      <button 
                        onClick={() => log.id && deleteFoodMeal(log.id)}
                        style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Eaten items breakdown */}
                  <ul style={{ margin: '4px 0 0 0', paddingLeft: '16px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                    {log.items.map((it, i) => (
                      <li key={i} style={{ marginBottom: '2px' }}>
                        {it.name} - {it.weight}g ({it.calories} kcal)
                      </li>
                    ))}
                  </ul>

                  {/* Summary macros */}
                  <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '8px', borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '6px' }}>
                    PROTEIN: <strong>{log.totalProtein}g</strong> | CARBS: <strong>{log.totalCarbs}g</strong> | FAT: <strong>{log.totalFat}g</strong>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
