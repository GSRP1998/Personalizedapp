import React from 'react';
import { Shield, Smartphone, Monitor, Sparkles, Award, ExternalLink } from 'lucide-react';

export default function Header({ viewMode, setViewMode, activeTab, setActiveTab, userXP }) {
  return (
    <header style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', background: 'rgba(9, 13, 22, 0.85)', backdropFilter: 'blur(16px)', position: 'sticky', top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '16px 24px' }}>
        
        {/* Top Announcement / Mission Banner */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span className="glass-pill" style={{ borderColor: 'rgba(99, 102, 241, 0.4)', background: 'rgba(99, 102, 241, 0.15)' }}>
              <Sparkles size={14} color="#8b5cf6" />
              <span>MISSION: Safer Teens. Wiser Choices. Better Future.</span>
            </span>
            <div style={{ display: 'flex', gap: '8px' }} className="mission-tags">
              <span className="glass-pill" style={{ fontSize: '0.75rem', padding: '3px 10px' }}>🛡️ Detect Scams</span>
              <span className="glass-pill" style={{ fontSize: '0.75rem', padding: '3px 10px' }}>🎓 Build Skills</span>
              <span className="glass-pill" style={{ fontSize: '0.75rem', padding: '3px 10px' }}>📈 Invest Wisely</span>
            </div>
          </div>

          {/* User Score & Mode Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div className="glass-pill" style={{ background: 'rgba(16, 185, 129, 0.15)', borderColor: 'rgba(16, 185, 129, 0.3)', color: '#34d399' }}>
              <Award size={16} />
              <span>XP: <strong>{userXP} pts</strong></span>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '12px', padding: '4px', display: 'flex', gap: '4px', border: '1px solid rgba(255,255,255,0.1)' }}>
              <button
                onClick={() => setViewMode('dashboard')}
                style={{
                  background: viewMode === 'dashboard' ? 'var(--gradient-brand)' : 'transparent',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '6px 14px',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s'
                }}
              >
                <Monitor size={15} /> Full Dashboard
              </button>
              <button
                onClick={() => setViewMode('phone')}
                style={{
                  background: viewMode === 'phone' ? 'var(--gradient-brand)' : 'transparent',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '6px 14px',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s'
                }}
              >
                <Smartphone size={15} /> Teen Mobile View
              </button>
            </div>
          </div>
        </div>

        {/* Brand Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ position: 'relative' }}>
              <img 
                src="/app_logo.png" 
                alt="ScamSense Logo" 
                style={{ width: '52px', height: '52px', borderRadius: '14px', boxShadow: '0 0 20px rgba(99, 102, 241, 0.4)', objectFit: 'cover' }}
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
            <div>
              <h1 style={{ fontSize: '1.9rem', fontWeight: '800', lineHeight: 1.1, display: 'flex', alignItems: 'center', gap: '8px' }}>
                ScamSense <span style={{ fontSize: '0.8rem', padding: '3px 8px', borderRadius: '6px', background: 'rgba(99, 102, 241, 0.2)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,0.3)', verticalAlign: 'middle' }}>AI v2.4</span>
              </h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '2px' }}>
                AI-Era Scam and Investment Literacy app for teens
              </p>
            </div>
          </div>

          {/* Nav Tabs */}
          {viewMode === 'dashboard' && (
            <nav style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {[
                { id: 'detector', label: 'AI Scam Detector', icon: 'Shield' },
                { id: 'simulator', label: 'Spot-The-Scam Game', icon: 'Gamepad2' },
                { id: 'invest', label: 'Investment Literacy', icon: 'TrendingUp' },
                { id: 'learn', label: 'Learning Hub', icon: 'BookOpen' },
                { id: 'community', label: 'Community & Leaderboard', icon: 'Users' },
                { id: 'dashboard', label: 'Safety Stats', icon: 'BarChart3' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    background: activeTab === tab.id ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255,255,255,0.03)',
                    border: '1px solid',
                    borderColor: activeTab === tab.id ? 'var(--primary-indigo)' : 'rgba(255,255,255,0.08)',
                    color: activeTab === tab.id ? '#ffffff' : 'var(--text-muted)',
                    padding: '8px 16px',
                    borderRadius: '10px',
                    fontSize: '0.85rem',
                    fontWeight: activeTab === tab.id ? '700' : '500',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          )}
        </div>

      </div>
    </header>
  );
}
