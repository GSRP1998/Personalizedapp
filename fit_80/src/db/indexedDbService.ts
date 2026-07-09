// Fit to 80 - Offline IndexedDB Database Service

const DB_NAME = 'FitTo80DB';
const DB_VERSION = 2; // Upgraded version for diet stores

export interface WeightRecord {
  date: string; // YYYY-MM-DD
  weight: number; // kg
  bmi: number;
}

export interface MeasurementRecord {
  date: string; // YYYY-MM-DD
  waist: number; // cm
  chest: number; // cm
  hip: number; // cm
  neck: number; // cm
}

export interface WorkoutHistoryRecord {
  id?: number;
  date: string; // YYYY-MM-DD
  sessionType: 'badminton' | 'strength' | 'hiit';
  duration: number; // minutes
  caloriesBurned: number; // kcal
  completedExercises?: Array<{
    name: string;
    sets: Array<{ reps: number; weight: number }>;
  }>;
}

export interface DailyStatsRecord {
  date: string; // YYYY-MM-DD
  steps: number;
  badmintonCompleted: boolean;
  strengthCompleted: boolean;
  hiitCompleted: boolean;
  stepsCompleted: boolean;
  stretchingCompleted: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  dateEarned: string | null; // YYYY-MM-DD or null if not earned
  achieved: boolean;
}

export interface FoodItemLog {
  id: string;
  name: string;
  weight: number; // grams
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface FoodLogRecord {
  id?: number;
  date: string; // YYYY-MM-DD
  name: string;
  timestamp: string;
  items: FoodItemLog[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
}

export interface CustomFoodRecord {
  id: string;
  name: string;
  category: 'vegetable' | 'meat';
  calories: number; // per 100g
  protein: number; // per 100g
  carbs: number; // per 100g
  fat: number; // per 100g
  icon: string;
  isCustom: boolean;
}

class IndexedDbService {
  private db: IDBDatabase | null = null;

  init(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      if (this.db) {
        resolve(this.db);
        return;
      }

      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = (event) => {
        console.error('Database failed to open:', event);
        reject('Error opening database');
      };

      request.onsuccess = (event) => {
        this.db = (event.target as IDBOpenDBRequest).result;
        resolve(this.db);
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;

        // Create Object Stores if they don't exist
        if (!db.objectStoreNames.contains('weight_history')) {
          db.createObjectStore('weight_history', { keyPath: 'date' });
        }
        if (!db.objectStoreNames.contains('measurements_history')) {
          db.createObjectStore('measurements_history', { keyPath: 'date' });
        }
        if (!db.objectStoreNames.contains('workout_history')) {
          db.createObjectStore('workout_history', { keyPath: 'id', autoIncrement: true });
        }
        if (!db.objectStoreNames.contains('daily_stats')) {
          db.createObjectStore('daily_stats', { keyPath: 'date' });
        }
        if (!db.objectStoreNames.contains('achievements')) {
          db.createObjectStore('achievements', { keyPath: 'id' });
        }
        
        // Diet Stores (NutriCalc integration)
        if (!db.objectStoreNames.contains('food_logs')) {
          db.createObjectStore('food_logs', { keyPath: 'id', autoIncrement: true });
        }
        if (!db.objectStoreNames.contains('custom_foods')) {
          db.createObjectStore('custom_foods', { keyPath: 'id' });
        }
      };
    });
  }

  private getStore(storeName: string, mode: IDBTransactionMode = 'readonly'): Promise<IDBObjectStore> {
    return this.init().then((db) => {
      const transaction = db.transaction(storeName, mode);
      return transaction.objectStore(storeName);
    });
  }

  // WEIGHT HISTORY METHODS
  saveWeight(record: WeightRecord): Promise<void> {
    return this.getStore('weight_history', 'readwrite').then((store) => {
      return new Promise((resolve, reject) => {
        const request = store.put(record);
        request.onsuccess = () => resolve();
        request.onerror = () => reject('Failed to save weight record');
      });
    });
  }

  getWeightHistory(): Promise<WeightRecord[]> {
    return this.getStore('weight_history').then((store) => {
      return new Promise((resolve, reject) => {
        const request = store.getAll();
        request.onsuccess = () => {
          const records = request.result as WeightRecord[];
          records.sort((a, b) => a.date.localeCompare(b.date));
          resolve(records);
        };
        request.onerror = () => reject('Failed to get weight history');
      });
    });
  }

  // MEASUREMENTS HISTORY METHODS
  saveMeasurements(record: MeasurementRecord): Promise<void> {
    return this.getStore('measurements_history', 'readwrite').then((store) => {
      return new Promise((resolve, reject) => {
        const request = store.put(record);
        request.onsuccess = () => resolve();
        request.onerror = () => reject('Failed to save measurements record');
      });
    });
  }

  getMeasurementsHistory(): Promise<MeasurementRecord[]> {
    return this.getStore('measurements_history').then((store) => {
      return new Promise((resolve, reject) => {
        const request = store.getAll();
        request.onsuccess = () => {
          const records = request.result as MeasurementRecord[];
          records.sort((a, b) => a.date.localeCompare(b.date));
          resolve(records);
        };
        request.onerror = () => reject('Failed to get measurements history');
      });
    });
  }

