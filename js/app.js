/**
 * NutriCalc Android - App Controller
 * Manages UI binding, routing, dynamic math calculations, and interactions.
 */

// Application State
const state = {
  currentView: 'dashboard',
  calculatorIngredients: [], // Array of { id, weight }
  themeMode: 'dark',
  addFoodSource: 'calculator', // 'dashboard' or 'calculator'
  selectedFoodForWeight: null  // Food item object currently being weighed
};

// UI Elements Cache
const dom = {
  views: document.querySelectorAll('.view'),
  navItems: document.querySelectorAll('.bottom-nav-item'),
  statusTime: document.getElementById('status-time'),
  themeToggle: document.getElementById('theme-toggle'),
  themeToggleIcon: document.getElementById('theme-toggle-icon'),
  
  // Dashboard Elements
  dashboardCalories: document.getElementById('dashboard-calories'),
  dashboardProgressRing: document.getElementById('dashboard-progress-ring'),
  dashboardProteinVal: document.getElementById('dashboard-protein-val'),
  dashboardProteinBar: document.getElementById('dashboard-protein-bar'),
  dashboardCarbsVal: document.getElementById('dashboard-carbs-val'),
  dashboardCarbsBar: document.getElementById('dashboard-carbs-bar'),
  dashboardFatVal: document.getElementById('dashboard-fat-val'),
  dashboardFatBar: document.getElementById('dashboard-fat-bar'),
  dashboardLogList: document.getElementById('dashboard-log-list'),
  btnDashboardAddFood: document.getElementById('btn-dashboard-add-food'),
  
  // Calculator Elements
  calcTotalCalories: document.getElementById('calc-total-calories'),
  calcTotalProtein: document.getElementById('calc-total-protein'),
  calcTotalCarbs: document.getElementById('calc-total-carbs'),
  calcTotalFat: document.getElementById('calc-total-fat'),
  calcIngredientList: document.getElementById('calc-ingredient-list'),
  mealSaveForm: document.getElementById('meal-save-form'),
  calcMealName: document.getElementById('calc-meal-name'),
  btnSaveMeal: document.getElementById('btn-save-meal'),
  btnAddIngredientSheet: document.getElementById('btn-add-ingredient-sheet'),
  
  // Food Sheets Elements
  overlayAddFood: document.getElementById('overlay-add-food'),
  sheetAddFood: document.getElementById('sheet-add-food'),
  foodSheetList: document.getElementById('food-sheet-list'),
  btnCloseFoodSheet: document.getElementById('btn-close-food-sheet'),
  sheetFoodSearch: document.getElementById('sheet-food-search'),
  
  // Custom Food Elements
  overlayCustomItem: document.getElementById('overlay-custom-item'),
  sheetCustomItem: document.getElementById('sheet-custom-item'),
  btnOpenCustomItemSheet: document.getElementById('btn-open-custom-item-sheet'),
  btnCloseCustomSheet: document.getElementById('btn-close-custom-sheet'),
  customItemName: document.getElementById('custom-item-name'),
  customItemCategory: document.getElementById('custom-item-category'),
  customItemCalories: document.getElementById('custom-item-calories'),
  customItemProtein: document.getElementById('custom-item-protein'),
  customItemCarbs: document.getElementById('custom-item-carbs'),
  customItemFat: document.getElementById('custom-item-fat'),
  btnSaveCustomItem: document.getElementById('btn-save-custom-item'),
  
  // Weight Modal Elements
  overlayEnterWeight: document.getElementById('overlay-enter-weight'),
  sheetEnterWeight: document.getElementById('sheet-enter-weight'),
  weightSheetTitle: document.getElementById('weight-sheet-title'),
  btnCloseWeightSheet: document.getElementById('btn-close-weight-sheet'),
  weightFoodIcon: document.getElementById('weight-food-icon'),
  weightFoodName: document.getElementById('weight-food-name'),
  weightFoodMacros: document.getElementById('weight-food-macros'),
  weightDisplayVal: document.getElementById('weight-display-val'),
  weightSlider: document.getElementById('weight-slider'),
  weightNumberInput: document.getElementById('weight-number-input'),
  weightCalcCals: document.getElementById('weight-calc-cals'),
  weightCalcProt: document.getElementById('weight-calc-prot'),
  weightCalcCarbs: document.getElementById('weight-calc-carbs'),
  weightCalcFat: document.getElementById('weight-calc-fat'),
  btnCancelWeight: document.getElementById('btn-cancel-weight'),
  btnConfirmWeight: document.getElementById('btn-confirm-weight'),
  
  // Library Elements
  librarySearch: document.getElementById('library-search'),
  libraryVegetableList: document.getElementById('library-vegetable-list'),
  libraryMeatList: document.getElementById('library-meat-list'),
  
  // Settings Elements
  settingsCalorieTarget: document.getElementById('settings-calorie-target'),
  settingsThemeSwitch: document.getElementById('settings-theme-switch'),
  btnResetData: document.getElementById('btn-reset-data')
};

// ----------------------------------------------------
// 1. Initialization and Core Setup
// ----------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateClock();
  setInterval(updateClock, 1000);
  
  setupNavigation();
  setupEventListeners();
  
  // Initial renders
  renderDashboard();
  renderLibrary();
  renderCalculator();
  
  // Replace icons in initial shell
  replaceIconsWithSVGs();
  
  // Register Service Worker for PWA
  registerServiceWorker();
});

