import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Award, Ruler, Flame, TrendingDown, Activity, Zap, ShieldAlert, CheckCircle2, ChevronRight } from 'lucide-react';

export const ProgressScreen: React.FC = () => {
  const {
    weightHistory,
    measurementsHistory,
    workoutHistory,
    dailyStatsList,
    achievements,
    addMeasurementLog,
    
    // Diet context variables
    foodLogs
  } = useApp();

  const [waist, setWaist] = useState('');
  const [chest, setChest] = useState('');
  const [hip, setHip] = useState('');
  const [neck, setNeck] = useState('');
  const [showLogMeasurements, setShowLogMeasurements] = useState(false);

  // Statistics calculations
  const totalSessions = workoutHistory.length;
  const badmintonSessions = workoutHistory.filter(w => w.sessionType === 'badminton').length;
  const strengthSessions = workoutHistory.filter(w => w.sessionType === 'strength').length;
  const hiitSessions = workoutHistory.filter(w => w.sessionType === 'hiit').length;

  const totalCaloriesBurned = workoutHistory.reduce((sum, w) => sum + w.caloriesBurned, 0) + 
                             dailyStatsList.reduce((sum, d) => sum + Math.round((d.steps / 1000) * 40), 0); // 40kcal per 1000 steps

  const totalStepsWalked = dailyStatsList.reduce((sum, d) => sum + d.steps, 0);

  const lowestWeight = weightHistory.length > 0 
    ? Math.min(...weightHistory.map(w => w.weight)) 
    : 102;
  const startingWeight = 102;
  const totalLost = startingWeight - lowestWeight;

  // ----------------------------------------------------
  // WEEKLY CALORIE DEFICIT & WEIGHT LOSS MATHEMATICS
  // ----------------------------------------------------
  const getWeeklyAdvising = () => {
    const dates: string[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      dates.push(d.toISOString().split('T')[0]);
    }

    let totalWeeklyIntake = 0;
    let totalWeeklyBurn = 0;
    
    const dayBreakdowns = dates.map(dateStr => {
      // 1. Calories Eaten on this date
      const eatenToday = foodLogs
        .filter(f => f.date === dateStr)
        .reduce((sum, f) => sum + f.totalCalories, 0);

      // 2. Calories Burned on this date (Workouts)
      const workoutsToday = workoutHistory.filter(w => w.date === dateStr);
      const badmintonBurn = workoutsToday.filter(w => w.sessionType === 'badminton').reduce((sum, w) => sum + w.caloriesBurned, 0);
      const strengthBurn = workoutsToday.filter(w => w.sessionType === 'strength').reduce((sum, w) => sum + w.caloriesBurned, 0);
      const hiitBurn = workoutsToday.filter(w => w.sessionType === 'hiit').reduce((sum, w) => sum + w.caloriesBurned, 0);

      // Steps burn
      const stepsRecord = dailyStatsList.find(d => d.date === dateStr);
      const steps = stepsRecord ? stepsRecord.steps : 0;
      const stepsBurn = Math.round((steps / 1000) * 40);

      const dayBurn = badmintonBurn + strengthBurn + hiitBurn + stepsBurn;
      const dayDeficit = dayBurn - eatenToday; // Burn - Intake = Deficit

      totalWeeklyIntake += eatenToday;
      totalWeeklyBurn += dayBurn;

      // Extract day initials
      const parsedDate = new Date(dateStr);
      const dayName = parsedDate.toLocaleDateString('en-US', { weekday: 'short' });

      return {
        dateLabel: dayName,
        intake: eatenToday,
        burn: dayBurn,
        deficit: dayDeficit
      };
    });

    const totalDeficit = totalWeeklyBurn - totalWeeklyIntake;
    
    // Fat loss math: 7,700 kcal deficit = 1 kg fat lost
    const estFatLoss = totalDeficit > 0 ? parseFloat((totalDeficit / 7700).toFixed(2)) : 0;

    // Target Deficits
    const target05kg = 3850; // 3850 kcal = 0.5kg loss
    const target1kg = 7700;  // 7700 kcal = 1.0kg loss

    let adviceCategory: 'under' | 'optimal' | 'steep' = 'under';
    let coachingNotes = '';

    if (totalDeficit < target05kg) {
      adviceCategory = 'under';
      const remainingFor05 = target05kg - totalDeficit;
      coachingNotes = `Your weekly deficit of ${totalDeficit.toLocaleString()} kcal is below the 0.5 kg loss target by ${remainingFor05.toLocaleString()} kcal. To reach it, try to increase your daily steps (target 10,000 steps) or adjust your food portions slightly by cutting 200–300 kcal per day (e.g. reduce rice/oats weight, switch to majjiga).`;
    } else if (totalDeficit >= target05kg && totalDeficit <= 8500) {
      adviceCategory = 'optimal';
      coachingNotes = `Superb job! You are in the optimal calorie deficit zone. At this rate of ${estFatLoss} kg of fat loss per week, you are preserving muscle mass and lowering your blood pressure safely. Keep the same plan going!`;
    } else {
      adviceCategory = 'steep';
      coachingNotes = `Warning: Your weekly deficit of ${totalDeficit.toLocaleString()} kcal is very high. Losing weight too quickly (> 1 kg/week) can lead to muscle loss and fatigue. Make sure you are eating enough protein (e.g. Yogabar oats, Soya Chunks, boiled eggs) to support recovery.`;
    }

    return {
      dayBreakdowns,
      totalWeeklyIntake,
      totalWeeklyBurn,
      totalDeficit,
      estFatLoss,
      adviceCategory,
      coachingNotes,
      target05kg,
      target1kg
    };
  };

  const advice = getWeeklyAdvising();

  const handleMeasurementsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(waist);
    const c = parseFloat(chest);
    const h = parseFloat(hip);
    const n = parseFloat(neck);
    if (!isNaN(w) && !isNaN(c) && !isNaN(h) && !isNaN(n)) {
      await addMeasurementLog(w, c, h, n);
      setWaist('');
      setChest('');
      setHip('');
      setNeck('');
      setShowLogMeasurements(false);
      alert('Measurements Logged Successfully!');
    }
  };

  // ----------------------------------------------------
  // OFFLINE SVG WEIGHT LINE CHART GENERATION
  // ----------------------------------------------------
  const renderWeightChart = () => {
    const data = [...weightHistory];
    
    // If no history, add starting weight for display
    if (data.length === 0) {
      data.push({ date: 'Start', weight: 102, bmi: 34.5 });
    }
    
    // Always append starting point if not present to show progress
    if (data.length === 1 && data[0].date !== 'Start') {
      data.unshift({ date: 'Start', weight: 102, bmi: 34.5 });
    }

    const width = 380;
    const height = 150;
    const padding = 20;

    const minWeight = 75; // Always show down to 75
    const maxWeight = 105; // Always show up to 105
    const yRange = maxWeight - minWeight;

    const points = data.map((d, index) => {
      const x = padding + (index / (data.length - 1 || 1)) * (width - 2 * padding);
      const y = height - padding - ((d.weight - minWeight) / yRange) * (height - 2 * padding);
      return { x, y, label: `${d.weight}kg`, date: d.date.substring(5) };
    });

    const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

    return (
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} style={{ background: 'rgba(0,0,0,0.15)', borderRadius: '16px', padding: '10px' }}>
        {/* Grid lines */}
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />

        {/* Goal line (80kg) */}
        {(() => {
          const goalY = height - padding - ((80 - minWeight) / yRange) * (height - 2 * padding);
          return (
            <>
              <line x1={padding} y1={goalY} x2={width - padding} y2={goalY} stroke="var(--primary-color)" strokeWidth="1.5" strokeDasharray="3,3" />
              <text x={width - 45} y={goalY - 4} fill="var(--primary-color)" fontSize="8" fontWeight="bold">Goal (80kg)</text>
            </>
          );
        })()}

        {/* Plot line */}
        <path d={linePath} fill="none" stroke="var(--secondary-color)" strokeWidth="3" strokeLinecap="round" />

        {/* Data Points */}
        {points.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="4" fill="var(--secondary-color)" stroke="white" strokeWidth="1" />
            {/* Draw text label for every point if data size is small, or just first & last */}
            {(data.length < 8 || i === 0 || i === data.length - 1) && (
              <text x={p.x} y={p.y - 8} fill="white" fontSize="9" fontWeight="bold" textAnchor="middle">
                {p.label}
              </text>
            )}
            {/* Date label */}
            <text x={p.x} y={height - 4} fill="var(--text-muted)" fontSize="8" textAnchor="middle">
              {p.date}
            </text>
          </g>
        ))}
      </svg>
    );
  };

  // ----------------------------------------------------
  // OFFLINE SVG STEPS BAR CHART GENERATION
  // ----------------------------------------------------
  const renderStepsChart = () => {
    // Get last 7 days of step stats
    const last7Stats = [...dailyStatsList].slice(-7);
    while (last7Stats.length < 7) {
      // Pad empty days
      last7Stats.unshift({
        date: `Day -${7 - last7Stats.length}`,
        steps: 0,
        badmintonCompleted: false,
        strengthCompleted: false,
        hiitCompleted: false,
        stepsCompleted: false,
        stretchingCompleted: false
      });
    }

    const width = 380;
    const height = 120;
    const padding = 20;
    const barWidth = 25;
    const maxSteps = 15000;

    return (
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} style={{ background: 'rgba(0,0,0,0.15)', borderRadius: '16px', padding: '10px' }}>
        {/* 10K Target line */}
        {(() => {
          const targetY = height - padding - (10000 / maxSteps) * (height - 2 * padding);
          return (
            <>
              <line x1={padding} y1={targetY} x2={width - padding} y2={targetY} stroke="var(--color-steps)" strokeWidth="1" strokeDasharray="2,2" />
              <text x={padding} y={targetY - 4} fill="var(--color-steps)" fontSize="8" fontWeight="bold">10K Target</text>
            </>
          );
        })()}

        {/* Bars */}
        {last7Stats.map((d, i) => {
          const x = padding + 15 + i * ((width - 2 * padding - 30) / 6);
          const barHeight = (Math.min(d.steps, maxSteps) / maxSteps) * (height - 2 * padding);
          const y = height - padding - barHeight;

          return (
            <g key={i}>
              {/* Bar */}
              <rect
                x={x - barWidth / 2}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={d.steps >= 10000 ? 'var(--color-steps)' : 'rgba(255,255,255,0.1)'}
                rx="4"
                style={{ transition: 'all 0.5s' }}
              />
              {/* Value text inside/above */}
              <text x={x} y={y - 4} fill="white" fontSize="8" fontWeight="bold" textAnchor="middle">
                {d.steps > 0 ? `${Math.round(d.steps/1000)}k` : '0'}
              </text>
              {/* Date text */}
              <text x={x} y={height - 4} fill="var(--text-muted)" fontSize="8" textAnchor="middle">
                {d.date.substring(8)}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '30px' }}>
      {/* Header */}
      <div className="screen-header">
        <div>
          <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Statistics</span>
          <h1 style={{ marginTop: '2px', fontSize: '26px' }}>Progress Tracker</h1>
        </div>
      </div>

      <div className="screen-content">
        {/* Core Stats Overview */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '16px' }}>
          <div className="glass-card-no-press" style={{ padding: '12px', marginBottom: 0, textAlign: 'center' }}>
            <Activity style={{ color: 'var(--color-strength)', marginBottom: '4px' }} size={20} />
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700 }}>SESSIONS</div>
            <div style={{ fontSize: '18px', fontWeight: 800, marginTop: '2px' }}>{totalSessions}</div>
          </div>
          
          <div className="glass-card-no-press" style={{ padding: '12px', marginBottom: 0, textAlign: 'center' }}>
            <Flame style={{ color: 'var(--color-hiit)', marginBottom: '4px' }} size={20} />
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700 }}>EST. BURN</div>
            <div style={{ fontSize: '18px', fontWeight: 800, marginTop: '2px' }}>{totalCaloriesBurned.toLocaleString()} <span style={{ fontSize: '10px' }}>kcal</span></div>
          </div>

          <div className="glass-card-no-press" style={{ padding: '12px', marginBottom: 0, textAlign: 'center' }}>
            <TrendingDown style={{ color: 'var(--primary-color)', marginBottom: '4px' }} size={20} />
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700 }}>WT. LOST</div>
            <div style={{ fontSize: '18px', fontWeight: 800, marginTop: '2px' }}>-{totalLost.toFixed(1)} <span style={{ fontSize: '10px' }}>kg</span></div>
          </div>
        </div>

        {/* ==================================================== */}
        {/* NEW WEEKLY CALORIE DEFICIT & WEIGHT LOSS ADVISOR */}
        {/* ==================================================== */}
        <div className="glass-card-no-press" style={{ textAlign: 'left', border: '1px solid rgba(20, 184, 166, 0.15)' }}>
          <h3 style={{ fontSize: '16px', margin: '0 0 6px 0', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--tertiary-color)' }}>
            <Zap size={18} fill="var(--tertiary-color)" /> Weekly Weight Loss Planner
          </h3>
          <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Calculated over the last 7 days of calorie logs</span>

          {/* Totals Summary */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '12px', margin: '14px 0', alignItems: 'center' }}>
            <div>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>CUMULATIVE CALORIE DEFICIT</span>
              <div style={{ fontSize: '24px', fontWeight: 900, color: 'white', marginTop: '2px' }}>
                {advice.totalDeficit > 0 ? `+${advice.totalDeficit.toLocaleString()}` : advice.totalDeficit.toLocaleString()} <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>kcal</span>
              </div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '12px', border: '1px solid var(--surface-border)', textAlign: 'center' }}>
              <span style={{ fontSize: '9px', color: 'var(--text-muted)', display: 'block' }}>EST. FAT LOSS</span>
              <strong style={{ fontSize: '18px', color: 'var(--color-strength)', display: 'block', margin: '2px 0' }}>
                {advice.estFatLoss} kg
              </strong>
              <span style={{ fontSize: '8px', color: 'var(--text-secondary)' }}>({Math.round(advice.estFatLoss * 2.2 * 10) / 10} lbs)</span>
            </div>
          </div>

          {/* Deficit Progress Bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
            {/* 0.5kg target bar */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '2px' }}>
                <span>Target: 0.5 kg Fat Loss (3,850 kcal Deficit)</span>
                <strong>{Math.min(100, Math.round((advice.totalDeficit / advice.target05kg) * 100))}%</strong>
              </div>
              <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ 
                  width: `${Math.min(100, Math.max(0, (advice.totalDeficit / advice.target05kg) * 100))}%`, 
                  height: '100%', 
                  background: advice.totalDeficit >= advice.target05kg ? 'var(--tertiary-color)' : 'var(--primary-color)',
                  borderRadius: '3px'
                }} />
              </div>
            </div>

            {/* 1.0kg target bar */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '2px' }}>
                <span>Target: 1.0 kg Fat Loss (7,700 kcal Deficit)</span>
                <strong>{Math.min(100, Math.round((advice.totalDeficit / advice.target1kg) * 100))}%</strong>
              </div>
              <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ 
                  width: `${Math.min(100, Math.max(0, (advice.totalDeficit / advice.target1kg) * 100))}%`, 
                  height: '100%', 
                  background: advice.totalDeficit >= advice.target1kg ? 'var(--tertiary-color)' : 'var(--secondary-color)',
                  borderRadius: '3px'
                }} />
              </div>
            </div>
          </div>

          {/* Deficit Daily Breakdown Spark Table */}
          <div style={{ background: 'rgba(0,0,0,0.1)', padding: '10px', borderRadius: '12px', marginBottom: '16px' }}>
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: '6px' }}>DAILY METRICS LOG</span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', textAlign: 'center', fontSize: '11px' }}>
              {advice.dayBreakdowns.map((day, idx) => (
                <div key={idx} style={{ background: 'rgba(255,255,255,0.01)', padding: '4px 2px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.02)' }}>
                  <span style={{ fontSize: '9px', color: 'var(--text-muted)', display: 'block' }}>{day.dateLabel}</span>
                  <span style={{ color: 'var(--tertiary-color)', display: 'block', fontSize: '9px' }}>+{day.intake}</span>
                  <span style={{ color: 'var(--color-hiit)', display: 'block', fontSize: '9px' }}>-{day.burn}</span>
                  <strong style={{ 
                    fontSize: '10px', 
                    color: day.deficit > 0 ? 'var(--color-strength)' : day.deficit < 0 ? 'var(--error-color)' : 'var(--text-muted)' 
                  }}>
                    {day.deficit > 0 ? `-${day.deficit}` : `+${Math.abs(day.deficit)}`}
                  </strong>
                </div>
              ))}
            </div>
          </div>

          {/* Coaching & Plan Adjustment Advice */}
          <div style={{ 
            background: advice.adviceCategory === 'optimal' ? 'rgba(20, 184, 166, 0.08)' : 
                       advice.adviceCategory === 'under' ? 'rgba(99, 102, 241, 0.08)' : 'rgba(239, 68, 68, 0.08)',
            border: `1px solid ${
              advice.adviceCategory === 'optimal' ? 'rgba(20, 184, 166, 0.2)' : 
              advice.adviceCategory === 'under' ? 'rgba(99, 102, 241, 0.2)' : 'rgba(239, 68, 68, 0.2)'
            }`,
            padding: '12px 14px', 
            borderRadius: '14px',
            fontSize: '12px',
            lineHeight: 1.45,
            display: 'flex',
            gap: '10px',
            alignItems: 'flex-start'
          }}>
            {advice.adviceCategory === 'optimal' && <CheckCircle2 size={16} style={{ color: 'var(--tertiary-color)', flexShrink: 0, marginTop: '2px' }} />}
            {advice.adviceCategory === 'under' && <ChevronRight size={16} style={{ color: 'var(--primary-color)', flexShrink: 0, marginTop: '2px' }} />}
            {advice.adviceCategory === 'steep' && <ShieldAlert size={16} style={{ color: 'var(--error-color)', flexShrink: 0, marginTop: '2px' }} />}
            <div>
              <strong style={{ 
                color: advice.adviceCategory === 'optimal' ? 'var(--tertiary-color)' : 
                       advice.adviceCategory === 'under' ? 'var(--primary-color)' : 'var(--error-color)',
                display: 'block',
                marginBottom: '2px'
              }}>
                {advice.adviceCategory === 'optimal' ? 'Plan Advisor: On Track!' : 
                 advice.adviceCategory === 'under' ? 'Plan Advisor: Action Suggested' : 'Plan Advisor: Deficit Warnings'}
              </strong>
              <span style={{ color: 'var(--text-secondary)' }}>{advice.coachingNotes}</span>
            </div>
          </div>
        </div>

        {/* Charts Panel */}
        <div className="glass-card-no-press">
          <h3 style={{ fontSize: '16px', marginBottom: '12px', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '6px' }}>
            📈 Weight History (Target: 80 kg)
          </h3>
          {renderWeightChart()}
        </div>

        <div className="glass-card-no-press">
          <h3 style={{ fontSize: '16px', marginBottom: '12px', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '6px' }}>
            🚶 Steps History (Last 7 Days)
          </h3>
          {renderStepsChart()}
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '8px', textAlign: 'left' }}>
            Total steps logged offline: <strong>{totalStepsWalked.toLocaleString()}</strong> steps
          </div>
        </div>

        {/* Activity Details List */}
        <div className="glass-card-no-press" style={{ textAlign: 'left' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Workout Breakdown</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '6px' }}>
              <span style={{ color: 'var(--text-secondary)' }}>🏸 Badminton (Morning)</span>
              <strong>{badmintonSessions} sessions</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '6px' }}>
              <span style={{ color: 'var(--text-secondary)' }}>💪 Strength (Hypertrophy)</span>
              <strong>{strengthSessions} workouts</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '2px' }}>
              <span style={{ color: 'var(--text-secondary)' }}>🔥 HIIT Session (Evening)</span>
              <strong>{hiitSessions} sessions</strong>
            </div>
          </div>
        </div>

        {/* Measurements Tracker Panel */}
        <div className="glass-card-no-press" style={{ textAlign: 'left' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h3 style={{ fontSize: '16px', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Ruler size={18} /> Body Measurements
            </h3>
            <button 
              className="btn-secondary" 
              style={{ padding: '4px 10px', fontSize: '11px', borderRadius: '8px' }}
              onClick={() => setShowLogMeasurements(!showLogMeasurements)}
            >
              {showLogMeasurements ? 'Close' : 'Log New'}
            </button>
          </div>

          {showLogMeasurements ? (
            <form onSubmit={handleMeasurementsSubmit} className="animate-scale-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '12px' }}>
              <div>
                <label style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Waist (cm)</label>
                <input type="number" step="0.1" value={waist} onChange={(e) => setWaist(e.target.value)} className="form-input" placeholder="e.g. 104" required />
              </div>
              <div>
                <label style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Chest (cm)</label>
                <input type="number" step="0.1" value={chest} onChange={(e) => setChest(e.target.value)} className="form-input" placeholder="e.g. 110" required />
              </div>
              <div>
                <label style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Hip (cm)</label>
                <input type="number" step="0.1" value={hip} onChange={(e) => setHip(e.target.value)} className="form-input" placeholder="e.g. 108" required />
              </div>
              <div>
                <label style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Neck (cm)</label>
                <input type="number" step="0.1" value={neck} onChange={(e) => setNeck(e.target.value)} className="form-input" placeholder="e.g. 42" required />
              </div>
              <button type="submit" className="btn-primary" style={{ gridColumn: 'span 2', padding: '10px', borderRadius: '12px', marginTop: '6px' }}>Save Measurements</button>
            </form>
          ) : (
            <div>
              {measurementsHistory.length > 0 ? (
                (() => {
                  const latest = measurementsHistory[measurementsHistory.length - 1];
                  return (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginTop: '8px', fontSize: '13px', textAlign: 'center' }}>
                      <div style={{ background: 'rgba(255,255,255,0.02)', padding: '8px', borderRadius: '10px', border: '1px solid var(--surface-border)' }}>
                        <span style={{ fontSize: '10px', color: 'var(--text-muted)', display: 'block' }}>WAIST</span>
                        <strong>{latest.waist} cm</strong>
                      </div>
                      <div style={{ background: 'rgba(255,255,255,0.02)', padding: '8px', borderRadius: '10px', border: '1px solid var(--surface-border)' }}>
                        <span style={{ fontSize: '10px', color: 'var(--text-muted)', display: 'block' }}>CHEST</span>
                        <strong>{latest.chest} cm</strong>
                      </div>
                      <div style={{ background: 'rgba(255,255,255,0.02)', padding: '8px', borderRadius: '10px', border: '1px solid var(--surface-border)' }}>
                        <span style={{ fontSize: '10px', color: 'var(--text-muted)', display: 'block' }}>HIP</span>
                        <strong>{latest.hip} cm</strong>
                      </div>
                      <div style={{ background: 'rgba(255,255,255,0.02)', padding: '8px', borderRadius: '10px', border: '1px solid var(--surface-border)' }}>
                        <span style={{ fontSize: '10px', color: 'var(--text-muted)', display: 'block' }}>NECK</span>
                        <strong>{latest.neck} cm</strong>
                      </div>
                    </div>
                  );
                })()
              ) : (
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', textAlign: 'center', padding: '10px 0' }}>
                  No measurements logged yet.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Achievements Grid */}
        <h3 style={{ margin: '24px 0 12px 0', fontSize: '18px', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Award style={{ color: 'var(--primary-color)' }} /> Achievements Earned
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {achievements.map((ach) => (
            <div 
              key={ach.id} 
              className="glass-card-no-press" 
              style={{ 
                padding: '12px', 
                marginBottom: 0, 
                textAlign: 'left',
                border: ach.achieved ? '1px solid rgba(168, 85, 247, 0.4)' : '1px solid rgba(255,255,255,0.04)',
                background: ach.achieved ? 'rgba(168, 85, 247, 0.05)' : 'rgba(255,255,255,0.02)',
                opacity: ach.achieved ? 1 : 0.45
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <strong style={{ fontSize: '13px', color: ach.achieved ? 'var(--primary-color)' : 'var(--text-primary)' }}>{ach.title}</strong>
                <span style={{ fontSize: '14px' }}>{ach.achieved ? '🏆' : '🔒'}</span>
              </div>
              <p style={{ fontSize: '11px', color: 'var(--text-secondary)', margin: '4px 0 0 0', lineHeight: 1.3 }}>{ach.description}</p>
              {ach.achieved && ach.dateEarned && (
                <span style={{ fontSize: '9px', color: 'var(--text-muted)', display: 'block', marginTop: '6px', fontWeight: 600 }}>
                  Earned: {ach.dateEarned}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
