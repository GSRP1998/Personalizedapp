import React, { useState } from 'react';
import { TrendingUp, DollarSign, AlertCircle, ShieldAlert, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export default function InvestmentLiteracy() {
  const [monthlyDeposit, setMonthlyDeposit] = useState(50);
  const [years, setYears] = useState(10);
  const [annualReturn, setAnnualReturn] = useState(9); // 9% S&P500 average

  // Compound Interest Calculation: A = PMT * (((1 + r/n)^(nt) - 1) / (r/n))
  const months = years * 12;
  const monthlyRate = annualReturn / 100 / 12;
  const totalInvested = monthlyDeposit * months;
  
  const compoundFutureValue = monthlyDeposit * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate));
  const interestEarned = Math.max(0, compoundFutureValue - totalInvested);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      
      {/* Banner */}
      <div className="glass-card" style={{ padding: '28px', background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(6, 182, 212, 0.15) 100%)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <div style={{ background: '#10b981', padding: '12px', borderRadius: '14px', color: 'white' }}>
            <TrendingUp size={28} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: '800' }}>Teen Investment Literacy & Wealth Protection</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginTop: '2px' }}>
              Learn financial fundamentals, compound growth, and how to spot fake money schemes before investing a single dollar.
            </p>
          </div>
        </div>
      </div>

      {/* Grid: Interactive Calculator + 4 Golden Rules */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        
        {/* Interactive Compound Interest vs Scam Risk Simulator */}
        <div className="glass-card" style={{ padding: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
            <DollarSign size={22} color="#10b981" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: '800' }}>Compound Interest Simulator</h3>
          </div>

          {/* Monthly Savings Input */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '0.82rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
              Monthly Savings ($): <strong>${monthlyDeposit} / month</strong>
            </label>
            <input
              type="range"
              min="10"
              max="500"
              step="10"
              value={monthlyDeposit}
              onChange={(e) => setMonthlyDeposit(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#10b981', cursor: 'pointer' }}
            />
          </div>

          {/* Investment Horizon Slider */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '0.82rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
              Time Horizon: <strong>{years} Years</strong>
            </label>
            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#06b6d4', cursor: 'pointer' }}
            />
          </div>

          {/* Output Display Card */}
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.88rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Total Money Out of Pocket:</span>
              <strong style={{ color: '#ffffff' }}>${totalInvested.toLocaleString('en-US', { maximumFractionDigits: 0 })}</strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.88rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Compound Profit Earned (9% Market Avg):</span>
              <strong style={{ color: '#34d399' }}>+${interestEarned.toLocaleString('en-US', { maximumFractionDigits: 0 })}</strong>
            </div>

            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '10px', marginTop: '10px', display: 'flex', justifyContent: 'space-between', fontSize: '1.15rem' }}>
              <span style={{ fontWeight: '800' }}>Projected Wealth Total:</span>
              <strong style={{ fontWeight: '800', color: '#10b981' }}>
                ${compoundFutureValue.toLocaleString('en-US', { maximumFractionDigits: 0 })}
              </strong>
            </div>
          </div>

          {/* Comparison Warning */}
          <div style={{ background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.25)', padding: '14px', borderRadius: '12px', fontSize: '0.85rem' }}>
            <strong style={{ color: '#f43f5e', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldAlert size={16} /> Fake Crypto Bot Claim:
            </strong>
            <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>
              Scammers promise: <em>"$100 into $10,000 in 1 week!"</em> reality: <strong>100% Loss (Rug Pull Collapse)</strong> within 14 days. Real wealth comes from time and discipline!
            </p>
          </div>

        </div>

        {/* 4 Golden Rules for Spotting Fake Investment Schemes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid #f43f5e' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: '800', color: '#f43f5e', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Rule 1: High Return + Zero Risk = 100% Fake
            </h4>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Every legitimate investment (stocks, real estate, bonds) carries risk. Anyone promising "zero risk guaranteed 50% monthly profit" is running a Ponzi scheme.
            </p>
          </div>

          <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid #8b5cf6' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: '800', color: '#a78bfa', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Rule 2: Beware of Influencer "Pump & Dump"
            </h4>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Social media influencers are often paid thousands to promote fake meme tokens or unregistered crypto apps. Never buy an asset just because a celebrity endorsed it.
            </p>
          </div>

          <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid #06b6d4' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: '800', color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Rule 3: Unregulated Brokers & Withdrawal Traps
            </h4>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Scammers create fake trading website dashboards that show your account growing to $50,000, but when you request a withdrawal, they demand a $1,000 "tax fee" and vanish.
            </p>
          </div>

          <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid #10b981' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: '800', color: '#34d399', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Rule 4: Stick to Regulated Platforms
            </h4>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Only open accounts on licensed financial institutions (SEC/FINRA/SEBI regulated). Always verify broker credentials before depositing funds.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