// Update the mock Android status bar time
function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  
  // Format to HH:MM
  hours = hours < 10 ? '0' + hours : hours;
  minutes = minutes < 10 ? '0' + minutes : minutes;
  
  dom.statusTime.textContent = `${hours}:${minutes}`;
}

// Initialise Theme settings
function initTheme() {
  const mode = NutriDB.getThemeMode();
  state.themeMode = mode;
  document.documentElement.setAttribute('data-theme', mode);
  
  // Set UI elements state
  if (mode === 'light') {
    dom.themeToggleIcon.textContent = 'dark_mode';
    dom.settingsThemeSwitch.checked = false;
    document.querySelector('meta[name="theme-color"]').setAttribute('content', '#f7f6f9');
  } else {
    dom.themeToggleIcon.textContent = 'light_mode';
    dom.settingsThemeSwitch.checked = true;
    document.querySelector('meta[name="theme-color"]').setAttribute('content', '#14101c');
  }
}

// Register Offline Service Worker
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js')
        .then(reg => {
          console.log('Service Worker registered successfully!', reg.scope);
          
          // Check for service worker updates and auto-refresh page
          reg.addEventListener('updatefound', () => {
            const newWorker = reg.installing;
            if (newWorker) {
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                  console.log('New update installed. Reloading...');
                  window.location.reload();
                }
              });
            }
          });
        })
        .catch(err => console.log('Service Worker registration failed!', err));
    });
  }
}

// ----------------------------------------------------
// 2. Navigation & Views Switching
// ----------------------------------------------------

function setupNavigation() {
  dom.navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetView = item.getAttribute('data-view');
      switchView(targetView);
    });
  });
}

