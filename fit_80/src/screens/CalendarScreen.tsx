import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, ChevronRight, Info } from 'lucide-react';

export const CalendarScreen: React.FC = () => {
  const { workoutHistory } = useApp();

  // Calendar Date State: defaults to today
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDateStr, setSelectedDateStr] = useState<string | null>(
    new Date().toISOString().split('T')[0]
  );

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Navigation handlers
  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const getMonthName = () => {
    return currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  };

  // Days in month calculation
  const firstDayIndex = new Date(year, month, 1).getDay(); // 0 is Sunday
  const totalDays = new Date(year, month + 1, 0).getDate();

  // Create array of days representing the grid
  const daysArray: Array<{ dateStr: string | null; dayNum: number | null }> = [];
  
  // Pad previous month days
  for (let i = 0; i < firstDayIndex; i++) {
    daysArray.push({ dateStr: null, dayNum: null });
  }

  // Current month days
  for (let d = 1; d <= totalDays; d++) {
    const dayStr = d.toString().padStart(2, '0');
    const monthStr = (month + 1).toString().padStart(2, '0');
    const dateStr = `${year}-${monthStr}-${dayStr}`;
    daysArray.push({ dateStr, dayNum: d });
  }

  // Get workouts grouped by date
  const getWorkoutsForDate = (dateStr: string) => {
    return workoutHistory.filter((w) => w.date === dateStr);
  };

  // Find workouts of selected date for detail panel
  const selectedDateWorkouts = selectedDateStr ? getWorkoutsForDate(selectedDateStr) : [];
  
  const totalCalories = selectedDateWorkouts.reduce((sum, w) => sum + w.caloriesBurned, 0);
  const totalDuration = selectedDateWorkouts.reduce((sum, w) => sum + w.duration, 0);

  // Formatting helper for selected date
  const formatSelectedDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '30px' }}>
      {/* Header */}
      <div className="screen-header">
        <div>
          <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Schedule</span>
          <h1 style={{ marginTop: '2px', fontSize: '26px' }}>Workout Calendar</h1>
        </div>
      </div>

      <div className="screen-content">
        {/* Month Selector header */}
        <div className="glass-card-no-press" style={{ padding: '12px 16px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button onClick={handlePrevMonth} className="btn-icon" style={{ width: '36px', height: '36px', borderRadius: '10px' }}>
              <ChevronLeft size={18} />
            </button>
            <h3 style={{ margin: 0, fontSize: '16px' }}>{getMonthName()}</h3>
            <button onClick={handleNextMonth} className="btn-icon" style={{ width: '36px', height: '36px', borderRadius: '10px' }}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Calendar Grid Container */}
        <div className="glass-card-no-press" style={{ padding: '14px', marginBottom: '20px' }}>
          {/* Week Headers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', textAlign: 'center', fontWeight: 700, fontSize: '11px', color: 'var(--text-muted)', marginBottom: '10px' }}>
            <span>SUN</span>
            <span>MON</span>
            <span>TUE</span>
            <span>WED</span>
            <span>THU</span>
            <span>FRI</span>
            <span>SAT</span>
          </div>

          {/* Days Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px 4px' }}>
            {daysArray.map((cell, idx) => {
              if (cell.dayNum === null || cell.dateStr === null) {
                return <div key={idx} style={{ height: '40px' }} />;
              }

              const workouts = getWorkoutsForDate(cell.dateStr);
              const isSelected = selectedDateStr === cell.dateStr;
              
              // Determine if specific activities were completed on this day
              const hasBadminton = workouts.some((w) => w.sessionType === 'badminton');
              const hasStrength = workouts.some((w) => w.sessionType === 'strength');
              const hasHiit = workouts.some((w) => w.sessionType === 'hiit');

              return (
                <div
                  key={idx}
                  onClick={() => setSelectedDateStr(cell.dateStr)}
                  style={{
                    height: '46px',
                    borderRadius: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    background: isSelected ? 'var(--primary-color)' : 'rgba(255,255,255,0.02)',
                    border: isSelected ? '1px solid var(--primary-color)' : '1px solid rgba(255,255,255,0.03)',
                    color: isSelected ? 'white' : 'var(--text-primary)',
                    position: 'relative',
                    transition: 'all 0.2s'
                  }}
                >
                  {/* Day Number */}
                  <span style={{ fontSize: '13px', fontWeight: isSelected ? 800 : 500 }}>
                    {cell.dayNum}
                  </span>

                  {/* Colored indicators under number */}
                  <div style={{ display: 'flex', gap: '3px', marginTop: '2px', position: 'absolute', bottom: '4px' }}>
                    {hasBadminton && (
                      <span style={{ 
                        width: '4px', height: '4px', borderRadius: '50%', 
                        background: isSelected ? 'white' : 'var(--color-badminton)' 
                      }} />
                    )}
                    {hasStrength && (
                      <span style={{ 
                        width: '4px', height: '4px', borderRadius: '50%', 
                        background: isSelected ? 'white' : 'var(--color-strength)' 
                      }} />
                    )}
                    {hasHiit && (
                      <span style={{ 
                        width: '4px', height: '4px', borderRadius: '50%', 
                        background: isSelected ? 'white' : 'var(--color-hiit)' 
                      }} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-strength)' }} /> Strength
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-badminton)' }} /> Badminton
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-hiit)' }} /> HIIT
          </span>
        </div>

        {/* Selected Day Details Panel */}
        {selectedDateStr && (
          <div className="glass-card-no-press" style={{ textAlign: 'left' }}>
            <div style={{ borderBottom: '1px solid var(--surface-border)', paddingBottom: '10px', marginBottom: '12px' }}>
              <span style={{ fontSize: '11px', color: 'var(--primary-color)', fontWeight: 700, textTransform: 'uppercase' }}>Selected Date</span>
              <h3 style={{ margin: 0, fontSize: '16px' }}>{formatSelectedDate(selectedDateStr)}</h3>
            </div>

            {selectedDateWorkouts.length === 0 ? (
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px', 
                color: 'var(--text-muted)', 
                fontSize: '13px', 
                padding: '8px 0' 
              }}>
                <Info size={16} /> No recorded activities. Rest Day.
              </div>
            ) : (
              <div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '16px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
                    <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>TOTAL TIME</span>
                    <div style={{ fontSize: '16px', fontWeight: 800, marginTop: '2px' }}>{totalDuration} mins</div>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
                    <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>TOTAL BURNED</span>
                    <div style={{ fontSize: '16px', fontWeight: 800, marginTop: '2px', color: 'var(--color-hiit)' }}>{totalCalories} kcal</div>
                  </div>
                </div>

                {/* Exercises/Session List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {selectedDateWorkouts.map((w, wIdx) => (
                    <div 
                      key={wIdx} 
                      style={{ 
                        background: 'rgba(255,255,255,0.02)', 
                        padding: '12px', 
                        borderRadius: '14px', 
                        border: '1px solid var(--surface-border)' 
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ 
                          fontSize: '11px', 
                          fontWeight: 800, 
                          color: w.sessionType === 'strength' ? 'var(--color-strength)' : 
                                 w.sessionType === 'badminton' ? 'var(--color-badminton)' : 
                                 'var(--color-hiit)',
                          background: w.sessionType === 'strength' ? 'rgba(34, 197, 94, 0.12)' : 
                                      w.sessionType === 'badminton' ? 'rgba(59, 130, 246, 0.12)' : 
                                      'rgba(249, 115, 22, 0.12)',
                          padding: '3px 8px', 
                          borderRadius: '8px',
                          textTransform: 'uppercase'
                        }}>
                          {w.sessionType}
                        </span>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                          {w.duration} min | {w.caloriesBurned} kcal
                        </span>
                      </div>

                      {/* Completed exercises list */}
                      {w.completedExercises && w.completedExercises.length > 0 && (
                        <div style={{ marginTop: '8px' }}>
                          <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '4px' }}>COMPLETED WORKOUT LOGS:</div>
                          <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                            {w.completedExercises.map((ex, exIdx) => (
                              <li key={exIdx} style={{ marginBottom: '2px' }}>
                                 <strong>{ex.name}</strong> - {ex.sets.length} sets completed (
                                 {ex.sets.map((s: any) => `${s.reps}r @ ${s.weight}kg`).join(', ')}
                                 )
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
