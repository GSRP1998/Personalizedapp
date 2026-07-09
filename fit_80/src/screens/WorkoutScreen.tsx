import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { ExerciseIllustration } from '../components/ExerciseIllustration';
import { EXERCISE_LIBRARY } from '../data/exerciseLibrary';
import { 
  Play, 
  Pause, 
  Square, 
  RotateCcw, 
  Check, 
  Timer as TimerIcon, 
  Volume2, 
  Sparkles, 
  Info, 
  AlertTriangle 
} from 'lucide-react';

export const WorkoutScreen: React.FC = () => {
  const { completeWorkout } = useApp();
  const [activeTab, setActiveTab] = useState<'badminton' | 'strength' | 'hiit'>('strength');

  // ----------------------------------------------------
  // COMMON TIMERS UTILITY
  // ----------------------------------------------------
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // ----------------------------------------------------
  // 1. BADMINTON SESSION STATE
  // ----------------------------------------------------
  const [badmintonState, setBadmintonState] = useState<'idle' | 'running' | 'paused'>('idle');
  const [badmintonTime, setBadmintonTime] = useState(0); // seconds
  const [hydrationReminder, setHydrationReminder] = useState(false);
  const [stretchReminder, setStretchReminder] = useState(false);
  const [cooldownReminder, setCooldownReminder] = useState(false);
  
  const badmintonTimerRef = useRef<any | null>(null);

  useEffect(() => {
    if (badmintonState === 'running') {
      badmintonTimerRef.current = setInterval(() => {
        setBadmintonTime((prev) => {
          const next = prev + 1;
          // Water every 15 minutes (900 seconds)
          if (next > 0 && next % 900 === 0) setHydrationReminder(true);
          // Stretch reminder at start (5 mins / 300 seconds)
          if (next === 300) setStretchReminder(true);
          // Cooldown at 50 mins (3000 seconds)
          if (next === 3000) setCooldownReminder(true);
          return next;
        });
      }, 1000);
    } else {
      if (badmintonTimerRef.current) clearInterval(badmintonTimerRef.current);
    }
    return () => {
      if (badmintonTimerRef.current) clearInterval(badmintonTimerRef.current);
    };
  }, [badmintonState]);

  const handleStartBadminton = () => setBadmintonState('running');
  const handlePauseBadminton = () => setBadmintonState('paused');
  const handleResumeBadminton = () => setBadmintonState('running');
  const handleFinishBadminton = async () => {
    const durationMins = Math.round(badmintonTime / 60);
    // 102kg male burns ~9.5 calories per minute playing badminton
    const caloriesBurned = Math.round(durationMins * 9.5);
    
    if (durationMins > 0) {
      await completeWorkout('badminton', durationMins, caloriesBurned);
      alert(`Badminton Session Saved!\nDuration: ${durationMins} mins\nCalories Burned: ${caloriesBurned} kcal`);
    }
    
    setBadmintonState('idle');
    setBadmintonTime(0);
    setHydrationReminder(false);
    setStretchReminder(false);
    setCooldownReminder(false);
  };

  // ----------------------------------------------------
  // 2. STRENGTH WORKOUT STATE
  // ----------------------------------------------------
  const strengthExercises = EXERCISE_LIBRARY.filter(e => e.isStrength);
  const [strengthState, setStrengthState] = useState<'idle' | 'running' | 'completed'>('idle');
  const [strengthTime, setStrengthTime] = useState(0);
  const [exerciseLogs, setExerciseLogs] = useState<Record<string, {
    checkedSets: boolean[];
    weights: string[];
    reps: string[];
    notes: string;
    showIncorrect: boolean;
  }>>({});

  const strengthTimerRef = useRef<any | null>(null);

  // Rest Timer State
  const [restTimeLeft, setRestTimeLeft] = useState(0);
  const restTimerRef = useRef<any | null>(null);

  useEffect(() => {
    if (strengthState === 'running') {
      strengthTimerRef.current = setInterval(() => {
        setStrengthTime((prev) => prev + 1);
      }, 1000);
    } else {
      if (strengthTimerRef.current) clearInterval(strengthTimerRef.current);
    }
    return () => {
      if (strengthTimerRef.current) clearInterval(strengthTimerRef.current);
    };
  }, [strengthState]);

  useEffect(() => {
    if (restTimeLeft > 0) {
      restTimerRef.current = setInterval(() => {
        setRestTimeLeft((prev) => prev - 1);
      }, 1000);
    } else {
      if (restTimerRef.current) clearInterval(restTimerRef.current);
    }
    return () => {
      if (restTimerRef.current) clearInterval(restTimerRef.current);
    };
  }, [restTimeLeft]);

  const handleStartStrength = () => {
    // Initialize Logs
    const initialLogs: typeof exerciseLogs = {};
    strengthExercises.forEach(ex => {
      const setsCount = ex.defaultSets || 3;
      initialLogs[ex.id] = {
        checkedSets: new Array(setsCount).fill(false),
        weights: new Array(setsCount).fill('20'), // default 20kg
        reps: new Array(setsCount).fill(String(ex.defaultReps || 10)),
        notes: '',
        showIncorrect: false
      };
    });
    setExerciseLogs(initialLogs);
    setStrengthState('running');
    setStrengthTime(0);
  };

  const handleToggleSet = (exId: string, setIndex: number) => {
    setExerciseLogs((prev) => {
      const current = prev[exId];
      const nextChecked = [...current.checkedSets];
      nextChecked[setIndex] = !nextChecked[setIndex];
      
      // If checked, trigger 60-second rest timer
      if (nextChecked[setIndex]) {
        setRestTimeLeft(60);
      }

      return {
        ...prev,
        [exId]: {
          ...current,
          checkedSets: nextChecked
        }
      };
    });
  };

  const handleWeightChange = (exId: string, setIndex: number, val: string) => {
    setExerciseLogs((prev) => {
      const current = prev[exId];
      const nextWeights = [...current.weights];
      nextWeights[setIndex] = val;
      return {
        ...prev,
        [exId]: { ...current, weights: nextWeights }
      };
    });
  };

  const handleRepsChange = (exId: string, setIndex: number, val: string) => {
    setExerciseLogs((prev) => {
      const current = prev[exId];
      const nextReps = [...current.reps];
      nextReps[setIndex] = val;
      return {
        ...prev,
        [exId]: { ...current, reps: nextReps }
      };
    });
  };

  const handleNotesChange = (exId: string, val: string) => {
    setExerciseLogs((prev) => {
      const current = prev[exId];
      return {
        ...prev,
        [exId]: { ...current, notes: val }
      };
    });
  };

  const handleToggleIncorrect = (exId: string) => {
    setExerciseLogs((prev) => {
      const current = prev[exId];
      return {
        ...prev,
        [exId]: { ...current, showIncorrect: !current.showIncorrect }
      };
    });
  };

  // Get total strength sets and checked sets count to show completion %
  const getStrengthCompletion = () => {
    let total = 0;
    let checked = 0;
    Object.values(exerciseLogs).forEach(log => {
      total += log.checkedSets.length;
      checked += log.checkedSets.filter(Boolean).length;
    });
    if (total === 0) return 0;
    return Math.round((checked / total) * 100);
  };

  const handleFinishStrength = async () => {
    const durationMins = Math.round(strengthTime / 60);
    // 102kg male burns ~6.0 calories per minute strength training
    const caloriesBurned = Math.round(durationMins * 6);
    
    // Package logged exercises
    const completedList = strengthExercises.map(ex => {
      const log = exerciseLogs[ex.id];
      const loggedSets = log.checkedSets.map((checked, index) => {
        if (!checked) return null;
        return {
          reps: parseInt(log.reps[index]) || 0,
          weight: parseFloat(log.weights[index]) || 0
        };
      }).filter(Boolean) as Array<{ reps: number; weight: number }>;

      return {
        name: ex.name,
        sets: loggedSets
      };
    }).filter(ex => ex.sets.length > 0);

    if (durationMins > 0 || completedList.length > 0) {
      await completeWorkout('strength', durationMins || 1, caloriesBurned, completedList);
      alert(`Strength Session Saved!\nDuration: ${durationMins} mins\nCalories: ${caloriesBurned} kcal\nExercises: ${completedList.length}`);
    }

    setStrengthState('idle');
    setStrengthTime(0);
    setExerciseLogs({});
  };

  // ----------------------------------------------------
  // 3. HIIT WORKOUT STATE
  // ----------------------------------------------------
  const hiitExercises = EXERCISE_LIBRARY.filter(e => e.isHiit); // 10 exercises
  const totalRounds = 3;
  const workDuration = 30; // seconds
  const restDuration = 15; // seconds

  const [hiitState, setHiitState] = useState<'idle' | 'running' | 'paused' | 'finished'>('idle');
  const [hiitCurrentIndex, setHiitCurrentIndex] = useState(0); // 0 to 9
  const [hiitRound, setHiitRound] = useState(1); // 1 to 3
  const [hiitPhase, setHiitPhase] = useState<'work' | 'rest'>('work'); // 'work' or 'rest'
  const [hiitTimeLeft, setHiitTimeLeft] = useState(workDuration);
  const [hiitTotalTime, setHiitTotalTime] = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(true);

  const hiitTimerRef = useRef<any | null>(null);

  // Speech synthesis speaker
  const speak = (text: string) => {
    if (!voiceEnabled || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.1;
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (hiitState === 'running') {
      hiitTimerRef.current = setInterval(() => {
        setHiitTotalTime((prev) => prev + 1);
        setHiitTimeLeft((prev) => {
          if (prev <= 1) {
            // Phase transition
            handlePhaseTransition();
            return 0;
          }
          // Voice countdown at 3, 2, 1
          if (prev === 4) speak('3');
          if (prev === 3) speak('2');
          if (prev === 2) speak('1');
          return prev - 1;
        });
      }, 1000);
    } else {
      if (hiitTimerRef.current) clearInterval(hiitTimerRef.current);
    }
    return () => {
      if (hiitTimerRef.current) clearInterval(hiitTimerRef.current);
    };
  }, [hiitState, hiitCurrentIndex, hiitRound, hiitPhase]);

  const handlePhaseTransition = () => {
    if (hiitPhase === 'work') {
      // Work finished, move to rest
      speak('Rest');
      setHiitPhase('rest');
      setHiitTimeLeft(restDuration);
    } else {
      // Rest finished, move to next exercise or round
      const nextIndex = hiitCurrentIndex + 1;
      if (nextIndex < hiitExercises.length) {
        setHiitCurrentIndex(nextIndex);
        setHiitPhase('work');
        setHiitTimeLeft(workDuration);
        speak(`Go, next is ${hiitExercises[nextIndex].name}`);
      } else {
        // Round finished
        const nextRound = hiitRound + 1;
        if (nextRound <= totalRounds) {
          setHiitRound(nextRound);
          setHiitCurrentIndex(0);
          setHiitPhase('work');
          setHiitTimeLeft(workDuration);
          speak(`Round ${nextRound}! Start with ${hiitExercises[0].name}`);
        } else {
          // HIIT finished!
          setHiitState('finished');
          speak('Workout complete! Amazing job!');
          finishHiitWorkout();
        }
      }
    }
  };

  const handleStartHiit = () => {
    setHiitState('running');
    setHiitRound(1);
    setHiitCurrentIndex(0);
    setHiitPhase('work');
    setHiitTimeLeft(workDuration);
    setHiitTotalTime(0);
    speak(`Prepare for ${hiitExercises[0].name}. 3, 2, 1, Go!`);
  };

  const handlePauseHiit = () => {
    setHiitState('paused');
    speak('Paused');
  };

  const handleResumeHiit = () => {
    setHiitState('running');
    speak('Resuming');
  };

  const handleResetHiit = () => {
    setHiitState('idle');
    setHiitRound(1);
    setHiitCurrentIndex(0);
    setHiitTimeLeft(workDuration);
    setHiitTotalTime(0);
  };

  const finishHiitWorkout = async () => {
    const durationMins = Math.round(hiitTotalTime / 60) || 1;
    // 102kg male burns ~12 calories per minute doing HIIT
    const caloriesBurned = Math.round(durationMins * 12);
    
    await completeWorkout('hiit', durationMins, caloriesBurned);
    alert(`HIIT Workout Completed!\nDuration: ${durationMins} mins\nCalories Burned: ${caloriesBurned} kcal`);
    setHiitState('idle');
  };

  const getHiitProgress = () => {
    // Current total step count in workout out of 30 exercises (10 exercises * 3 rounds)
    const currentStep = (hiitRound - 1) * 10 + hiitCurrentIndex;
    const totalSteps = 30;
    return Math.round((currentStep / totalSteps) * 100);
  };

  const activeHiitExercise = hiitExercises[hiitCurrentIndex];

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '30px' }}>
      {/* Top Header */}
      <div className="screen-header">
        <div>
          <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Daily Routine</span>
          <h1 style={{ marginTop: '2px', fontSize: '26px' }}>Workout Coach</h1>
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: 'flex',
        background: 'rgba(255, 255, 255, 0.03)',
        borderRadius: '16px',
        padding: '4px',
        margin: '0 20px 20px 20px',
        border: '1px solid var(--surface-border)'
      }}>
        {(['badminton', 'strength', 'hiit'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              flex: 1,
              padding: '10px',
              borderRadius: '12px',
              border: 'none',
              background: activeTab === tab ? 'var(--primary-color)' : 'transparent',
              color: activeTab === tab ? 'white' : 'var(--text-secondary)',
              fontWeight: 700,
              fontSize: '13px',
              cursor: 'pointer',
              textTransform: 'capitalize',
              transition: 'all 0.2s'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div style={{ padding: '0 20px' }}>
        {/* ==================================================== */}
        {/* BADMINTON TAB */}
        {/* ==================================================== */}
        {activeTab === 'badminton' && (
          <div className="animate-scale-in">
            <div className="glass-card-no-press" style={{ textAlign: 'center', padding: '30px 20px' }}>
              <span style={{ fontSize: '64px' }}>🏸</span>
              <h2 style={{ marginTop: '16px' }}>Morning Badminton Session</h2>
              <p style={{ maxWidth: '300px', margin: '8px auto 20px auto', fontSize: '14px' }}>
                1 Hour of moderate to high-intensity badminton logs cardio endurance and targets body fat.
              </p>

              {/* Timer display */}
              <div style={{ fontSize: '48px', fontWeight: 800, fontFamily: 'monospace', margin: '20px 0', color: 'var(--color-badminton)' }}>
                {formatTime(badmintonTime)}
              </div>

              {/* Reminders popups */}
              {(hydrationReminder || stretchReminder || cooldownReminder) && (
                <div style={{ 
                  margin: '16px 0', 
                  padding: '12px', 
                  borderRadius: '12px', 
                  background: 'rgba(59, 130, 246, 0.12)', 
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  textAlign: 'left',
                  fontSize: '13px'
                }}>
                  <div style={{ fontWeight: 700, color: 'var(--color-badminton)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                    <Info size={16} /> Coaching Alerts:
                  </div>
                  {stretchReminder && <div style={{ color: 'var(--text-primary)' }}>• 🧘 Stretch Reminder: Take a quick dynamic hamstring and shoulder stretch.</div>}
                  {hydrationReminder && <div style={{ color: 'var(--text-primary)' }}>• 💧 Hydration: Drink 200ml of water to stay hydrated.</div>}
                  {cooldownReminder && <div style={{ color: 'var(--text-primary)' }}>• 🏁 Cooldown: Badminton session nearing 1 hour, start slower rallies.</div>}
                </div>
              )}

              {/* Estimated Calories */}
              <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '30px' }}>
                Est. Calories Burned: <strong>{Math.round((badmintonTime / 60) * 9.5)} kcal</strong>
              </div>

              {/* Controls */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
                {badmintonState === 'idle' && (
                  <button onClick={handleStartBadminton} className="btn-primary" style={{ background: 'var(--color-badminton)', boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)' }}>
                    <Play size={18} fill="currentColor" /> Start Session
                  </button>
                )}
                {badmintonState === 'running' && (
                  <button onClick={handlePauseBadminton} className="btn-secondary">
                    <Pause size={18} /> Pause
                  </button>
                )}
                {badmintonState === 'paused' && (
                  <>
                    <button onClick={handleResumeBadminton} className="btn-primary" style={{ background: 'var(--color-badminton)' }}>
                      <Play size={18} fill="currentColor" /> Resume
                    </button>
                    <button onClick={handleFinishBadminton} className="btn-secondary" style={{ borderColor: 'var(--error-color)', color: 'var(--error-color)' }}>
                      <Square size={18} fill="currentColor" /> Finish
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* STRENGTH WORKOUT TAB */}
        {/* ==================================================== */}
        {activeTab === 'strength' && (
          <div className="animate-scale-in">
            {strengthState === 'idle' ? (
              <div className="glass-card-no-press" style={{ textAlign: 'center', padding: '30px 20px' }}>
                <span style={{ fontSize: '64px' }}>💪</span>
                <h2 style={{ marginTop: '16px' }}>Strength Training Routine</h2>
                <p style={{ fontSize: '14px', marginBottom: '24px' }}>
                  Full-body hypertrophy schedule focusing on progressive overload and preserving muscle.
                </p>
                <button onClick={handleStartStrength} className="btn-primary">
                  <Play size={18} fill="currentColor" /> Start Strength Session
                </button>
              </div>
            ) : (
              <div>
                {/* Timer and completion header */}
                <div className="glass-card-no-press" style={{ 
                  position: 'sticky', 
                  top: '10px', 
                  zIndex: 10, 
                  background: 'rgba(24, 24, 27, 0.95)',
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: '12px 18px',
                  marginBottom: '20px'
                }}>
                  <div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>ELAPSED TIME</div>
                    <div style={{ fontSize: '18px', fontWeight: 800, fontFamily: 'monospace' }}>{formatTime(strengthTime)}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>COMPLETION</div>
                    <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-strength)' }}>{getStrengthCompletion()}%</div>
                  </div>
                </div>

                {/* Rest Timer Panel (Overlay-like) */}
                {restTimeLeft > 0 && (
                  <div style={{
                    background: 'rgba(20, 184, 166, 0.15)',
                    border: '1px solid rgba(20, 184, 166, 0.3)',
                    borderRadius: '16px',
                    padding: '12px 20px',
                    marginBottom: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    animation: 'scaleIn 0.3s'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--tertiary-color)', fontWeight: 700, fontSize: '14px' }}>
                      <TimerIcon size={18} className="pulse-primary" style={{ color: 'var(--tertiary-color)' }} />
                      <span>Rest Timer active:</span>
                    </div>
                    <div style={{ fontSize: '20px', fontWeight: 800, fontFamily: 'monospace', color: 'var(--tertiary-color)' }}>
                      {restTimeLeft}s
                    </div>
                    <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: '11px', borderRadius: '8px' }} onClick={() => setRestTimeLeft(0)}>Skip</button>
                  </div>
                )}

                {/* Exercise Cards */}
                {strengthExercises.map((ex, idx) => {
                  const log = exerciseLogs[ex.id] || { checkedSets: [false, false, false], weights: ['20','20','20'], reps: ['10','10','10'], notes: '', showIncorrect: false };

                  return (
                    <div key={ex.id} className="glass-card-no-press" style={{ padding: '16px', marginBottom: '20px' }}>
                      {/* Title & Index */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <span style={{ fontSize: '12px', background: 'rgba(255,255,255,0.05)', padding: '2px 8px', borderRadius: '20px', color: 'var(--text-muted)', fontWeight: 600 }}>
                          Exercise {idx + 1} of {strengthExercises.length}
                        </span>
                        <span style={{ fontSize: '12px', color: 'var(--primary-color)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Sparkles size={12} /> {ex.difficulty}
                        </span>
                      </div>

                      <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>{ex.name}</h3>
                      <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                        Target: <strong>{ex.musclesPrimary.join(', ')}</strong> | Equipment: <strong>{ex.equipment}</strong>
                      </div>

                      {/* Vector Illustration */}
                      <ExerciseIllustration exerciseId={ex.id} isCorrect={!log.showIncorrect} animate={true} />

                      {/* Correct / Incorrect Toggle */}
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', margin: '10px 0' }}>
                        <button 
                          className="btn-secondary" 
                          style={{ 
                            padding: '4px 10px', 
                            fontSize: '11px', 
                            borderRadius: '8px', 
                            borderColor: log.showIncorrect ? 'var(--surface-border)' : 'var(--color-strength)',
                            color: log.showIncorrect ? 'var(--text-secondary)' : 'var(--color-strength)' 
                          }}
                          onClick={() => handleToggleIncorrect(ex.id)}
                          disabled={!log.showIncorrect}
                        >
                          <Check size={12} /> Correct Form
                        </button>
                        <button 
                          className="btn-secondary" 
                          style={{ 
                            padding: '4px 10px', 
                            fontSize: '11px', 
                            borderRadius: '8px', 
                            borderColor: log.showIncorrect ? 'var(--error-color)' : 'var(--surface-border)',
                            color: log.showIncorrect ? 'var(--error-color)' : 'var(--text-secondary)' 
                          }}
                          onClick={() => handleToggleIncorrect(ex.id)}
                          disabled={log.showIncorrect}
                        >
                          <AlertTriangle size={12} /> Common Mistake
                        </button>
                      </div>

                      {/* Coaching Details */}
                      <details style={{ margin: '12px 0', fontSize: '13px' }}>
                        <summary style={{ cursor: 'pointer', color: 'var(--primary-color)', fontWeight: 600 }}>View Setup & Instructions</summary>
                        <div style={{ padding: '8px 4px', borderTop: '1px solid var(--surface-border)', marginTop: '6px' }}>
                          <p style={{ fontSize: '12px', marginBottom: '6px' }}><strong>Alignment:</strong> {ex.correctForm.posture}</p>
                          <p style={{ fontSize: '12px', marginBottom: '6px' }}><strong>Breathing:</strong> {ex.correctForm.breathing}</p>
                          {ex.correctForm.grip && <p style={{ fontSize: '12px', marginBottom: '6px' }}><strong>Grip:</strong> {ex.correctForm.grip}</p>}
                          {ex.correctForm.feet && <p style={{ fontSize: '12px', marginBottom: '6px' }}><strong>Footing:</strong> {ex.correctForm.feet}</p>}
                          
                          <div style={{ marginTop: '8px', fontWeight: 700, color: 'var(--color-hiit)' }}>Step-by-step:</div>
                          <ol style={{ paddingLeft: '20px', margin: '4px 0', fontSize: '12px', color: 'var(--text-secondary)' }}>
                            {ex.instructions.map((inst, i) => <li key={i} style={{ marginBottom: '4px' }}>{inst}</li>)}
                          </ol>
                        </div>
                      </details>

                      {/* Progressive Overload Suggestion */}
                      {ex.progressiveOverload && (
                        <div style={{ 
                          fontSize: '11px', 
                          background: 'rgba(168, 85, 247, 0.08)', 
                          color: 'var(--primary-color)', 
                          padding: '8px 12px', 
                          borderRadius: '10px', 
                          marginBottom: '14px',
                          border: '1px dashed rgba(168, 85, 247, 0.2)'
                        }}>
                          <strong>🚀 Overload Tip:</strong> {ex.progressiveOverload}
                        </div>
                      )}

                      {/* Log Table Header */}
                      <div style={{ display: 'grid', gridTemplateColumns: '0.6fr 1fr 1fr 0.6fr', gap: '8px', alignItems: 'center', fontSize: '11px', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '6px', textAlign: 'center' }}>
                        <span>SET</span>
                        <span>WEIGHT (KG)</span>
                        <span>REPS</span>
                        <span>DONE</span>
                      </div>

                      {/* Log Sets */}
                      {log.checkedSets.map((checked, sIdx) => (
                        <div 
                          key={sIdx} 
                          style={{ 
                            display: 'grid', 
                            gridTemplateColumns: '0.6fr 1fr 1fr 0.6fr', 
                            gap: '8px', 
                            alignItems: 'center', 
                            marginBottom: '6px' 
                          }}
                        >
                          <span style={{ fontSize: '13px', fontWeight: 700, textAlign: 'center', color: checked ? 'var(--color-strength)' : 'var(--text-secondary)' }}>
                            {sIdx + 1}
                          </span>
                          <input
                            type="number"
                            value={log.weights[sIdx]}
                            onChange={(e) => handleWeightChange(ex.id, sIdx, e.target.value)}
                            disabled={checked}
                            className="form-input"
                            style={{ padding: '6px 8px', fontSize: '13px', textAlign: 'center', background: checked ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.2)' }}
                          />
                          <input
                            type="number"
                            value={log.reps[sIdx]}
                            onChange={(e) => handleRepsChange(ex.id, sIdx, e.target.value)}
                            disabled={checked}
                            className="form-input"
                            style={{ padding: '6px 8px', fontSize: '13px', textAlign: 'center', background: checked ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.2)' }}
                          />
                          <button
                            onClick={() => handleToggleSet(ex.id, sIdx)}
                            style={{
                              height: '32px',
                              borderRadius: '10px',
                              border: 'none',
                              background: checked ? 'var(--color-strength)' : 'rgba(255,255,255,0.05)',
                              color: checked ? 'white' : 'var(--text-muted)',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              transition: 'all 0.2s'
                            }}
                          >
                            <Check size={16} />
                          </button>
                        </div>
                      ))}

                      {/* Notes Input */}
                      <input
                        type="text"
                        placeholder="Add personal notes/machine adjustments..."
                        value={log.notes}
                        onChange={(e) => handleNotesChange(ex.id, e.target.value)}
                        className="form-input"
                        style={{ padding: '8px 12px', fontSize: '12px', marginTop: '10px' }}
                      />
                    </div>
                  );
                })}

                {/* Finish Button */}
                <button 
                  onClick={handleFinishStrength} 
                  className="btn-primary" 
                  style={{ width: '100%', padding: '16px', borderRadius: '18px', marginBottom: '40px' }}
                >
                  🏁 Finish & Save Strength Session
                </button>
              </div>
            )}
          </div>
        )}

        {/* ==================================================== */}
        {/* HIIT TAB */}
        {/* ==================================================== */}
        {activeTab === 'hiit' && (
          <div className="animate-scale-in">
            {hiitState === 'idle' ? (
              <div className="glass-card-no-press" style={{ textAlign: 'center', padding: '30px 20px' }}>
                <span style={{ fontSize: '64px' }}>🔥</span>
                <h2 style={{ marginTop: '16px' }}>Evening HIIT Workout</h2>
                <p style={{ fontSize: '14px', marginBottom: '16px' }}>
                  10 dynamic bodyweight exercises performed in 3 rounds. Burns body fat and improves cardiovascular stamina.
                </p>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'center', 
                  alignItems: 'center', 
                  gap: '8px', 
                  background: 'rgba(255,255,255,0.03)', 
                  padding: '10px 16px', 
                  borderRadius: '12px', 
                  border: '1px solid var(--surface-border)',
                  marginBottom: '24px',
                  width: 'fit-content',
                  marginInline: 'auto'
                }}>
                  <Volume2 size={18} style={{ color: voiceEnabled ? 'var(--primary-color)' : 'var(--text-muted)' }} />
                  <span style={{ fontSize: '13px', fontWeight: 600 }}>Offline Voice Coach:</span>
                  <button 
                    onClick={() => setVoiceEnabled(!voiceEnabled)} 
                    className="btn-secondary"
                    style={{ padding: '4px 10px', fontSize: '11px', borderRadius: '8px' }}
                  >
                    {voiceEnabled ? 'ENABLED' : 'MUTED'}
                  </button>
                </div>
                <button onClick={handleStartHiit} className="btn-primary" style={{ background: 'var(--color-hiit)', boxShadow: '0 4px 12px rgba(249, 115, 22, 0.3)' }}>
                  <Play size={18} fill="currentColor" /> Start 3 Rounds (HIIT)
                </button>
              </div>
            ) : (
              <div className="glass-card-no-press" style={{ padding: '16px' }}>
                {/* Round & Progress Indicator */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <span style={{ 
                    fontSize: '14px', 
                    fontWeight: 800, 
                    color: 'var(--color-hiit)', 
                    background: 'rgba(249, 115, 22, 0.15)', 
                    padding: '4px 12px', 
                    borderRadius: '12px' 
                  }}>
                    ROUND {hiitRound} / 3
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-secondary)' }}>
                    Exercise {hiitCurrentIndex + 1} / 10
                  </span>
                </div>

                {/* Progress bar */}
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden', marginBottom: '20px' }}>
                  <div style={{ width: `${getHiitProgress()}%`, height: '100%', background: 'var(--color-hiit)', borderRadius: '3px', transition: 'width 0.3s' }} />
                </div>

                {/* Main Phase Banner */}
                <div style={{ 
                  background: hiitPhase === 'work' ? 'rgba(239, 68, 68, 0.12)' : 'rgba(20, 184, 166, 0.12)',
                  border: hiitPhase === 'work' ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid rgba(20, 184, 166, 0.3)',
                  borderRadius: '20px',
                  padding: '20px',
                  textAlign: 'center',
                  marginBottom: '20px'
                }}>
                  <div style={{ 
                    fontSize: '14px', 
                    fontWeight: 700, 
                    color: hiitPhase === 'work' ? '#ef4444' : 'var(--tertiary-color)', 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.1em' 
                  }}>
                    {hiitPhase === 'work' ? '⚡ WORK TIME' : '🧘 REST TIME'}
                  </div>
                  <div style={{ fontSize: '56px', fontWeight: 900, fontFamily: 'monospace', margin: '8px 0' }}>
                    {hiitTimeLeft}s
                  </div>
                  <div style={{ fontSize: '20px', fontWeight: 800 }}>
                    {hiitPhase === 'work' ? activeHiitExercise.name : `Next: ${activeHiitExercise.name}`}
                  </div>
                </div>

                {/* Illustration */}
                <ExerciseIllustration exerciseId={activeHiitExercise.id} isCorrect={true} animate={hiitPhase === 'work' && hiitState === 'running'} />

                {/* Mistakes and Tips */}
                {hiitPhase === 'work' && (
                  <div style={{ marginTop: '16px', fontSize: '13px', textAlign: 'left' }}>
                    <div style={{ 
                      background: 'rgba(255,255,255,0.02)', 
                      borderRadius: '12px', 
                      padding: '12px', 
                      border: '1px solid var(--surface-border)' 
                    }}>
                      <div style={{ fontWeight: 700, color: 'var(--primary-color)', marginBottom: '4px' }}>💡 Coach's Tip:</div>
                      <div style={{ color: 'var(--text-secondary)' }}>{activeHiitExercise.trainerTips}</div>
                      
                      <div style={{ fontWeight: 700, color: 'var(--error-color)', marginTop: '8px', marginBottom: '4px' }}>⚠️ Avoid:</div>
                      <div style={{ color: 'var(--text-secondary)' }}>{activeHiitExercise.incorrectForm.mistakes[0]}</div>
                    </div>
                  </div>
                )}

                {/* Buttons controls */}
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '24px' }}>
                  {hiitState === 'running' && (
                    <button onClick={handlePauseHiit} className="btn-secondary" style={{ flex: 1 }}>
                      <Pause size={18} /> Pause Timer
                    </button>
                  )}
                  {hiitState === 'paused' && (
                    <>
                      <button onClick={handleResumeHiit} className="btn-primary" style={{ flex: 1, background: 'var(--color-hiit)' }}>
                        <Play size={18} fill="currentColor" /> Resume
                      </button>
                      <button onClick={handleResetHiit} className="btn-secondary" style={{ flex: 1, borderColor: 'var(--error-color)', color: 'var(--error-color)' }}>
                        <RotateCcw size={18} /> Reset
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