  // WORKOUT HISTORY METHODS
  addWorkoutRecord(record: WorkoutHistoryRecord): Promise<number> {
    return this.getStore('workout_history', 'readwrite').then((store) => {
      return new Promise((resolve, reject) => {
        const request = store.add(record);
        request.onsuccess = () => resolve(request.result as number);
        request.onerror = () => reject('Failed to add workout history record');
      });
    });
  }

  getWorkoutHistory(): Promise<WorkoutHistoryRecord[]> {
    return this.getStore('workout_history').then((store) => {
      return new Promise((resolve, reject) => {
        const request = store.getAll();
        request.onsuccess = () => {
          const records = request.result as WorkoutHistoryRecord[];
          records.sort((a, b) => b.date.localeCompare(a.date));
          resolve(records);
        };
        request.onerror = () => reject('Failed to get workout history');
      });
    });
  }

  // DAILY STATS METHODS
  saveDailyStats(record: DailyStatsRecord): Promise<void> {
    return this.getStore('daily_stats', 'readwrite').then((store) => {
      return new Promise((resolve, reject) => {
        const request = store.put(record);
        request.onsuccess = () => resolve();
        request.onerror = () => reject('Failed to save daily stats');
      });
    });
  }

  getDailyStats(date: string): Promise<DailyStatsRecord | null> {
    return this.getStore('daily_stats').then((store) => {
      return new Promise((resolve, reject) => {
        const request = store.get(date);
        request.onsuccess = () => resolve(request.result || null);
        request.onerror = () => reject('Failed to get daily stats');
      });
    });
  }

  getAllDailyStats(): Promise<DailyStatsRecord[]> {
    return this.getStore('daily_stats').then((store) => {
      return new Promise((resolve, reject) => {
        const request = store.getAll();
        request.onsuccess = () => {
          const records = request.result as DailyStatsRecord[];
          records.sort((a, b) => a.date.localeCompare(b.date));
          resolve(records);
        };
        request.onerror = () => reject('Failed to get all daily stats');
      });
    });
  }

  // DIET FOOD LOGS METHODS
  addFoodLog(record: FoodLogRecord): Promise<number> {
    return this.getStore('food_logs', 'readwrite').then((store) => {
      return new Promise((resolve, reject) => {
        const request = store.add(record);
        request.onsuccess = () => resolve(request.result as number);
        request.onerror = () => reject('Failed to add food log record');
      });
    });
  }

  getFoodLogs(): Promise<FoodLogRecord[]> {
    return this.getStore('food_logs').then((store) => {
      return new Promise((resolve, reject) => {
        const request = store.getAll();
        request.onsuccess = () => {
          const records = request.result as FoodLogRecord[];
          records.sort((a, b) => b.timestamp.localeCompare(a.timestamp)); // Latest first
          resolve(records);
        };
        request.onerror = () => reject('Failed to fetch food logs');
      });
    });
  }

  deleteFoodLog(id: number): Promise<void> {
    return this.getStore('food_logs', 'readwrite').then((store) => {
      return new Promise((resolve, reject) => {
        const request = store.delete(id);
        request.onsuccess = () => resolve();
        request.onerror = () => reject('Failed to delete food log');
      });
    });
  }

  // DIET CUSTOM FOOD METHODS
  saveCustomFood(record: CustomFoodRecord): Promise<void> {
    return this.getStore('custom_foods', 'readwrite').then((store) => {
      return new Promise((resolve, reject) => {
        const request = store.put(record);
        request.onsuccess = () => resolve();
        request.onerror = () => reject('Failed to save custom food item');
      });
    });
  }

  getCustomFoods(): Promise<CustomFoodRecord[]> {
    return this.getStore('custom_foods').then((store) => {
      return new Promise((resolve, reject) => {
        const request = store.getAll();
        request.onsuccess = () => resolve(request.result as CustomFoodRecord[]);
        request.onerror = () => reject('Failed to get custom food items');
      });
    });
  }

  deleteCustomFood(id: string): Promise<void> {
    return this.getStore('custom_foods', 'readwrite').then((store) => {
      return new Promise((resolve, reject) => {
        const request = store.delete(id);
        request.onsuccess = () => resolve();
        request.onerror = () => reject('Failed to delete custom food');
      });
    });
  }