function switchView(viewName) {
  if (state.currentView === viewName) return;
  
  // Update nav state
  dom.navItems.forEach(item => {
    if (item.getAttribute('data-view') === viewName) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
  
  // Switch visible section with micro-animation
  dom.views.forEach(view => {
    if (view.id === `view-${viewName}`) {
      view.classList.add('active');
      // Perform screen specific re-renders
      if (viewName === 'dashboard') renderDashboard();
      if (viewName === 'library') renderLibrary();
      if (viewName === 'calc') renderCalculator();
    } else {
      view.classList.remove('active');
    }
  });
  
  state.currentView = viewName;
  document.getElementById('app-content').scrollTop = 0;
}

// ----------------------------------------------------
// 3. Theme & Settings Controls
// ----------------------------------------------------

function toggleThemeMode() {
  const newMode = state.themeMode === 'dark' ? 'light' : 'dark';
  state.themeMode = newMode;
  NutriDB.setThemeMode(newMode);
  
  document.documentElement.setAttribute('data-theme', newMode);
  dom.themeToggleIcon.textContent = newMode === 'dark' ? 'light_mode' : 'dark_mode';
  dom.settingsThemeSwitch.checked = newMode === 'dark';
  document.querySelector('meta[name="theme-color"]').setAttribute('content', newMode === 'dark' ? '#14101c' : '#f7f6f9');
}

// ----------------------------------------------------
// 4. Modal Bottom Sheets Handlers
// ----------------------------------------------------

function openBottomSheet(overlay, sheet) {
  overlay.classList.add('active');
  setTimeout(() => sheet.classList.add('active'), 50);
}

function closeBottomSheet(overlay, sheet) {
  sheet.classList.remove('active');
  setTimeout(() => overlay.classList.remove('active'), 250);
}

// ----------------------------------------------------
// 5. Dashboard Controller
// ----------------------------------------------------

function renderDashboard() {
  const stats = NutriDB.getDailyStats();
  const target = NutriDB.getDailyTarget();
  
  // 1. Calorie Circle Progress
  const caloriesLeft = Math.max(0, target - stats.calories);
  dom.dashboardCalories.textContent = caloriesLeft === 0 && stats.calories > target ? stats.calories - target : caloriesLeft;
  
  const textLabel = dom.dashboardCalories.nextElementSibling;
  if (stats.calories > target) {
    textLabel.textContent = 'kcal over';
    textLabel.style.color = 'var(--tertiary)';
  } else {
    textLabel.textContent = 'kcal left';
    textLabel.style.color = 'var(--on-surface-variant)';
  }
  
  // Ring offset Math
  const radius = 54;
  const circumference = 2 * Math.PI * radius; // 339.292
  const percentage = Math.min(1, stats.calories / target);
  const offset = circumference - (percentage * circumference);
  dom.dashboardProgressRing.style.strokeDashoffset = offset;
  
  // Set ring color to tertiary (warning) if exceeded limit
  if (stats.calories > target) {
    dom.dashboardProgressRing.style.stroke = 'var(--tertiary)';
  } else {
    dom.dashboardProgressRing.style.stroke = 'var(--primary)';
  }
  
  // 2. Macro Bar calculations (Relative standard values: e.g. Protein 120g, Carbs 250g, Fat 70g)
  const proteinGoal = 120;
  const carbsGoal = 250;
  const fatGoal = 70;
  
  dom.dashboardProteinVal.textContent = `${stats.protein}g / ${proteinGoal}g`;
  dom.dashboardProteinBar.style.width = `${Math.min(100, (stats.protein / proteinGoal) * 100)}%`;
  
  dom.dashboardCarbsVal.textContent = `${stats.carbs}g / ${carbsGoal}g`;
  dom.dashboardCarbsBar.style.width = `${Math.min(100, (stats.carbs / carbsGoal) * 100)}%`;
  
  dom.dashboardFatVal.textContent = `${stats.fat}g / ${fatGoal}g`;
  dom.dashboardFatBar.style.width = `${Math.min(100, (stats.fat / fatGoal) * 100)}%`;
  
  // 3. Render Log list
  dom.dashboardLogList.innerHTML = '';
  if (stats.meals.length === 0) {
    dom.dashboardLogList.innerHTML = `
      <div class="empty-state">
        <span class="material-symbols-rounded">restaurant</span>
        <p>No meals logged today. Use the calculator to begin!</p>
      </div>
    `;
    return;
  }
  
  stats.meals.forEach(meal => {
    const mealTime = new Date(meal.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const mealEl = document.createElement('div');
    mealEl.className = 'log-item';
    mealEl.innerHTML = `
      <div class="log-details">
        <div class="log-name">${meal.name}</div>
        <div class="log-sub">${mealTime} • P: ${meal.totalProtein}g C: ${meal.totalCarbs}g F: ${meal.totalFat}g</div>
      </div>
      <div class="log-actions">
        <div class="log-calories">${meal.totalCalories} kcal</div>
        <button class="icon-btn delete-log-btn" data-id="${meal.id}" style="color: var(--outline); padding: 6px;">
          <span class="material-symbols-rounded" style="font-size: 20px;">delete</span>
        </button>
      </div>
    `;
    
    // Attach deletion logic
    mealEl.querySelector('.delete-log-btn').addEventListener('click', (e) => {
      mealEl.classList.add('list-item-delete-anim');
      setTimeout(() => {
        NutriDB.deleteLoggedMeal(meal.id);
        renderDashboard();
      }, 300);
    });
    
    dom.dashboardLogList.appendChild(mealEl);
  });
  
  replaceIconsWithSVGs(dom.dashboardLogList);
}

// ----------------------------------------------------
// 6. Calorie Calculator Controller
// ----------------------------------------------------

function renderCalculator() {
  dom.calcIngredientList.innerHTML = '';
  
  if (state.calculatorIngredients.length === 0) {
    dom.calcIngredientList.innerHTML = `
      <div class="empty-state">
        <span class="material-symbols-rounded">flatware</span>
        <p>Add vegetables or meats to start calculating!</p>
      </div>
    `;
    dom.mealSaveForm.style.display = 'none';
    dom.btnSaveMeal.style.display = 'none';
    updateCalculatorTotals(0, 0, 0, 0);
    return;
  }
  
  // Show submit button
  dom.mealSaveForm.style.display = 'block';
  dom.btnSaveMeal.style.display = 'inline-flex';
  
  let totalCalories = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFat = 0;
  
  state.calculatorIngredients.forEach((itemWeight, index) => {
    const food = NutriDB.findItemById(itemWeight.id);
    if (!food) return;
    
    // Scale macro values
    const itemCals = Math.round((food.calories * itemWeight.weight) / 100);
    const itemProt = Math.round(((food.protein * itemWeight.weight) / 100) * 10) / 10;
    const itemCarbs = Math.round(((food.carbs * itemWeight.weight) / 100) * 10) / 10;
    const itemFat = Math.round(((food.fat * itemWeight.weight) / 100) * 10) / 10;
    
    totalCalories += itemCals;
    totalProtein += itemProt;
    totalCarbs += itemCarbs;
    totalFat += itemFat;
    
    const badgeClass = food.category === 'vegetable' ? 'badge-vegetable' : 'badge-meat';
    
    const ingredientEl = document.createElement('div');
    ingredientEl.className = 'ingredient-item';
    ingredientEl.style.display = 'block'; // Overwrite grid style to contain the slider
    
    ingredientEl.innerHTML = `
      <div style="display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 12px;">
        <div class="item-badge ${badgeClass}">
          <span class="material-symbols-rounded">${food.icon}</span>
        </div>
        <div class="item-details">
          <div class="item-name">${food.name}</div>
          <div class="item-macro-summary">${itemCals} kcal • P: ${itemProt}g C: ${itemCarbs}g F: ${itemFat}g</div>
        </div>
        <div class="item-actions">
          <div class="weight-input-container">
            <input type="number" class="weight-val ingredient-weight-input" data-index="${index}" value="${itemWeight.weight}" min="1" max="1000">
            <span class="weight-unit">g</span>
          </div>
          <button class="icon-btn remove-ingredient-btn" data-index="${index}" style="padding: 6px; color: var(--outline);">
            <span class="material-symbols-rounded" style="font-size: 20px;">close</span>
          </button>
        </div>
      </div>
      <div class="slider-container">
        <input type="range" class="md3-slider ingredient-weight-slider" data-index="${index}" min="1" max="1000" value="${itemWeight.weight}">
      </div>
    `;
    
    // Attach element listeners for weight adjustment
    const slider = ingredientEl.querySelector('.ingredient-weight-slider');
    const numberInput = ingredientEl.querySelector('.ingredient-weight-input');
    const deleteBtn = ingredientEl.querySelector('.remove-ingredient-btn');
    
    const syncWeights = (newVal) => {
      newVal = Math.max(1, Math.min(1000, parseInt(newVal, 10) || 0));
      state.calculatorIngredients[index].weight = newVal;
      renderCalculator();
    };
    
    slider.addEventListener('input', (e) => syncWeights(e.target.value));
    numberInput.addEventListener('change', (e) => syncWeights(e.target.value));
    deleteBtn.addEventListener('click', () => {
      state.calculatorIngredients.splice(index, 1);
      renderCalculator();
    });
    
    dom.calcIngredientList.appendChild(ingredientEl);
  });
  
  updateCalculatorTotals(totalCalories, totalProtein, totalCarbs, totalFat);
  replaceIconsWithSVGs(dom.calcIngredientList);
}

function updateCalculatorTotals(cals, prot, carbs, fat) {
  dom.calcTotalCalories.textContent = `${cals} kcal`;
  dom.calcTotalProtein.textContent = Math.round(prot * 10) / 10;
  dom.calcTotalCarbs.textContent = Math.round(carbs * 10) / 10;
  dom.calcTotalFat.textContent = Math.round(fat * 10) / 10;
}

function populateAddFoodSheet(searchQuery = '') {
  dom.foodSheetList.innerHTML = '';
  const allFoods = NutriDB.getAllFoods();
  
  // Sort: Custom items first, then vegetables, then meats
  allFoods.sort((a, b) => {
    if (a.isCustom && !b.isCustom) return -1;
    if (!a.isCustom && b.isCustom) return 1;
    return a.category.localeCompare(b.category);
  });
  
  const q = searchQuery.toLowerCase().trim();
  const filtered = allFoods.filter(food => food.name.toLowerCase().includes(q));

  if (filtered.length === 0) {
    dom.foodSheetList.innerHTML = `
      <div class="empty-state" style="padding: 20px;">
        <span class="material-symbols-rounded">search_off</span>
        <p>No matching foods found.</p>
      </div>
    `;
    return;
  }
  
  filtered.forEach(food => {
    const badgeColor = food.category === 'vegetable' ? 'var(--secondary)' : 'var(--tertiary)';
    const itemEl = document.createElement('div');
    itemEl.className = 'select-list-item';
    itemEl.innerHTML = `
      <div style="display: flex; align-items: center; gap: 12px;">
        <span class="material-symbols-rounded" style="color: ${badgeColor};">${food.icon}</span>
        <div>
          <div style="font-weight: 600; font-size: 14px;">${food.name}</div>
          <div style="font-size: 11px; color: var(--on-surface-variant);">${food.calories} kcal/100g</div>
        </div>
      </div>
      <span class="material-symbols-rounded" style="color: var(--primary);">add_circle</span>
    `;
    
    itemEl.addEventListener('click', () => {
      closeBottomSheet(dom.overlayAddFood, dom.sheetAddFood);
      openWeightInputSheet(food);
    });
    
    dom.foodSheetList.appendChild(itemEl);
  });
  
  replaceIconsWithSVGs(dom.foodSheetList);
}

function saveMealToLog() {
  if (state.calculatorIngredients.length === 0) return;
  
  const mealName = dom.calcMealName.value.trim() || 'Calculated Meal';
  
  // Aggregate nutrition metrics
  let totalCalories = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFat = 0;
  const mealItems = [];
  
  state.calculatorIngredients.forEach(itemWeight => {
    const food = NutriDB.findItemById(itemWeight.id);
    if (!food) return;
    
    const itemCals = (food.calories * itemWeight.weight) / 100;
    const itemProt = (food.protein * itemWeight.weight) / 100;
    const itemCarbs = (food.carbs * itemWeight.weight) / 100;
    const itemFat = (food.fat * itemWeight.weight) / 100;
    
    totalCalories += itemCals;
    totalProtein += itemProt;
    totalCarbs += itemCarbs;
    totalFat += itemFat;
    
    mealItems.push({
      id: food.id,
      name: food.name,
      weight: itemWeight.weight,
      calories: Math.round(itemCals),
      protein: Math.round(itemProt * 10) / 10,
      carbs: Math.round(itemCarbs * 10) / 10,
      fat: Math.round(itemFat * 10) / 10
    });
  });
  
  // Save log
  NutriDB.logMeal(mealName, mealItems, totalCalories, totalProtein, totalCarbs, totalFat);
  
  // Clear State and fields
  state.calculatorIngredients = [];
  dom.calcMealName.value = '';
  
  // Route to Dashboard to show success
  switchView('dashboard');
}

// ----------------------------------------------------
// 7. Food Library Controller
// ----------------------------------------------------

function renderLibrary(searchQuery = '') {
  dom.libraryVegetableList.innerHTML = '';
  dom.libraryMeatList.innerHTML = '';
  
  const q = searchQuery.toLowerCase().trim();
  const allFoods = NutriDB.getAllFoods();
  
  const filtered = allFoods.filter(food => food.name.toLowerCase().includes(q));
  
  let vegCount = 0;
  let meatCount = 0;
  
  filtered.forEach(food => {
    const badgeClass = food.category === 'vegetable' ? 'badge-vegetable' : 'badge-meat';
    const container = food.category === 'vegetable' ? dom.libraryVegetableList : dom.libraryMeatList;
    
    if (food.category === 'vegetable') vegCount++;
    else meatCount++;
    
    const foodEl = document.createElement('div');
    foodEl.className = 'ingredient-item';
    foodEl.innerHTML = `
      <div class="item-badge ${badgeClass}">
        <span class="material-symbols-rounded">${food.icon}</span>
      </div>
      <div class="item-details">
        <div class="item-name">${food.name} ${food.isCustom ? '<span style="font-size:10px; padding: 2px 6px; background:var(--primary-container); color:var(--on-primary-container); border-radius:10px; margin-left:4px;">Custom</span>' : ''}</div>
        <div class="item-macro-summary">${food.calories} kcal • P: ${food.protein}g C: ${food.carbs}g F: ${food.fat}g (per 100g)</div>
      </div>
      <div class="item-actions">
        ${food.isCustom ? `
          <button class="icon-btn delete-custom-btn" data-id="${food.id}" style="padding: 6px; color: var(--tertiary);">
            <span class="material-symbols-rounded" style="font-size: 20px;">delete</span>
          </button>
        ` : `
          <button class="icon-btn add-to-calc-direct-btn" data-id="${food.id}" style="padding: 6px; color: var(--primary);">
            <span class="material-symbols-rounded" style="font-size: 22px;">add_circle</span>
          </button>
        `}
      </div>
    `;
    
    // Attach listener
    if (food.isCustom) {
      foodEl.querySelector('.delete-custom-btn').addEventListener('click', () => {
        foodEl.classList.add('list-item-delete-anim');
        setTimeout(() => {
          NutriDB.deleteCustomItem(food.id);
          renderLibrary(dom.librarySearch.value);
        }, 300);
      });
    } else {
      foodEl.querySelector('.add-to-calc-direct-btn').addEventListener('click', () => {
        const alreadyAdded = state.calculatorIngredients.find(it => it.id === food.id);
        if (alreadyAdded) {
          alreadyAdded.weight += 100;
        } else {
          state.calculatorIngredients.push({ id: food.id, weight: 100 });
        }
        switchView('calc');
      });
    }
    
    container.appendChild(foodEl);
  });
  
  // Empty states for search outputs
  if (vegCount === 0) {
    dom.libraryVegetableList.innerHTML = `<div class="empty-state" style="padding: 15px;"><p>No vegetables found.</p></div>`;
  }
  if (meatCount === 0) {
    dom.libraryMeatList.innerHTML = `<div class="empty-state" style="padding: 15px;"><p>No meats found.</p></div>`;
  }
  
  replaceIconsWithSVGs(dom.libraryVegetableList);
  replaceIconsWithSVGs(dom.libraryMeatList);
}

function saveCustomItem() {
  const name = dom.customItemName.value.trim();
  const category = dom.customItemCategory.value;
  const calories = dom.customItemCalories.value;
  const protein = dom.customItemProtein.value;
  const carbs = dom.customItemCarbs.value;
  const fat = dom.customItemFat.value;
  
  if (!name) {
    alert('Please enter a food name.');
    return;
  }
  
  NutriDB.addCustomItem(name, category, calories, protein, carbs, fat);
  
  // Reset fields
  dom.customItemName.value = '';
  dom.customItemCalories.value = '';
  dom.customItemProtein.value = '';
  dom.customItemCarbs.value = '';
  dom.customItemFat.value = '';
  
  closeBottomSheet(dom.overlayCustomItem, dom.sheetCustomItem);
  renderLibrary();
}

// ----------------------------------------------------
// 8. Event Listeners Setup
// ----------------------------------------------------

function setupEventListeners() {
  // Theme Switching
  dom.themeToggle.addEventListener('click', toggleThemeMode);
  dom.settingsThemeSwitch.addEventListener('change', toggleThemeMode);
  
  // Dashboard - Log Food Directly
  dom.btnDashboardAddFood.addEventListener('click', () => {
    state.addFoodSource = 'dashboard';
    if (dom.sheetFoodSearch) dom.sheetFoodSearch.value = ''; // Clear search box
    populateAddFoodSheet();
    openBottomSheet(dom.overlayAddFood, dom.sheetAddFood);
  });

  // Bottom sheet - Add Food to Calc
  dom.btnAddIngredientSheet.addEventListener('click', () => {
    state.addFoodSource = 'calculator';
    if (dom.sheetFoodSearch) dom.sheetFoodSearch.value = ''; // Clear search box
    populateAddFoodSheet();
    openBottomSheet(dom.overlayAddFood, dom.sheetAddFood);
  });
  dom.btnCloseFoodSheet.addEventListener('click', () => {
    closeBottomSheet(dom.overlayAddFood, dom.sheetAddFood);
  });
  dom.overlayAddFood.addEventListener('click', (e) => {
    if (e.target === dom.overlayAddFood) closeBottomSheet(dom.overlayAddFood, dom.sheetAddFood);
  });
  
  if (dom.sheetFoodSearch) {
    dom.sheetFoodSearch.addEventListener('input', (e) => {
      populateAddFoodSheet(e.target.value);
    });
  }
  
  // Bottom sheet - Enter Weight
  dom.btnCloseWeightSheet.addEventListener('click', () => {
    closeBottomSheet(dom.overlayEnterWeight, dom.sheetEnterWeight);
  });
  dom.btnCancelWeight.addEventListener('click', () => {
    closeBottomSheet(dom.overlayEnterWeight, dom.sheetEnterWeight);
  });
  dom.overlayEnterWeight.addEventListener('click', (e) => {
    if (e.target === dom.overlayEnterWeight) closeBottomSheet(dom.overlayEnterWeight, dom.sheetEnterWeight);
  });
  
  // Weight slider change sync
  dom.weightSlider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value, 10);
    dom.weightNumberInput.value = val;
    dom.weightDisplayVal.textContent = `${val}g`;
    updateWeightPreview(val);
  });
  
  // Weight number input change sync
  dom.weightNumberInput.addEventListener('input', (e) => {
    let val = parseFloat(e.target.value) || 1;
    val = Math.max(1, Math.min(10000, val)); // Clamp max 10kg
    dom.weightSlider.value = Math.min(1000, val);
    dom.weightDisplayVal.textContent = `${val}g`;
    updateWeightPreview(val);
  });
  
  // Confirm weight button
  dom.btnConfirmWeight.addEventListener('click', confirmWeightInput);
  
  // Bottom sheet - Custom item creation
  dom.btnOpenCustomItemSheet.addEventListener('click', () => {
    openBottomSheet(dom.overlayCustomItem, dom.sheetCustomItem);
  });
  dom.btnCloseCustomSheet.addEventListener('click', () => {
    closeBottomSheet(dom.overlayCustomItem, dom.sheetCustomItem);
  });
  dom.overlayCustomItem.addEventListener('click', (e) => {
    if (e.target === dom.overlayCustomItem) closeBottomSheet(dom.overlayCustomItem, dom.sheetCustomItem);
  });
  dom.btnSaveCustomItem.addEventListener('click', saveCustomItem);
  
  // Save Meal Logic
  dom.btnSaveMeal.addEventListener('click', saveMealToLog);
  
  // Search logic
  dom.librarySearch.addEventListener('input', (e) => {
    renderLibrary(e.target.value);
  });
  
  // Settings: Change calorie target
  dom.settingsCalorieTarget.value = NutriDB.getDailyTarget();
  dom.settingsCalorieTarget.addEventListener('change', (e) => {
    const val = Math.max(500, Math.min(10000, parseInt(e.target.value, 10) || 2000));
    e.target.value = val;
    NutriDB.setDailyTarget(val);
    renderDashboard();
  });
  
  // Settings: Reset all data
  dom.btnResetData.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear your daily log logs and custom library database? This action is permanent.')) {
      localStorage.clear();
      initTheme();
      state.calculatorIngredients = [];
      renderDashboard();
      renderLibrary();
      renderCalculator();
      alert('Application database has been reset.');
    }
  });
}

