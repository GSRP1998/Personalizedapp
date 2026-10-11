import React, { useState } from 'react';
import { PROCESS_FLOW_STEPS } from '../data/mockData';
import { MessageSquare, Search, Brain, AlertTriangle, Lightbulb, Trophy, TrendingUp, ChevronRight, CheckCircle2 } from 'lucide-react';

const iconMap = {
  MessageSquare: MessageSquare,
  Search: Search,
  Brain: Brain,
  AlertTriangle: AlertTriangle,
  Lightbulb: Lightbulb,
  Trophy: Trophy,
  TrendingUp: TrendingUp
};

export default function ProcessFlow({ onSelectStep }) {
  const [activeStep, setActiveStep] = useState(1);

  const currentStep = PROCESS_FLOW_STEPS.find(s => s.id === activeStep) || PROCESS_FLOW_STEPS[0];

  return (
    <div className="glass-card" style={{ padding: '24px', marginBottom: '28px', background: 'linear-gradient(180deg, rgba(18, 24, 43, 0.9) 0%, rgba(12, 17, 31, 0.95) 100%)' }}>
      
      {/* Flow Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ background: 'var(--gradient-brand)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '800', letterSpacing: '1px' }}>
              PROCESS FLOW
            </span>
            <ChevronRight size={18} color="var(--primary-indigo)" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>How ScamSense Protects You in 7 Steps</h3>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>
            From receiving a suspicious DM to building lifetime investment literacy.
          </p>
        </div>

        <span style={{ fontSize: '0.8rem', color: '#a5b4fc', background: 'rgba(99, 102, 241, 0.12)', padding: '6px 14px', borderRadius: '20px', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
          Click any step to inspect
        </span>
      </div>

      {/* 7-Step Horizontal Bar */}
      <div className="process-flow-container">
        {PROCESS_FLOW_STEPS.map((step) => {
          const IconComp = iconMap[step.icon] || MessageSquare;
          const isSelected = activeStep === step.id;

          return (
            <div
              key={step.id}
              className="process-step-card"
              onClick={() => {
                setActiveStep(step.id);
                if (onSelectStep) onSelectStep(step.id);
              }}
              style={{
                borderColor: isSelected ? step.color : 'rgba(255,255,255,0.08)',
                background: isSelected ? `rgba(99, 102, 241, 0.15)` : 'rgba(255,255,255,0.02)',
                transform: isSelected ? 'translateY(-3px)' : 'none',
                boxShadow: isSelected ? `0 6px 20px ${step.color}33` : 'none'
              }}
            >
              <div 
                className="process-step-number"
                style={{ background: isSelected ? step.color : 'rgba(255,255,255,0.1)' }}
              >
                {step.id}
              </div>

              <div style={{ margin: '4px 0', color: isSelected ? '#ffffff' : 'var(--text-muted)' }}>
                <IconComp size={22} color={step.color} />
              </div>

              <h4 style={{ fontSize: '0.85rem', fontWeight: '800', marginTop: '4px', color: isSelected ? '#ffffff' : 'var(--text-main)' }}>
                {step.title}
              </h4>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '2px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {step.subtitle}
              </span>

              {isSelected && (
                <div style={{ position: 'absolute', top: '8px', right: '8px' }}>
                  <CheckCircle2 size={14} color={step.color} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Expanded Step Detail Box */}
      <div 
        className="animate-fade-in"
        style={{
          marginTop: '18px',
          padding: '16px 20px',
          background: 'rgba(255, 255, 255, 0.03)',
          borderLeft: `4px solid ${currentStep.color}`,
          borderRadius: '0 12px 12px 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div>
          <span style={{ fontSize: '0.75rem', fontWeight: '700', color: currentStep.color, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Step {currentStep.id}: {currentStep.title} — {currentStep.subtitle}
          </span>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-main)', marginTop: '4px' }}>
            {currentStep.description}
          </p>
        </div>

        <button
          className="btn-secondary"
          onClick={() => {
            if (onSelectStep) onSelectStep(currentStep.id);
          }}
          style={{ fontSize: '0.8rem', padding: '6px 14px' }}
        >
          Execute Step {currentStep.id} →
        </button>
      </div>

    </div>
  );
}
