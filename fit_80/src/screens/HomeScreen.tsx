import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Flame, Compass, Footprints, Utensils, Zap, Scale } from 'lucide-react';

export const HomeScreen: React.FC = () => {
  const {
    userProfile,
    todayDate,
    todayStats,
    toggleTodayChecklist,
    updateTodaySteps,
    addWeightLog,
    streak,
    motivationQuote,
    
    // Calorie stats today
    todayCalorieIntake,
    todayBurnedBadminton,
    todayBurnedStrength,
    todayBurnedHiit,
    todayBurnedSteps,
    todayBurnedTotal,
    calorieTarget
  } = useApp();

  const [weightInput, setWeightInput] = useState('');
  const [stepsInput, setStepsInput] = useState('');
  const [showLogModal, setShowLogModal] = useState<null | 'weight' | 'steps'>(null);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  };

  // Calculate checklist completion
  const checklistItems = [
    todayStats.badmintonCompleted,
    todayStats.strengthCompleted,
    todayStats.hiitCompleted,
    todayStats.stepsCompleted,
    todayStats.stretchingCompleted
  ];
  const completedCount = checklistItems.filter(Boolean).length;
  const checklistPercentage = Math.round((completedCount / 5) * 100);

  // SVG Progress Ring calculations for Checklist
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (checklistPercentage / 100) * circumference;

  // Weight Goal Progress (Starting: 102kg, Goal: 80kg)
  const startingWeight = 102;
  const goalWeight = 80;
  const currentWeight = userProfile.currentWeight;
  const totalWeightToLose = startingWeight - goalWeight; // 22kg
  const weightLost = startingWeight - currentWeight;
  const weightProgressPercent = Math.min(
    100,
    Math.max(0, Math.round((weightLost / totalWeightToLose) * 100))
  );

  const netCalories = todayCalorieIntake - todayBurnedTotal;

  const handleWeightSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weightInput);
    if (!isNaN(w) && w > 30 && w < 250) {
      await addWeightLog(w);
      setWeightInput('');
      setShowLogModal(null);
    }
  };

  const handleStepsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const s = parseInt(stepsInput);
    if (!isNaN(s) && s >= 0 && s < 100000) {
      await updateTodaySteps(s);
      setStepsInput('');
      setShowLogModal(null);
    }
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '20px' }}>
      {/* Header */}
      <div className="screen-header">
        <div>
          <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {formatDate(todayDate)}
          </span>
          <h1 style={{ marginTop: '2px', fontSize: '26px' }}>Fit to 80</h1>
        </div>
        
        {/* Streak Counter */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          background: 'rgba(249, 115, 22, 0.15)',
          padding: '8px 14px',
          borderRadius: '16px',
          border: '1px solid rgba(249, 115, 22, 0.3)',
          color: 'var(--color-hiit)',
          fontWeight: 700,
          fontSize: '14px'
        }}>
          <Flame size={18} fill="currentColor" />
          <span>{streak} Day Streak</span>
        </div>
      </div>

      <div className="screen-content">
        {/* Motivation Card */}
        <div className="glass-card-no-press" style={{
          background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.15) 0%, rgba(99, 102, 241, 0.05) 100%)',
          borderColor: 'rgba(168, 85, 247, 0.2)',
          padding: '16px 20px',
          display: 'flex',
          gap: '12px',
          alignItems: 'center'
        }}>
          <Compass className="pulse-primary" style={{ color: 'var(--primary-color)', flexShrink: 0 }} size={24} />
          <div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--primary-color)', fontWeight: 700 }}>Today's Focus</div>
            <div style={{ fontSize: '13px', color: 'var(--text-primary)', fontWeight: 500, lineHeight: 1.4 }}>"{motivationQuote}"</div>
          </div>
        </div>

        {/* ==================================================== */}
        {/* NEW DAILY CALORIE BALANCE SUMMARY DECK */}
        {/* ==================================================== */}
        <div className="glass-card-no-press" style={{ 
          background: 'linear-gradient(135deg, rgba(24, 24, 27, 0.7) 0%, rgba(15, 23, 42, 0.3) 100%)',
          borderColor: 'rgba(255, 255, 255, 0.06)'
        }}>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Zap size={14} style={{ color: 'var(--primary-color)' }} /> Calorie Balance Sheet
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', textAlign: 'center', marginBottom: '16px' }}>
            <div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>EATEN</div>
              <div style={{ fontSize: '20px', fontWeight: 800, marginTop: '4px', color: 'var(--tertiary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                <Utensils size={14} /> {todayCalorieIntake}
              </div>
              <span style={{ fontSize: '9px', color: 'var(--text-muted)' }}>Target: {calorieTarget}</span>
            </div>
            
            <div style={{ borderLeft: '1px solid rgba(255,255,255,0.06)', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>BURNED</div>
              <div style={{ fontSize: '20px', fontWeight: 800, marginTop: '4px', color: 'var(--color-hiit)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                <Flame size={14} fill="currentColor" /> {todayBurnedTotal}
              </div>
              <span style={{ fontSize: '9px', color: 'var(--text-muted)' }}>Workouts + Steps</span>
            </div>

            <div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>NET</div>
              <div style={{ 
                fontSize: '20px', 
                fontWeight: 900, 
                marginTop: '4px', 
                color: netCalories <= 0 ? 'var(--tertiary-color)' : 
                       netCalories > calorieTarget ? 'var(--error-color)' : 'var(--text-primary)'
              }}>
                {netCalories > 0 ? `+${netCalories}` : netCalories}
              </div>
              <span style={{ fontSize: '9px', color: 'var(--text-muted)' }}>Intake - Burned</span>
            </div>
          </div>

          {/* Calorie Net Progress Bar */}
          <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{
              width: `${Math.min(100, Math.max(0, (todayCalorieIntake / (calorieTarget || 2000)) * 100))}%`,
              height: '100%',
              background: todayCalorieIntake > calorieTarget ? 'var(--error-color)' : 'var(--tertiary-color)',
              borderRadius: '3px'
            }} />
          </div>
        </div>

        {/* ==================================================== */}
        {/* NEW DETAILED ACTIVITY-SPECIFIC CALORIES BURNED */}
        {/* ==================================================== */}
        <div className="glass-card-no-press" style={{ textAlign: 'left' }}>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '10px' }}>
            🔥 Calories Burned by Activity
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', fontSize: '12px' }}>
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px 8px', borderRadius: '12px', border: '1px solid var(--surface-border)', textAlign: 'center' }}>
              <span style={{ fontSize: '18px', display: 'block', marginBottom: '2px' }}>🏸</span>
              <span style={{ fontSize: '9px', color: 'var(--text-muted)', display: 'block', fontWeight: 600 }}>BADMINTON</span>
              <strong style={{ color: 'var(--color-badminton)', fontSize: '14px' }}>{todayBurnedBadminton} <span style={{ fontSize: '9px' }}>kc</span></strong>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px 8px', borderRadius: '12px', border: '1px solid var(--surface-border)', textAlign: 'center' }}>
              <span style={{ fontSize: '18px', display: 'block', marginBottom: '2px' }}>💪</span>
              <span style={{ fontSize: '9px', color: 'var(--text-muted)', display: 'block', fontWeight: 600 }}>STRENGTH</span>
              <strong style={{ color: 'var(--color-strength)', fontSize: '14px' }}>{todayBurnedStrength} <span style={{ fontSize: '9px' }}>kc</span></strong>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px 8px', borderRadius: '12px', border: '1px solid var(--surface-border)', textAlign: 'center' }}>
              <span style={{ fontSize: '18px', display: 'block', marginBottom: '2px' }}>🔥</span>
              <span style={{ fontSize: '9px', color: 'var(--text-muted)', display: 'block', fontWeight: 600 }}>HIIT</span>
              <strong style={{ color: 'var(--color-hiit)', fontSize: '14px' }}>{todayBurnedHiit} <span style={{ fontSize: '9px' }}>kc</span></strong>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px 8px', borderRadius: '12px', border: '1px solid var(--surface-border)', textAlign: 'center' }}>
              <span style={{ fontSize: '18px', display: 'block', marginBottom: '2px' }}>🚶</span>
              <span style={{ fontSize: '9px', color: 'var(--text-muted)', display: 'block', fontWeight: 600 }}>STEPS</span>
              <strong style={{ color: 'var(--color-steps)', fontSize: '14px' }}>{todayBurnedSteps} <span style={{ fontSize: '9px' }}>kc</span></strong>
            </div>
          </div>
        </div>

        {/* Dashboard Weight Stats */}
        <div className="glass-card-no-press" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '16px', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Weight Status</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', margin: '4px 0' }}>
              <span style={{ fontSize: '28px', fontWeight: 800 }}>{userProfile.currentWeight}</span>
              <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>kg</span>
            </div>
            
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              Goal: <strong style={{ color: 'var(--primary-color)' }}>{userProfile.goalWeight} kg</strong>
            </div>

            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              Current BMI: <strong style={{ color: userProfile.bmi > 30 ? 'var(--error-color)' : 'var(--tertiary-color)' }}>{userProfile.bmi}</strong> (Obese)
            </div>
          </div>

          {/* SVG Circular Checklist Ring */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'relative', width: '80px', height: '80px' }}>
              <svg width="80" height="80" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r={radius} fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="7" />
                <circle
                  cx="40"
                  cy="40"
                  r={radius}
                  fill="transparent"
                  stroke="var(--primary-color)"
                  strokeWidth="7"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className="progress-ring-circle"
                  style={{ filter: 'drop-shadow(0 0 4px var(--primary-glow))' }}
                />
              </svg>
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
              }}>
                <span style={{ fontSize: '16px', fontWeight: 800 }}>{checklistPercentage}%</span>
                <span style={{ fontSize: '8px', color: 'var(--text-muted)', fontWeight: 600 }}>DONE</span>
              </div>
            </div>
            <span style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '6px', fontWeight: 600 }}>
              {completedCount} / 5 Checked
            </span>
          </div>
        </div>

        {/* Journey Progress Bar */}
        <div className="glass-card-no-press">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', marginBottom: '8px' }}>
            <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>Journey to 80 kg Progress</span>
            <span style={{ color: 'var(--primary-color)', fontWeight: 700 }}>{weightProgressPercent}%</span>
          </div>
          <div style={{ height: '8px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{
              width: `${weightProgressPercent}%`,
              height: '100%',
              background: 'linear-gradient(90deg, var(--secondary-color) 0%, var(--primary-color) 100%)',
              borderRadius: '4px'
            }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-muted)', marginTop: '6px' }}>
            <span>Start (102 kg)</span>
            <span>Lost: {weightLost.toFixed(1)} kg</span>
            <span>Goal (80 kg)</span>
          </div>
        </div>

        {/* Quick Log Action Buttons */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
          <button 
            className="btn-secondary" 
            style={{ flex: 1, padding: '10px 16px', fontSize: '13px', borderRadius: '12px' }}
            onClick={() => setShowLogModal('weight')}
          >
            <Scale size={16} /> Log Weight
          </button>
          <button 
            className="btn-secondary" 
            style={{ flex: 1, padding: '10px 16px', fontSize: '13px', borderRadius: '12px' }}
            onClick={() => setShowLogModal('steps')}
          >
            <Footprints size={16} /> Log Steps
          </button>
        </div>

        {/* Log Weight/Steps In-line Forms */}
        {showLogModal === 'weight' && (
          <form onSubmit={handleWeightSubmit} className="glass-card-no-press animate-scale-in" style={{ borderColor: 'var(--primary-color)' }}>
            <h4 style={{ marginBottom: '8px' }}>Log Today's Weight</h4>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="number"
                step="0.1"
                placeholder="Weight in kg"
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
                className="form-input"
                required
                autoFocus
              />
              <button type="submit" className="btn-primary" style={{ padding: '8px 16px', borderRadius: '14px' }}>Save</button>
              <button type="button" className="btn-secondary" style={{ padding: '8px 16px', borderRadius: '14px' }} onClick={() => setShowLogModal(null)}>Cancel</button>
            </div>
          </form>
        )}

        {showLogModal === 'steps' && (
          <form onSubmit={handleStepsSubmit} className="glass-card-no-press animate-scale-in" style={{ borderColor: 'var(--primary-color)' }}>
            <h4 style={{ marginBottom: '8px' }}>Log Steps Walked</h4>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="number"
                placeholder="Number of steps"
                value={stepsInput}
                onChange={(e) => setStepsInput(e.target.value)}
                className="form-input"
                required
                autoFocus
              />
              <button type="submit" className="btn-primary" style={{ padding: '8px 16px', borderRadius: '14px' }}>Save</button>
              <button type="button" className="btn-secondary" style={{ padding: '8px 16px', borderRadius: '14px' }} onClick={() => setShowLogModal(null)}>Cancel</button>
            </div>
          </form>
        )}

        {/* Daily Checklist */}
        <h3 style={{ margin: '24px 0 12px 0', fontSize: '18px', textAlign: 'left' }}>Daily Checklist</h3>
        
        <div 
          onClick={() => toggleTodayChecklist('badmintonCompleted')}
          className={`checkbox-container ${todayStats.badmintonCompleted ? 'checked' : ''}`}
        >
          <div className="checkbox-box">
            {todayStats.badmintonCompleted && '✓'}
          </div>
          <span className="checkbox-label">🏸 1 Hour Badminton Completed</span>
        </div>

        <div 
          onClick={() => toggleTodayChecklist('strengthCompleted')}
          className={`checkbox-container ${todayStats.strengthCompleted ? 'checked' : ''}`}
        >
          <div className="checkbox-box">
            {todayStats.strengthCompleted && '✓'}
          </div>
          <span className="checkbox-label">💪 Strength Workout Completed</span>
        </div>

        <div 
          onClick={() => toggleTodayChecklist('hiitCompleted')}
          className={`checkbox-container ${todayStats.hiitCompleted ? 'checked' : ''}`}
        >
          <div className="checkbox-box">
            {todayStats.hiitCompleted && '✓'}
          </div>
          <span className="checkbox-label">🔥 Evening HIIT Completed</span>
        </div>

        <div 
          onClick={() => toggleTodayChecklist('stepsCompleted')}
          className={`checkbox-container ${todayStats.stepsCompleted ? 'checked' : ''}`}
        >
          <div className="checkbox-box">
            {todayStats.stepsCompleted && '✓'}
          </div>
          <span className="checkbox-label">🚶 10,000 Steps Completed</span>
        </div>

        <div 
          onClick={() => toggleTodayChecklist('stretchingCompleted')}
          className={`checkbox-container ${todayStats.stretchingCompleted ? 'checked' : ''}`}
        >
          <div className="checkbox-box">
            {todayStats.stretchingCompleted && '✓'}
          </div>
          <span className="checkbox-label">🧘 Stretching & Pelvic Tilt Exercises Completed</span>
        </div>
      </div>
    </div>
  );
};