// ----------------------------------------------------
// 8.5. Weight Input Overlay Functions
// ----------------------------------------------------

function openWeightInputSheet(food) {
  state.selectedFoodForWeight = food;
  
  // Set UI elements
  dom.weightFoodName.textContent = food.name;
  dom.weightFoodIcon.textContent = food.icon;
  dom.weightFoodIcon.style.color = food.category === 'vegetable' ? 'var(--secondary)' : 'var(--tertiary)';
  dom.weightFoodMacros.textContent = `${food.calories} kcal • P: ${food.protein}g C: ${food.carbs}g F: ${food.fat}g (per 100g)`;
  
  // Reset weight fields to default (100g)
  dom.weightSlider.value = 100;
  dom.weightNumberInput.value = 100;
  dom.weightDisplayVal.textContent = '100g';
  
  // Calculate preview nutrients
  updateWeightPreview(100);
  
  // Update button label depending on source
  if (state.addFoodSource === 'dashboard') {
    dom.btnConfirmWeight.innerHTML = `<span class="material-symbols-rounded">add</span> Add to Log`;
    dom.weightSheetTitle.textContent = 'Log Food to Dashboard';
  } else {
    dom.btnConfirmWeight.innerHTML = `<span class="material-symbols-rounded">add</span> Add to Recipe`;
    dom.weightSheetTitle.textContent = 'Add Ingredient to Recipe';
  }
  
  openBottomSheet(dom.overlayEnterWeight, dom.sheetEnterWeight);
  replaceIconsWithSVGs(dom.sheetEnterWeight);
}