  // ACHIEVEMENTS METHODS
  seedAchievements(): Promise<Achievement[]> {
    const defaultAchievements: Achievement[] = [
      { id: 'first_log', title: 'First Steps', description: 'Log your weight for the first time', dateEarned: null, achieved: false },
      { id: 'goal_weight', title: 'Fit to 80!', description: 'Achieve your target weight of 80 kg', dateEarned: null, achieved: false },
      { id: 'badminton_first', title: 'Badminton Ace', description: 'Complete a morning Badminton session', dateEarned: null, achieved: false },
      { id: 'strength_first', title: 'Iron Will', description: 'Complete a Strength Training workout', dateEarned: null, achieved: false },
      { id: 'hiit_first', title: 'HIIT Burner', description: 'Complete an Evening HIIT session', dateEarned: null, achieved: false },
      { id: 'steps_10k', title: 'Active Walker', description: 'Complete 10,000 steps in a single day', dateEarned: null, achieved: false },
      { id: 'all_checked', title: 'Perfect Day', description: 'Complete all 5 daily checklist goals', dateEarned: null, achieved: false },
      { id: 'streak_7', title: 'Unstoppable', description: 'Maintain a 7-day active fitness streak', dateEarned: null, achieved: false }
    ];

    return this.getStore('achievements', 'readwrite').then((store) => {
      return new Promise((resolve, reject) => {
        const checkRequest = store.getAll();
        checkRequest.onsuccess = () => {
          if (checkRequest.result.length === 0) {
            let count = 0;
            defaultAchievements.forEach((ach) => {
              const putReq = store.put(ach);
              putReq.onsuccess = () => {
                count++;
                if (count === defaultAchievements.length) {
                  resolve(defaultAchievements);
                }
              };
              putReq.onerror = () => reject('Failed seeding achievements');
            });
          } else {
            resolve(checkRequest.result as Achievement[]);
          }
        };
        checkRequest.onerror = () => reject('Failed checking achievements store');
      });
    });
  }

  getAchievements(): Promise<Achievement[]> {
    return this.getStore('achievements').then((store) => {
      return new Promise((resolve, reject) => {
        const request = store.getAll();
        request.onsuccess = () => resolve(request.result as Achievement[]);
        request.onerror = () => reject('Failed to fetch achievements');
      });
    });
  }

  unlockAchievement(id: string): Promise<void> {
    return this.getStore('achievements', 'readwrite').then((store) => {
      return new Promise((resolve, reject) => {
        const getReq = store.get(id);
        getReq.onsuccess = () => {
          const ach = getReq.result as Achievement;
          if (ach && !ach.achieved) {
            ach.achieved = true;
            ach.dateEarned = new Date().toISOString().split('T')[0];
            const putReq = store.put(ach);
            putReq.onsuccess = () => resolve();
            putReq.onerror = () => reject('Failed to update achievement');
          } else {
            resolve();
          }
        };
        getReq.onerror = () => reject('Failed to find achievement');
      });
    });
  }

  // DATABASE BACKUP & RESTORE
  exportDatabase(): Promise<string> {
    const backup: any = {};
    const stores = [
      'weight_history', 
      'measurements_history', 
      'workout_history', 
      'daily_stats', 
      'achievements', 
      'food_logs', 
      'custom_foods'
    ];
    
    return Promise.all(
      stores.map((storeName) =>
        this.getStore(storeName).then((store) => {
          return new Promise<void>((resolve, reject) => {
            const req = store.getAll();
            req.onsuccess = () => {
              backup[storeName] = req.result;
              resolve();
            };
            req.onerror = () => reject(`Failed to export ${storeName}`);
          });
        })
      )
    ).then(() => JSON.stringify(backup));
  }

  importDatabase(jsonString: string): Promise<void> {
    try {
      const data = JSON.parse(jsonString);
      const stores = [
        'weight_history', 
        'measurements_history', 
        'workout_history', 
        'daily_stats', 
        'achievements', 
        'food_logs', 
        'custom_foods'
      ];
      
      // Basic check
      for (const store of stores) {
        if (!data[store]) {
          return Promise.reject('Invalid database backup format');
        }
      }

      return Promise.all(
        stores.map((storeName) =>
          this.getStore(storeName, 'readwrite').then((store) => {
            return new Promise<void>((resolve, reject) => {
              const clearReq = store.clear();
              clearReq.onsuccess = () => {
                const records = data[storeName] as any[];
                if (records.length === 0) {
                  resolve();
                  return;
                }
                
                let count = 0;
                records.forEach((record) => {
                  const putReq = store.put(record);
                  putReq.onsuccess = () => {
                    count++;
                    if (count === records.length) resolve();
                  };
                  putReq.onerror = () => reject(`Failed putting to ${storeName}`);
                });
              };
              clearReq.onerror = () => reject(`Failed to clear store ${storeName}`);
            });
          })
        )
      ).then(() => {});
    } catch (e) {
      return Promise.reject('Error parsing database backup JSON');
    }
  }

  resetAllData(): Promise<void> {
    const stores = [
      'weight_history', 
      'measurements_history', 
      'workout_history', 
      'daily_stats', 
      'achievements', 
      'food_logs', 
      'custom_foods'
    ];
    return Promise.all(
      stores.map((storeName) =>
        this.getStore(storeName, 'readwrite').then((store) => {
          return new Promise<void>((resolve, reject) => {
            const req = store.clear();
            req.onsuccess = () => resolve();
            req.onerror = () => reject(`Failed clearing store ${storeName}`);
          });
        })
      )
    ).then(() => {
      return this.seedAchievements().then(() => {});
    });
  }
}

export const dbService = new IndexedDbService();
