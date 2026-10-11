import React from 'react';
import { ShieldCheck, BarChart2, Lock, EyeOff, Database, Sparkles, TrendingUp, CheckCircle2 } from 'lucide-react';

export default function SafetyDashboard({ userStats }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      
      {/* Header Banner */}
      <div className="glass-card" style={{ padding: '28px', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(139, 92, 246, 0.15) 100%)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#a5b4fc', textTransform: 'uppercase', letterSpacing: '1px' }}>
              SAFETY & OUTCOMES ANALYTICS
            </span>
            <h2 style={{ fontSize: '1.6rem', fontWeight: '800', marginTop: '4px' }}>Your Digital Protection Metrics</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Track scam scans, financial literacy growth, and community protection impact.
            </p>
          </div>

          <div className="glass-pill" style={{ background: 'rgba(16, 185, 129, 0.15)', borderColor: '#10b981', color: '#34d399', fontSize: '0.9rem' }}>
            <ShieldCheck size={18} /> Account Status: <strong>Safe & Protected</strong>
          </div>
        </div>
      </div>

      {/* 4 Outcome Metric Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }} className="metrics-grid">
        
        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ background: 'rgba(99, 102, 241, 0.15)', color: '#6366f1', width: '38px', height: '38px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
            <ShieldCheck size={20} />
          </div>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>Safer Decision Making</span>
          <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#ffffff', marginTop: '2px' }}>98.4%</h3>
          <span style={{ fontSize: '0.74rem', color: '#34d399' }}>+12% vs last month</span>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ background: 'rgba(6, 182, 212, 0.15)', color: '#06b6d4', width: '38px', height: '38px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
            <BarChart2 size={20} />
          </div>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>Scams Analyzed</span>
          <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#ffffff', marginTop: '2px' }}>{userStats.scansCount} Scans</h3>
          <span style={{ fontSize: '0.74rem', color: '#a5b4fc' }}>AI Pattern Engine</span>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', width: '38px', height: '38px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
            <TrendingUp size={20} />
          </div>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>Money Habits Score</span>
          <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#34d399', marginTop: '2px' }}>Level 5</h3>
          <span style={{ fontSize: '0.74rem', color: 'var(--text-dim)' }}>Investment Literacy</span>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b', width: '38px', height: '38px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
            <Sparkles size={20} />
          </div>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>Community Shield</span>
          <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#fbbf24', marginTop: '2px' }}>45,200+</h3>
          <span style={{ fontSize: '0.74rem', color: '#a5b4fc' }}>Teens Protected</span>
        </div>

      </div>

      {/* Built On Trust Section (Matching Infographic bottom right) */}
      <div className="glass-card" style={{ padding: '28px' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Lock size={20} color="var(--primary-indigo)" /> BUILT ON TRUST — Safety & Privacy Guarantees
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <Sparkles size={24} color="#6366f1" style={{ marginBottom: '8px' }} />
            <h4 style={{ fontSize: '0.95rem', fontWeight: '800' }}>AI Powered Analysis</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Advanced NLP & computer vision pattern scanning.
            </p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <Database size={24} color="#06b6d4" style={{ marginBottom: '8px' }} />
            <h4 style={{ fontSize: '0.95rem', fontWeight: '800' }}>Secure Database</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Encrypted scam threat intelligence sharing.
            </p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <EyeOff size={24} color="#10b981" style={{ marginBottom: '8px' }} />
            <h4 style={{ fontSize: '0.95rem', fontWeight: '800' }}>Privacy First</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              No personal data sold or retained unnecessarily.
            </p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <CheckCircle2 size={24} color="#f59e0b" style={{ marginBottom: '8px' }} />
            <h4 style={{ fontSize: '0.95rem', fontWeight: '800' }}>Safe & Smart Learning</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Curated by teen safety & financial literacy educators.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