function updateWeightPreview(weight) {
  const food = state.selectedFoodForWeight;
  if (!food) return;
  
  const cals = Math.round((food.calories * weight) / 100);
  const prot = Math.round(((food.protein * weight) / 100) * 10) / 10;
  const carbs = Math.round(((food.carbs * weight) / 100) * 10) / 10;
  const fat = Math.round(((food.fat * weight) / 100) * 10) / 10;
  
  dom.weightCalcCals.textContent = `${cals} kcal`;
  dom.weightCalcProt.textContent = `${prot}g`;
  dom.weightCalcCarbs.textContent = `${carbs}g`;
  dom.weightCalcFat.textContent = `${fat}g`;
}

function confirmWeightInput() {
  const food = state.selectedFoodForWeight;
  if (!food) return;
  
  const weight = parseFloat(dom.weightNumberInput.value) || 100;
  closeBottomSheet(dom.overlayEnterWeight, dom.sheetEnterWeight);
  
  if (state.addFoodSource === 'dashboard') {
    // Log directly to Dashboard as a single meal item
    const cals = (food.calories * weight) / 100;
    const prot = (food.protein * weight) / 100;
    const carbs = (food.carbs * weight) / 100;
    const fat = (food.fat * weight) / 100;
    
    // Save as a logged item
    const entryName = `${food.name} (${weight}g)`;
    
    NutriDB.logMeal(entryName, [{ ...food, weight }], cals, prot, carbs, fat);
    
    renderDashboard();
    switchView('dashboard');
  } else {
    // Add to calculator list
    const alreadyAdded = state.calculatorIngredients.find(it => it.id === food.id);
    if (alreadyAdded) {
      alreadyAdded.weight += weight;
    } else {
      state.calculatorIngredients.push({ id: food.id, weight: weight });
    }
    renderCalculator();
    switchView('calc');
  }
}

