import React, { useState } from 'react';
import { 
  Home, BookOpen, Shield, BarChart2, User, Bell, 
  Search, AlertTriangle, CheckCircle2, HelpCircle, ShieldAlert, Sparkles, Send
} from 'lucide-react';
import { analyzeContent } from '../data/mockData';

export default function MobilePhoneSimulator() {
  const [activePhoneTab, setActivePhoneTab] = useState('home');
  const [phoneInput, setPhoneInput] = useState('"Congratulations! You won ₹50,000. Pay ₹99 to claim your prize."');
  const [phoneVerdict, setPhoneVerdict] = useState({
    verdict: 'High Risk',
    score: 95,
    text: 'Multiple scam indicators detected! Urgency & fee required.'
  });

  const handlePhoneScan = () => {
    if (!phoneInput) return;
    const res = analyzeContent('text', phoneInput);
    setPhoneVerdict({
      verdict: res.verdict,
      score: res.riskScore,
      text: res.explanation
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px 0' }}>
      
      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <span className="glass-pill" style={{ background: 'rgba(99, 102, 241, 0.15)', borderColor: 'rgba(99, 102, 241, 0.3)', marginBottom: '8px' }}>
          📱 Interactive Teen App Simulator
        </span>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginTop: '6px' }}>Experience ScamSense on Mobile</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
          Try the exact smartphone user interface designed for teens.
        </p>
      </div>

      {/* 3D Phone Mockup Frame */}
      <div className="phone-mockup-frame">
        
        {/* Notch */}
        <div className="phone-notch">
          <div className="phone-camera" />
        </div>

        {/* Screen Content */}
        <div className="phone-screen-content">
          
          {/* Status Bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)', marginBottom: '16px' }}>
            <span>9:41</span>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <span>5G</span>
              <div style={{ width: '18px', height: '10px', border: '1.5px solid var(--text-muted)', borderRadius: '3px', padding: '1px' }}>
                <div style={{ width: '70%', height: '100%', background: 'var(--text-muted)', borderRadius: '1px' }} />
              </div>
            </div>
          </div>

          {/* App Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <img src="/app_logo.png" alt="Logo" style={{ width: '32px', height: '32px', borderRadius: '8px' }} />
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: '800', lineHeight: 1 }}>ScamSense</h4>
                <span style={{ fontSize: '0.7rem', color: '#a5b4fc' }}>Hi, User 👋 Stay alert.</span>
              </div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.08)', padding: '6px', borderRadius: '50%', color: 'white', cursor: 'pointer' }}>
              <Bell size={16} />
            </div>
          </div>

          {/* SCREEN CONTENT SWITCHER */}
          {activePhoneTab === 'home' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              
              {/* Scan Card */}
              <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '14px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                  Paste a message, link or image
                </span>
                <input
                  type="text"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  style={{
                    width: '100%',
                    background: 'rgba(12, 17, 31, 0.9)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '10px',
                    padding: '8px 12px',
                    color: 'white',
                    fontSize: '0.8rem',
                    outline: 'none',
                    marginBottom: '10px'
                  }}
                />
                <button
                  onClick={handlePhoneScan}
                  style={{
                    width: '100%',
                    background: 'var(--gradient-brand)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '8px',
                    fontSize: '0.82rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <Search size={14} /> Analyze
                </button>
              </div>

              {/* Recent Scan Verdict Box */}
              <div style={{ background: 'rgba(244, 63, 94, 0.12)', border: '1px solid rgba(244, 63, 94, 0.3)', borderRadius: '14px', padding: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: '700', color: '#fda4af', textTransform: 'uppercase' }}>
                    Recent Scan Verdict
                  </span>
                  <span style={{ fontSize: '0.85rem', fontWeight: '800', color: '#f43f5e' }}>
                    {phoneVerdict.score}% Risk
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ShieldAlert size={20} color="#f43f5e" />
                  <div>
                    <h5 style={{ fontSize: '0.88rem', fontWeight: '800', color: '#f43f5e' }}>{phoneVerdict.verdict}</h5>
                    <p style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{phoneVerdict.text}</p>
                  </div>
                </div>
              </div>

              {/* Verdict Legend Cards matching Infographic */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ fontSize: '0.72rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Verdict Levels Standard
                </span>
                <div style={{ background: 'rgba(244, 63, 94, 0.15)', border: '1px solid rgba(244, 63, 94, 0.3)', padding: '8px 10px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ShieldAlert size={16} color="#f43f5e" />
                  <div>
                    <strong style={{ fontSize: '0.78rem', color: '#f43f5e', display: 'block' }}>High Risk</strong>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Multiple scam indicators detected</span>
                  </div>
                </div>

                <div style={{ background: 'rgba(245, 158, 11, 0.15)', border: '1px solid rgba(245, 158, 11, 0.3)', padding: '8px 10px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <AlertTriangle size={16} color="#f59e0b" />
                  <div>
                    <strong style={{ fontSize: '0.78rem', color: '#f59e0b', display: 'block' }}>Be Careful</strong>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Some suspicious signs</span>
                  </div>
                </div>

                <div style={{ background: 'rgba(14, 165, 233, 0.15)', border: '1px solid rgba(14, 165, 233, 0.3)', padding: '8px 10px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <HelpCircle size={16} color="#0ea5e9" />
                  <div>
                    <strong style={{ fontSize: '0.78rem', color: '#0ea5e9', display: 'block' }}>Verify</strong>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Insufficient information</span>
                  </div>
                </div>

                <div style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '8px 10px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="#10b981" />
                  <div>
                    <strong style={{ fontSize: '0.78rem', color: '#10b981', display: 'block' }}>Looks Safe</strong>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>No major indicators</span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {activePhoneTab === 'learn' && (
            <div style={{ fontSize: '0.8rem' }}>
              <h4 style={{ fontWeight: '800', marginBottom: '8px' }}>📚 Quick Teen Lessons</h4>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '10px', marginBottom: '8px' }}>
                <strong style={{ color: '#a5b4fc' }}>Lesson 1: Phishing 101</strong>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '2px' }}>Never click links in panic messages.</p>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '10px' }}>
                <strong style={{ color: '#34d399' }}>Lesson 2: Fake Yields</strong>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '2px' }}>100% daily returns are ALWAYS Ponzi traps.</p>
              </div>
            </div>
          )}

          {activePhoneTab === 'scan' && (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <Shield size={36} color="var(--primary-indigo)" style={{ margin: '0 auto 10px auto' }} />
              <h4 style={{ fontSize: '0.9rem', fontWeight: '800' }}>AI Camera Scanner</h4>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Point camera at any printed flyer, receipt or screen.</p>
            </div>
          )}

          {activePhoneTab === 'progress' && (
            <div style={{ fontSize: '0.8rem' }}>
              <h4 style={{ fontWeight: '800', marginBottom: '8px' }}>📊 Your Safety Score</h4>
              <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#34d399' }}>880 / 1000</div>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Scam Buster Level 4</span>
            </div>
          )}

          {activePhoneTab === 'profile' && (
            <div style={{ fontSize: '0.8rem', textAlign: 'center', paddingTop: '10px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--gradient-brand)', margin: '0 auto 8px auto', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800' }}>
                Z
              </div>
              <h4 style={{ fontWeight: '800' }}>Alex Teen User</h4>
              <span style={{ fontSize: '0.72rem', color: '#a5b4fc' }}>Shield Master Badge 🛡️</span>
            </div>
          )}

        </div>

        {/* Bottom Navigation Bar */}
        <div className="phone-nav-bar">
          <div className={`phone-nav-item ${activePhoneTab === 'home' ? 'active' : ''}`} onClick={() => setActivePhoneTab('home')}>
            <Home size={18} />
            <span>Home</span>
          </div>
          <div className={`phone-nav-item ${activePhoneTab === 'learn' ? 'active' : ''}`} onClick={() => setActivePhoneTab('learn')}>
            <BookOpen size={18} />
            <span>Learn</span>
          </div>
          <div className={`phone-nav-item ${activePhoneTab === 'scan' ? 'active' : ''}`} onClick={() => setActivePhoneTab('scan')}>
            <Shield size={18} />
            <span>Scan</span>
          </div>
          <div className={`phone-nav-item ${activePhoneTab === 'progress' ? 'active' : ''}`} onClick={() => setActivePhoneTab('progress')}>
            <BarChart2 size={18} />
            <span>Progress</span>
          </div>
          <div className={`phone-nav-item ${activePhoneTab === 'profile' ? 'active' : ''}`} onClick={() => setActivePhoneTab('profile')}>
            <User size={18} />
            <span>Profile</span>
          </div>
        </div>

      </div>

    </div>
  );
}
