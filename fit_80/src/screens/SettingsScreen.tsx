import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Moon, 
  Sun, 
  FileText, 
  Trash2, 
  Download, 
  Upload, 
  AlertTriangle,
  Zap
} from 'lucide-react';

export const SettingsScreen: React.FC = () => {
  const {
    theme,
    toggleTheme,
    exportDb,
    importDb,
    resetProgress,
    weightHistory,
    measurementsHistory,
    workoutHistory,
    
    // Diet integration
    foodLogs,
    calorieTarget,
    updateCalorieTarget
  } = useApp();

  const [calorieTargetInput, setCalorieTargetInput] = useState(calorieTarget.toString());

  const [reminders, setReminders] = useState({
    morningWorkout: true,
    badminton: true,
    strength: true,
    hiit: true,
    stretch: true,
    weeklyWeight: true,
    monthlyMeasurement: true,
    water: true
  });

  const [showResetWarning, setShowResetWarning] = useState(false);

  // Sync inputs
  useEffect(() => {
    setCalorieTargetInput(calorieTarget.toString());
  }, [calorieTarget]);

  // Load reminders configuration
  useEffect(() => {
    const savedReminders = localStorage.getItem('fit_to_80_reminders');
    if (savedReminders) {
      setReminders(JSON.parse(savedReminders));
    }
  }, []);

  const handleToggleReminder = (key: keyof typeof reminders) => {
    const updated = {
      ...reminders,
      [key]: !reminders[key]
    };
    setReminders(updated);
    localStorage.setItem('fit_to_80_reminders', JSON.stringify(updated));
  };

  // Adjust daily intake target
  const handleSaveCalorieTarget = (e: React.FormEvent) => {
    e.preventDefault();
    const t = parseInt(calorieTargetInput);
    if (!isNaN(t) && t > 500 && t < 10000) {
      updateCalorieTarget(t);
      alert(`Daily Calorie Target updated to ${t} kcal!`);
    } else {
      alert('Please enter a valid calorie target between 500 and 10000.');
    }
  };

  // BACKUP DATABASE (JSON download)
  const handleBackup = async () => {
    try {
      const dataStr = await exportDb();
      const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
      
      const exportFileDefaultName = `fit_to_80_backup_${new Date().toISOString().split('T')[0]}.json`;
      
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
    } catch (e) {
      alert('Error exporting database backup');
    }
  };

  // RESTORE DATABASE (JSON upload)
  const handleRestore = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    const files = e.target.files;
    if (!files || files.length === 0) return;

    fileReader.readAsText(files[0], "UTF-8");
    fileReader.onload = async (event) => {
      try {
        const json = event.target?.result as string;
        const success = await importDb(json);
        if (success) {
          alert('Database restored successfully! Reloading...');
        } else {
          alert('Invalid backup file format');
        }
      } catch (err) {
        alert('Error restoring database backup');
      }
    };
  };

  // EXPORT PROGRESS TO EXCEL (CSV Blob download)
  const handleExportExcel = () => {
    try {
      // 1. Weight History CSV
      let csvContent = 'data:text/csv;charset=utf-8,';
      
      csvContent += '--- WEIGHT HISTORY ---\r\nDate,Weight (kg),BMI\r\n';
      weightHistory.forEach((w) => {
        csvContent += `${w.date},${w.weight},${w.bmi}\r\n`;
      });

      // 2. Measurements History CSV
      csvContent += '\r\n--- MEASUREMENTS HISTORY ---\r\nDate,Waist (cm),Chest (cm),Hip (cm),Neck (cm)\r\n';
      measurementsHistory.forEach((m) => {
        csvContent += `${m.date},${m.waist},${m.chest},${m.hip},${m.neck}\r\n`;
      });

      // 3. Workouts History CSV
      csvContent += '\r\n--- WORKOUT SESSIONS ---\r\nDate,Workout Type,Duration (min),Calories Burned (kcal)\r\n';
      workoutHistory.forEach((w) => {
        csvContent += `${w.date},${w.sessionType},${w.duration},${w.caloriesBurned}\r\n`;
      });

      // 4. Food Logs (NutriCalc) CSV
      csvContent += '\r\n--- FOOD INTAKE HISTORY ---\r\nDate,Meal Name,Logged Calories (kcal),Protein (g),Carbs (g),Fat (g),Items Eaten\r\n';
      foodLogs.forEach((log) => {
        const itemsStr = log.items.map(it => `${it.name} (${it.weight}g)`).join('; ');
        csvContent += `${log.date},"${log.name}",${log.totalCalories},${log.totalProtein},${log.totalCarbs},${log.totalFat},"${itemsStr}"\r\n`;
      });

      const encodedUri = encodeURI(csvContent);
      const exportFileDefaultName = `fit_to_80_progress_${new Date().toISOString().split('T')[0]}.csv`;
      
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', encodedUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
    } catch (e) {
      alert('Error exporting progress details');
    }
  };

  // EXPORT TO PDF (Triggers Print layout)
  const handleExportPdf = () => {
    window.print();
  };

  const handleResetConfirm = async () => {
    await resetProgress();
    setShowResetWarning(false);
    alert('All progress resets complete!');
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '30px' }}>
      {/* Header */}
      <div className="screen-header">
        <div>
          <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>App Control</span>
          <h1 style={{ marginTop: '2px', fontSize: '26px' }}>Settings</h1>
        </div>
      </div>

      <div className="screen-content" style={{ textAlign: 'left' }}>
        {/* Theme Settings */}
        <h3 style={{ fontSize: '15px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '10px' }}>Theme Selection</h3>
        <div className="glass-card-no-press" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
            <span style={{ fontSize: '15px', fontWeight: 600 }}>Theme Mode: <strong style={{ color: 'var(--primary-color)' }}>{theme.toUpperCase()}</strong></span>
          </div>
          <button onClick={toggleTheme} className="btn-secondary" style={{ padding: '6px 14px', fontSize: '13px', borderRadius: '10px' }}>
            Switch Theme
          </button>
        </div>

        {/* Calorie Settings */}
        <h3 style={{ fontSize: '15px', color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '24px', marginBottom: '10px' }}>Diet Configurations</h3>
        <div className="glass-card-no-press" style={{ padding: '16px' }}>
          <form onSubmit={handleSaveCalorieTarget} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Zap size={15} style={{ color: 'var(--primary-color)' }} /> Daily Calorie Intake Target (kcal)
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="number"
                value={calorieTargetInput}
                onChange={(e) => setCalorieTargetInput(e.target.value)}
                className="form-input"
                placeholder="e.g. 2000"
                min="500"
                max="10000"
                required
              />
              <button type="submit" className="btn-primary" style={{ padding: '8px 18px', borderRadius: '14px', fontSize: '13px' }}>
                Save
              </button>
            </div>
          </form>
        </div>

        {/* Database backup restore */}
        <h3 style={{ fontSize: '15px', color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '24px', marginBottom: '10px' }}>Database Controls</h3>
        <div className="glass-card-no-press" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          
          <button onClick={handleBackup} className="btn-secondary" style={{ justifyContent: 'flex-start', padding: '14px 18px', width: '100%' }}>
            <Download size={18} /> Export Local JSON Database
          </button>

          {/* Hidden file input for restore */}
          <label className="btn-secondary" style={{ justifyContent: 'flex-start', padding: '14px 18px', width: '100%', cursor: 'pointer' }}>
            <Upload size={18} /> Restore Database from JSON file
            <input 
              type="file" 
              accept=".json" 
              onChange={handleRestore} 
              style={{ display: 'none' }} 
            />
          </label>
        </div>

        {/* Report Exports */}
        <h3 style={{ fontSize: '15px', color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '24px', marginBottom: '10px' }}>Progress Reports</h3>
        <div className="glass-card-no-press" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button onClick={handleExportExcel} className="btn-secondary" style={{ justifyContent: 'flex-start', padding: '14px 18px', width: '100%' }}>
            <FileText size={18} /> Export History to Excel (CSV)
          </button>
          
          <button onClick={handleExportPdf} className="btn-secondary" style={{ justifyContent: 'flex-start', padding: '14px 18px', width: '100%' }}>
            <FileText size={18} /> Export Progress Report to PDF
          </button>
        </div>

        {/* Offline Reminders settings */}
        <h3 style={{ fontSize: '15px', color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '24px', marginBottom: '10px' }}>Offline Reminders</h3>
        <div className="glass-card-no-press" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px', padding: '6px 0' }}>
            <span>🌅 Morning Workout Reminder</span>
            <button 
              onClick={() => handleToggleReminder('morningWorkout')}
              style={{ border: 'none', background: reminders.morningWorkout ? 'var(--primary-color)' : 'rgba(255,255,255,0.05)', color: reminders.morningWorkout ? 'white' : 'var(--text-muted)', padding: '4px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: 700 }}
            >
              {reminders.morningWorkout ? 'ON' : 'OFF'}
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px', padding: '6px 0', borderTop: '1px solid rgba(255,255,255,0.03)' }}>
            <span>🏸 Badminton Session Reminder</span>
            <button 
              onClick={() => handleToggleReminder('badminton')}
              style={{ border: 'none', background: reminders.badminton ? 'var(--primary-color)' : 'rgba(255,255,255,0.05)', color: reminders.badminton ? 'white' : 'var(--text-muted)', padding: '4px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: 700 }}
            >
              {reminders.badminton ? 'ON' : 'OFF'}
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px', padding: '6px 0', borderTop: '1px solid rgba(255,255,255,0.03)' }}>
            <span>💪 Strength Training Reminder</span>
            <button 
              onClick={() => handleToggleReminder('strength')}
              style={{ border: 'none', background: reminders.strength ? 'var(--primary-color)' : 'rgba(255,255,255,0.05)', color: reminders.strength ? 'white' : 'var(--text-muted)', padding: '4px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: 700 }}
            >
              {reminders.strength ? 'ON' : 'OFF'}
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px', padding: '6px 0', borderTop: '1px solid rgba(255,255,255,0.03)' }}>
            <span>🔥 Evening HIIT Reminder</span>
            <button 
              onClick={() => handleToggleReminder('hiit')}
              style={{ border: 'none', background: reminders.hiit ? 'var(--primary-color)' : 'rgba(255,255,255,0.05)', color: reminders.hiit ? 'white' : 'var(--text-muted)', padding: '4px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: 700 }}
            >
              {reminders.hiit ? 'ON' : 'OFF'}
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px', padding: '6px 0', borderTop: '1px solid rgba(255,255,255,0.03)' }}>
            <span>🧘 Stretching & Flexibility Alert</span>
            <button 
              onClick={() => handleToggleReminder('stretch')}
              style={{ border: 'none', background: reminders.stretch ? 'var(--primary-color)' : 'rgba(255,255,255,0.05)', color: reminders.stretch ? 'white' : 'var(--text-muted)', padding: '4px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: 700 }}
            >
              {reminders.stretch ? 'ON' : 'OFF'}
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px', padding: '6px 0', borderTop: '1px solid rgba(255,255,255,0.03)' }}>
            <span>⚖️ Weekly Weight Check-in</span>
            <button 
              onClick={() => handleToggleReminder('weeklyWeight')}
              style={{ border: 'none', background: reminders.weeklyWeight ? 'var(--primary-color)' : 'rgba(255,255,255,0.05)', color: reminders.weeklyWeight ? 'white' : 'var(--text-muted)', padding: '4px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: 700 }}
            >
              {reminders.weeklyWeight ? 'ON' : 'OFF'}
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px', padding: '6px 0', borderTop: '1px solid rgba(255,255,255,0.03)' }}>
            <span>📏 Monthly Measurement Reminder</span>
            <button 
              onClick={() => handleToggleReminder('monthlyMeasurement')}
              style={{ border: 'none', background: reminders.monthlyMeasurement ? 'var(--primary-color)' : 'rgba(255,255,255,0.05)', color: reminders.monthlyMeasurement ? 'white' : 'var(--text-muted)', padding: '4px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: 700 }}
            >
              {reminders.monthlyMeasurement ? 'ON' : 'OFF'}
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px', padding: '6px 0', borderTop: '1px solid rgba(255,255,255,0.03)' }}>
            <span>💧 Water Hydration Alert</span>
            <button 
              onClick={() => handleToggleReminder('water')}
              style={{ border: 'none', background: reminders.water ? 'var(--primary-color)' : 'rgba(255,255,255,0.05)', color: reminders.water ? 'white' : 'var(--text-muted)', padding: '4px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: 700 }}
            >
              {reminders.water ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        {/* Danger zone */}
        <h3 style={{ fontSize: '15px', color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '24px', marginBottom: '10px' }}>Danger Zone</h3>
        
        {showResetWarning ? (
          <div className="glass-card-no-press" style={{ borderColor: 'var(--error-color)', background: 'rgba(239, 68, 68, 0.08)' }}>
            <h4 style={{ color: 'var(--error-color)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
              <AlertTriangle size={18} /> CRITICAL RESET WARNING
            </h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              This will permanently delete all weights, measurements, calendars, eaten food logs, and achievements. This action cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={handleResetConfirm} className="btn-primary" style={{ background: 'var(--error-color)', boxShadow: '0 4px 12px rgba(239, 68, 68, 0.2)' }}>
                Yes, Clear Everything
              </button>
              <button onClick={() => setShowResetWarning(false)} className="btn-secondary">
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button 
            onClick={() => setShowResetWarning(true)} 
            className="btn-secondary" 
            style={{ 
              borderColor: 'var(--error-color)', 
              color: 'var(--error-color)', 
              justifyContent: 'flex-start', 
              padding: '14px 18px', 
              width: '100%' 
            }}
          >
            <Trash2 size={18} /> Reset All Offline Progress
          </button>
        )}
      </div>
    </div>
  );
};
