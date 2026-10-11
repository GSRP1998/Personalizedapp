import React, { useState } from 'react';
import { COMMUNITY_LEADERBOARD } from '../data/mockData';
import { Users, Trophy, Flame, ShieldAlert, Award, Send, CheckCircle2, Heart } from 'lucide-react';

export default function CommunityLeaderboard({ reportedScams, onReportScam }) {
  const [reportInput, setReportInput] = useState('');
  const [reportSuccess, setReportSuccess] = useState(false);

  const handleSubmitReport = (e) => {
    e.preventDefault();
    if (!reportInput) return;
    if (onReportScam) onReportScam(reportInput, { verdict: 'High Risk', riskScore: 90, explanation: 'Community submitted suspicious message.' });
    setReportInput('');
    setReportSuccess(true);
    setTimeout(() => setReportSuccess(false), 3000);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
      
      {/* Community Leaderboard */}
      <div className="glass-card" style={{ padding: '28px' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ background: 'var(--gradient-brand)', padding: '10px', borderRadius: '12px', color: 'white' }}>
              <Trophy size={22} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: '800' }}>Teen Leaderboard</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>
                Top Scam Busters this month
              </p>
            </div>
          </div>
        </div>

        {/* Leaderboard List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {COMMUNITY_LEADERBOARD.map((user) => (
            <div 
              key={user.rank}
              style={{
                background: user.rank === 1 ? 'rgba(99, 102, 241, 0.15)' : 'rgba(255,255,255,0.03)',
                border: '1px solid',
                borderColor: user.rank === 1 ? 'var(--primary-indigo)' : 'rgba(255,255,255,0.08)',
                padding: '12px 16px',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <span 
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: user.rank === 1 ? '#f59e0b' : user.rank === 2 ? '#94a3b8' : '#b45309',
                    color: 'white',
                    fontWeight: '800',
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {user.rank}
                </span>

                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {user.name}
                  </h4>
                  <span style={{ fontSize: '0.75rem', color: '#a5b4fc' }}>
                    {user.badge}
                  </span>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <strong style={{ fontSize: '0.95rem', color: '#34d399', display: 'block' }}>
                  {user.xp} XP
                </strong>
                <span style={{ fontSize: '0.72rem', color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '3px', justifyContent: 'flex-end' }}>
                  <Flame size={12} /> {user.streak}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Real Teen Characters & Community Alert Feed */}
      <div className="glass-card" style={{ padding: '28px' }}>
        
        {/* Teen Illustration Banner */}
        <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '16px', padding: '16px', marginBottom: '20px', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <img 
            src="/hero_avatar.png" 
            alt="Teen Characters" 
            style={{ width: '100px', height: '80px', borderRadius: '12px', objectFit: 'cover' }}
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#38bdf8', textTransform: 'uppercase' }}>REAL TEEN COMMUNITY</span>
            <h4 style={{ fontSize: '1.05rem', fontWeight: '800', marginTop: '2px' }}>Think. Check. Stay Safe.</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Over 45,000 teens reporting & stopping scams together.</p>
          </div>
        </div>

        {/* Community Scam Report Form */}
        <h3 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '10px' }}>📢 Warn Other Teens: Submit a Scam</h3>
        <form onSubmit={handleSubmitReport} style={{ marginBottom: '20px' }}>
          <textarea
            className="custom-input"
            rows={3}
            placeholder="Paste suspicious text message, Instagram account handle, or link you received..."
            value={reportInput}
            onChange={(e) => setReportInput(e.target.value)}
            style={{ marginBottom: '10px', fontSize: '0.85rem' }}
          />
          <button className="btn-primary" type="submit" disabled={!reportInput} style={{ width: '100%', padding: '10px' }}>
            {reportSuccess ? <><CheckCircle2 size={16} /> Scam Reported to Network!</> : <><Send size={16} /> Broadcast Community Alert</>}
          </button>
        </form>

        {/* Live Community Feed */}
        <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '10px' }}>
          Recent Community Alerts ({reportedScams.length + 2})
        </h4>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '200px', overflowY: 'auto' }}>
          {reportedScams.map((scam, i) => (
            <div key={i} style={{ background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.25)', padding: '10px 14px', borderRadius: '10px', fontSize: '0.82rem' }}>
              <span style={{ fontWeight: '800', color: '#f43f5e', display: 'block' }}>🚨 Reported Scam Alert:</span>
              <p style={{ color: 'var(--text-main)', margin: '3px 0' }}>"{scam.text}"</p>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>Reported by Teen Scout • Just now</span>
            </div>
          ))}

          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', padding: '10px 14px', borderRadius: '10px', fontSize: '0.82rem' }}>
            <span style={{ fontWeight: '800', color: '#f59e0b', display: 'block' }}>⚠️ Instagram DM Crypto Giveaway</span>
            <p style={{ color: 'var(--text-muted)', margin: '3px 0' }}>"DM @crypto_fast_bot to double $50 in 1 hour."</p>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>Reported by @CyberAlex_07 • 12 mins ago</span>
          </div>
        </div>

      </div>

    </div>
  );
}