// ----------------------------------------------------
// 9. Offline Vector SVG Icons Dictionary & Replacer
// ----------------------------------------------------

const SVG_ICONS = {
  local_fire_department: '<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M12 2.69c.05.97-.24 1.83-.75 2.63-.51.8-1.25 1.4-2.12 1.85-.87.45-1.58.9-2.13 1.35C6.45 8.97 6 9.61 5.65 10.44c-.35.83-.52 1.83-.52 3.01 0 1.9.61 3.49 1.83 4.77C8.18 19.5 9.77 20.14 11.72 20.14c1.95 0 3.53-.64 4.74-1.92 1.21-1.28 1.82-2.87 1.82-4.77 0-.75-.08-1.5-.24-2.25-.16-.75-.42-1.46-.78-2.13s-.82-1.26-1.38-1.77c-.56-.51-1.23-.93-2.01-1.26a8.91 8.91 0 00-2.31-.59v3.01c0 1.25-.43 2.19-1.29 2.82-.86.63-1.89.95-3.09.95V11c1.2 0 2.1-.38 2.7-1.14.6-.76.9-1.74.9-2.94V2.69z"/></svg>',
  light_mode: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58a.996.996 0 000 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L7.4 4.58a.996.996 0 00-1.41 0zm11.05 11.05a.996.996 0 000 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06a.996.996 0 00-1.41 0zM7.05 18.06l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0zM18.06 7.05l-1.06-1.06c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41z"/></svg>',
  dark_mode: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12.3 22h-.1c-5.5 0-10-4.5-10-10 0-4.8 3.5-8.9 8.2-9.8.6-.1 1.2.3 1.3.9.1.6-.2 1.2-.8 1.4-3.5 1.1-5.9 4.4-5.9 8.1 0 4.4 3.6 8 8 8 3.7 0 7-2.4 8.1-5.9.2-.6.8-.9 1.4-.8.6.1 1 .7.9 1.3-.9 4.7-5 8.2-9.8 8.2z"/></svg>',
  signal_cellular_4_bar: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M2 22h20V2L2 22z"/></svg>',
  wifi: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 21l-12-12c4.4-4.4 10.4-6.8 16.8-4.4l-4.8 16.4z" opacity="0.3"/><path d="M12 21l-9-9c3.3-3.3 7.8-5 11.2-3.3L12 21z"/></svg>',
  battery_charging_80: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4zM11 20v-5.5H9L13 7v5.5h2L11 20z"/></svg>',
  dashboard: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>',
  calculate: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 4h5v2h-5V7zm0 3h5v2h-5v-2zm-5 0h2v2H7v-2zm0-3h2v2H7V7zm0 6h2v2H7v-2zm5 5h-2v-2h2v2zm5 0h-5v-2h5v2zm0-3h-2v-2h2v2z"/></svg>',
  menu_book: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M21 5c-1.11-.9-2.45-1-4-1s-2.9.1-4 1c-1.1-.9-2.45-1-4-1s-2.9.1-4 1v12.5c1.1-.9 2.45-1 4-1s2.9.1 4 1c1.1-.9 2.45-1 4-1s2.9.1 4 1V5zm-1.5 11.5c-1.1-.9-2.45-1-4-1s-2.9.1-4 1V6.5c1.1-.9 2.45-1 4-1s2.9.1 4 1v10zm-11-1c-1.55 0-2.9.1-4 1V6.5c1.1-.9 2.45-1 4-1s2.9.1 4 1v10c-1.1-.9-2.45-1-4-1z"/></svg>',
  settings: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>',
  delete: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>',
  delete_forever: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zm2.46-7.12l1.41-1.41L12 12.59l2.12-2.12 1.41 1.41L13.41 14l2.12 2.12-1.41 1.41L12 15.41l-2.12 2.12-1.41-1.41L10.59 14l-2.13-2.12zM15.5 4l-1-1h-5l-1 1H5v2h14V4z"/></svg>',
  add: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>',
  add_circle: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/></svg>',
  save: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"/></svg>',
  post_add: '<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M19 2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h4v-2H5V4h14v10h2V4c0-1.1-.9-2-2-2zm-2 11H7v2h10v-2zm-4 4H7v2h6v-2zm4-8H7v2h10V9zm4 9v-3h-2v3h-3v2h3v3h2v-3h3v-2h-3z"/></svg>',
  eco: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15.5c-3.03 0-5.5-2.47-5.5-5.5s2.47-5.5 5.5-5.5 5.5 2.47 5.5 5.5-2.47 5.5-5.5 5.5zm0-9c-1.93 0-3.5 1.57-3.5 3.5s1.57 3.5 3.5 3.5 3.5-1.57 3.5-3.5-1.57-3.5-3.5-3.5z"/></svg>',
  spa: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.01 21.49L2.39 11.88c-.78-.78-.78-2.05 0-2.83L12.01.43c.78-.78 2.05-.78 2.83 0l9.62 9.62c.78.78.78 2.05 0 2.83l-9.62 9.61c-.78.79-2.05.79-2.83 0zM12 18c3.31 0 6-2.69 6-6s-2.69-6-6-6-6 2.69-6 6 2.69 6 6 6z"/></svg>',
  restaurant: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3h-1V2h-2v9c0 1.95 1.41 3.58 3.25 3.93V22h2.5v-7.07C20.59 14.58 22 12.95 22 11V2h-4v4h-2z"/></svg>',
  restaurant_menu: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8.1 13.34l2.83-2.83L3.91 3.5c-1.56 1.56-1.56 4.09 0 5.66l4.19 4.18zm6.78-7.79c.93-.93 2.3-.93 3.22 0 .93.93.93 2.43 0 3.36l-4.14 4.14-3.22-3.22 4.14-4.28zM12 15.41l-2.12 2.12-5.66-5.66-2.12 2.12 7.78 7.78 2.12-2.12 7.78-7.78-2.12-2.12-5.66 5.66z"/></svg>',
  dinner_dining: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M9 2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2z"/></svg>',
  set_meal: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20.5 4c-.8 0-1.5.3-2.1.8l-1.2-1.2c-1.3-1.3-3.5-1.3-4.8 0L9.8 6.2c-.8-.5-1.8-.8-2.8-.8C4.1 5.4 1.7 7.8 1.7 10.8c0 1.7.8 3.2 2.1 4.2l-1.2 1.2c-.4.4-.4 1 0 1.4.2.2.5.3.7.3s.5-.1.7-.3l1.2-1.2c1 .7 2.2 1.1 3.5 1.1 3.5 0 6.3-2.8 6.3-6.3V9.8c1.3-.2 2.5-1.1 3.1-2.3.6 1.2 1.8 2.1 3.1 2.3v1.4c0 1.4-1.1 2.5-2.5 2.5h-1.4v2h1.4c2.5 0 4.5-2 4.5-4.5V8.4c-1.4-.2-2.5-1.1-3.1-2.3.6-.5 1.3-.8 2.1-.8 1.4 0 2.5 1.1 2.5 2.5v1.4h2V8.4c0-2.4-2-4.4-4.5-4.4zM12 11c0 2.2-1.8 4-4 4s-4-1.8-4-4 1.8-4 4-4 4 1.8 4 4z"/></svg>',
  lens: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="12" cy="12" r="8"/></svg>',
  brightness_low: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M20 8.69V4h-4.69L12 .69 8.69 4H4v4.69L.69 12 4 15.31V20h4.69L12 23.31 15.31 20H20v-4.69L23.31 12 20 8.69zM12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/></svg>',
  grain: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="10" cy="12" r="1.5"/><circle cx="14" cy="12" r="1.5"/><circle cx="12" cy="8" r="1.5"/><circle cx="12" cy="16" r="1.5"/><circle cx="6" cy="12" r="1"/><circle cx="18" cy="12" r="1"/><circle cx="12" cy="4" r="1"/><circle cx="12" cy="20" r="1"/></svg>',
  local_cafe: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.11 0 2-.9 2-2V5c0-1.11-.89-2-2-2zm0 5h-2V5h2v3zM2 21h16v2H2v-2z"/></svg>',
  water_drop: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
  local_drink: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M3 2l2.01 20.3c.06.6.56 1.05 1.17 1.05h11.64c.61 0 1.11-.45 1.17-1.05L21 2H3zm13.12 11.23l-3.32 3.32c-.44.44-1.16.44-1.6 0l-3.32-3.32c-.78-.78-.78-2.05 0-2.83 1.25-1.25 3.25-1.25 4.5 0 .39.39.39 1.03 0 1.41l-1.06 1.06c-.39.39-.39 1.03 0 1.41.39.39 1.03.39 1.41 0l1.06-1.06c1.25-1.25 3.25-1.25 4.5 0 .78.78.78 2.05 0 2.83z"/></svg>',
  rice_bowl: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19.66 11H4.34C3.6 11 3 11.6 3 12.34V14c0 3.31 2.69 6 6 6h6c3.31 0 6-2.69 6-6v-1.66c0-.74-.6-1.34-1.34-1.34zM12 2c-3.31 0-6 2.69-6 6h12c0-3.31-2.69-6-6-6z"/></svg>',
  cookie: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-3.5 12c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6c-.83 0-1.5-.67-1.5-1.5S9.17 5 10 5s1.5.67 1.5 1.5S10.83 8 10 8zm4 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6c-.83 0-1.5-.67-1.5-1.5S15.67 7 16.5 7s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>',
  egg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2C7.03 2 3 7.03 3 12s4.03 10 9 10 9-4.03 9-10S16.97 2 12 2zm0 16c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6zm-2-8c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z"/></svg>',
  nutrition: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2c-5.52 0-10 4.48-10 10s4.48 10 10 10 10-4.48 10-10-4.48-10-10-10zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm1-13h-2v6h6v-2h-4z"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>',
  search_off: '<svg viewBox="0 0 24 24" width="48" height="48" fill="currentColor"><path d="M2.81 2.81L1.39 4.22l3.41 3.41C3.69 8.91 3 10.62 3 12.5c0 4.97 4.03 9 9 9 1.88 0 3.59-.69 4.88-1.8l3.41 3.41 1.41-1.41L2.81 2.81zM12 19.5c-3.87 0-7-3.13-7-7 0-.97.2-1.9.56-2.74L14.74 19c-.84.36-1.77.56-2.74.56zm7.44-5.56l1.41 1.41c.4-.84.65-1.76.65-2.74l-2.06.02v1.31zm0-3.41L21 8.44C20.12 6.53 18.53 4.94 16.62 4.06L14.5 6.18A7.472 7.472 0 0012 5.5v-2c1.94 0 3.73.59 5.23 1.59l2.74-2.74 1.41 1.41-2.74 2.74c1 1.5 1.59 3.29 1.59 5.23l-2.04-.32zM12 7.5c1.93 0 3.5 1.57 3.5 3.5 0 .28-.05.54-.12.8l2.6 2.6c.64-1 .92-2.19.92-3.4 0-3.59-2.91-6.5-6.5-6.5-.28 0-.54.05-.8.12l2.6 2.6c.1-.03.2-.08.3-.08z"/></svg>'
};

function replaceIconsWithSVGs(container = document) {
  const icons = container.querySelectorAll('.material-symbols-rounded');
  icons.forEach(el => {
    const key = el.textContent.trim();
    if (SVG_ICONS[key]) {
      el.innerHTML = SVG_ICONS[key];
      el.style.display = 'inline-flex';
      el.style.alignItems = 'center';
      el.style.justifyContent = 'center';
      el.style.width = '1em';
      el.style.height = '1em';
    }
  });
}

