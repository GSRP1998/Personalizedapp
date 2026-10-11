import React, { useState } from 'react';
import { LEARNING_MODULES } from '../data/mockData';
import { BookOpen, ShieldAlert, TrendingUp, Briefcase, DollarSign, Clock, CheckCircle2, ChevronDown, ChevronUp, Download } from 'lucide-react';

const iconMap = {
  ShieldAlert, TrendingUp, Briefcase, DollarSign
};

export default function LearningHub() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedModuleId, setExpandedModuleId] = useState(LEARNING_MODULES[0].id);
  const [showCheatSheet, setShowCheatSheet] = useState(false);

  const categories = ['All', 'Cyber Safety', 'Investment Literacy', 'Teen Money', 'Financial Literacy'];

  const filteredModules = selectedCategory === 'All' 
    ? LEARNING_MODULES 
    : LEARNING_MODULES.filter(m => m.category === selectedCategory);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Bar */}
      <div className="glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ background: 'var(--gradient-brand)', padding: '10px', borderRadius: '12px', color: 'white' }}>
              <BookOpen size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '800' }}>ScamSense Teen Learning Hub</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                Bite-sized interactive lessons on scam patterns & money safety.
              </p>
            </div>
          </div>
        </div>

        <button
          className="btn-secondary"
          onClick={() => setShowCheatSheet(!showCheatSheet)}
          style={{ background: 'rgba(99, 102, 241, 0.15)', borderColor: 'rgba(99, 102, 241, 0.3)', color: '#a5b4fc' }}
        >
          <Download size={16} /> Download Teen Safety Cheat Sheet
        </button>
      </div>

      {/* Category Filter Pills */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              background: selectedCategory === cat ? 'var(--gradient-brand)' : 'rgba(255,255,255,0.04)',
              border: '1px solid',
              borderColor: selectedCategory === cat ? 'var(--primary-indigo)' : 'rgba(255,255,255,0.08)',
              color: selectedCategory === cat ? '#ffffff' : 'var(--text-muted)',
              padding: '8px 16px',
              borderRadius: '20px',
              fontSize: '0.84rem',
              fontWeight: selectedCategory === cat ? '700' : '500',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Downloadable Cheat Sheet Modal / Callout */}
      {showCheatSheet && (
        <div className="glass-card animate-fade-in" style={{ padding: '24px', border: '1.5px solid var(--primary-indigo)', background: 'rgba(15, 23, 42, 0.98)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#a5b4fc' }}>📄 ScamSense Official Teen Safety Cheat Sheet</h3>
            <button onClick={() => setShowCheatSheet(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1rem' }}>✕</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', fontSize: '0.88rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '14px', borderRadius: '12px' }}>
              <strong style={{ color: '#f43f5e', display: 'block', marginBottom: '6px' }}>🚨 Top 5 Red Flags:</strong>
              <ul style={{ paddingLeft: '18px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                <li>Urgency ("Act in 15 mins or account deleted")</li>
                <li>Demanding payment via Gift Cards or Crypto</li>
                <li>Guaranteed 100%+ profit promises</li>
                <li>Mismatched link domain URLs (.tk, .info)</li>
                <li>Pay-to-work job onboarding fees</li>
              </ul>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '14px', borderRadius: '12px' }}>
              <strong style={{ color: '#34d399', display: 'block', marginBottom: '6px' }}>🛡️ The 3-Second Golden Rule:</strong>
              <ol style={{ paddingLeft: '18px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                <li><strong>STOP:</strong> Don't click or send money in panic.</li>
                <li><strong>CHECK:</strong> Paste in ScamSense AI Detector.</li>
                <li><strong>VERIFY:</strong> Contact official source directly.</li>
              </ol>
            </div>
          </div>
        </div>
      )}

      {/* Modules List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {filteredModules.map(mod => {
          const IconComponent = iconMap[mod.icon] || BookOpen;
          const isExpanded = expandedModuleId === mod.id;

          return (
            <div
              key={mod.id}
              className="glass-card"
              style={{
                padding: '24px',
                borderColor: isExpanded ? mod.color : 'rgba(255,255,255,0.08)',
                transition: 'all 0.25s ease'
              }}
            >
              {/* Header */}
              <div 
                onClick={() => setExpandedModuleId(isExpanded ? null : mod.id)}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', flexWrap: 'wrap', gap: '12px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ background: `${mod.color}22`, padding: '12px', borderRadius: '14px', border: `1px solid ${mod.color}44` }}>
                    <IconComponent size={24} color={mod.color} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span className="glass-pill" style={{ fontSize: '0.7rem', padding: '2px 8px', borderColor: mod.color, color: mod.color }}>
                        {mod.badge}
                      </span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={12} /> {mod.readTime}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: '800', marginTop: '4px' }}>{mod.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{mod.subtitle}</p>
                  </div>
                </div>

                <div style={{ color: mod.color }}>
                  {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </div>

              {/* Lesson Cards Content */}
              {isExpanded && (
                <div className="animate-fade-in" style={{ marginTop: '20px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {mod.lessons.map((les, idx) => (
                    <div key={idx} style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                      <h4 style={{ fontSize: '0.98rem', fontWeight: '800', color: mod.color, marginBottom: '6px' }}>
                        {idx + 1}. {les.heading}
                      </h4>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-main)', lineHeight: '1.6', whitespace: 'pre-line' }}>
                        {les.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
}
