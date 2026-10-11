import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { GAME_SCENARIOS } from '../data/mockData';
import { Gamepad2, Trophy, Flame, CheckCircle2, XCircle, RotateCcw, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';

export default function RealWorldSimulator({ onAddXP }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [userAnswered, setUserAnswered] = useState(null); // true = guessed scam, false = guessed safe
  const [showExplanation, setShowExplanation] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);

  const scenario = GAME_SCENARIOS[currentIndex];

  const handleAnswer = (guessedScam) => {
    if (userAnswered !== null) return; // already answered

    setUserAnswered(guessedScam);
    setShowExplanation(true);

    const isCorrect = guessedScam === scenario.isScam;

    if (isCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      setScore(prev => prev + 1);
      
      if (onAddXP) onAddXP(50);

      // Trigger celebration confetti for streaks
      if (newStreak >= 2) {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 }
        });
      }
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < GAME_SCENARIOS.length) {
      setCurrentIndex(prev => prev + 1);
      setUserAnswered(null);
      setShowExplanation(false);
    } else {
      setGameFinished(true);
      confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.6 }
      });
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setUserAnswered(null);
    setShowExplanation(false);
    setGameFinished(false);
  };

  if (gameFinished) {
    return (
      <div className="glass-card animate-fade-in" style={{ padding: '40px', textAlign: 'center', maxWidth: '650px', margin: '0 auto' }}>
        <Trophy size={64} color="#f59e0b" style={{ margin: '0 auto 16px auto' }} />
        <h2 style={{ fontSize: '1.8rem', fontWeight: '800' }}>Simulation Complete!</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '6px' }}>
          You scored <strong>{score} out of {GAME_SCENARIOS.length}</strong> correct answers!
        </p>

        <div style={{ margin: '24px 0', background: 'rgba(255,255,255,0.04)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
          <span style={{ fontSize: '0.85rem', color: '#a5b4fc', textTransform: 'uppercase', fontWeight: '700' }}>Earned Reward</span>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#34d399', marginTop: '4px' }}>+{score * 50} XP Added to Profile</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginTop: '4px' }}>
            You've unlocked the <strong>"Phishing Inspector"</strong> Skill Badge 🏅
          </p>
        </div>

        <button className="btn-primary" onClick={handleRestart} style={{ padding: '12px 28px' }}>
          <RotateCcw size={18} /> Play Again
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      
      {/* Top Game Bar */}
      <div className="glass-card" style={{ padding: '20px 24px', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ background: 'var(--gradient-brand)', padding: '8px', borderRadius: '10px', color: 'white' }}>
            <Gamepad2 size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '800' }}>Real-World "Spot The Scam" Simulator</h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Scenario {currentIndex + 1} of {GAME_SCENARIOS.length}</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Streak Indicator */}
          <div className="glass-pill" style={{ borderColor: 'rgba(245, 158, 11, 0.4)', background: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24' }}>
            <Flame size={16} />
            <span>Streak: <strong>{streak} 🔥</strong></span>
          </div>

          {/* Score Indicator */}
          <div className="glass-pill" style={{ borderColor: 'rgba(16, 185, 129, 0.4)', background: 'rgba(16, 185, 129, 0.15)', color: '#34d399' }}>
            <Trophy size={16} />
            <span>Score: <strong>{score}</strong></span>
          </div>
        </div>
      </div>

      {/* Interactive Scenario Card */}
      <div className="glass-card animate-fade-in" style={{ padding: '30px', background: 'rgba(15, 23, 42, 0.95)' }}>
        
        {/* Mock Phone Message Bubble Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: scenario.avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', color: 'white' }}>
              {scenario.sender.charAt(0)}
            </div>
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: '800' }}>{scenario.sender}</h4>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{scenario.time}</span>
            </div>
          </div>

          <span className="glass-pill" style={{ fontSize: '0.75rem', borderColor: 'rgba(255,255,255,0.1)' }}>
            🏷️ {scenario.tag}
          </span>
        </div>

        {/* Message Content Body */}
        <div style={{ background: 'rgba(255,255,255,0.04)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '24px', fontSize: '1rem', lineHeight: '1.6' }}>
          "{scenario.text}"
        </div>

        {/* Action Choice Buttons */}
        {userAnswered === null ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <button
              onClick={() => handleAnswer(true)}
              style={{
                background: 'rgba(244, 63, 94, 0.15)',
                border: '1.5px solid var(--verdict-high-risk)',
                color: 'white',
                padding: '16px',
                borderRadius: '14px',
                fontSize: '1.1rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                transition: 'all 0.2s'
              }}
            >
              <ShieldAlert size={22} color="#f43f5e" />
              <span>🚨 THIS IS A SCAM</span>
            </button>

            <button
              onClick={() => handleAnswer(false)}
              style={{
                background: 'rgba(16, 185, 129, 0.15)',
                border: '1.5px solid var(--verdict-safe)',
                color: 'white',
                padding: '16px',
                borderRadius: '14px',
                fontSize: '1.1rem',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                transition: 'all 0.2s'
              }}
            >
              <CheckCircle2 size={22} color="#10b981" />
              <span>✅ THIS IS SAFE</span>
            </button>
          </div>
        ) : (
          /* Post-Mortem Explanation Box */
          <div className="animate-fade-in" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '20px' }}>
            
            <div 
              style={{
                padding: '16px 20px',
                borderRadius: '14px',
                marginBottom: '20px',
                background: (userAnswered === scenario.isScam) ? 'rgba(16, 185, 129, 0.15)' : 'rgba(244, 63, 94, 0.15)',
                border: `1px solid ${(userAnswered === scenario.isScam) ? '#10b981' : '#f43f5e'}`,
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}
            >
              {(userAnswered === scenario.isScam) ? (
                <CheckCircle2 size={28} color="#10b981" />
              ) : (
                <XCircle size={28} color="#f43f5e" />
              )}
              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: (userAnswered === scenario.isScam) ? '#34d399' : '#f43f5e' }}>
                  {(userAnswered === scenario.isScam) ? 'Correct Answer! 🎉 (+50 XP)' : 'Incorrect Decision!'}
                </h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-main)', marginTop: '2px' }}>
                  {scenario.explanation}
                </p>
              </div>
            </div>

            <button
              className="btn-primary"
              onClick={handleNext}
              style={{ width: '100%', padding: '14px', fontSize: '1rem' }}
            >
              Next Scenario <ArrowRight size={18} />
            </button>

          </div>
        )}

      </div>

    </div>
  );
}
