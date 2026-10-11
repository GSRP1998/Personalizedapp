import React, { useState } from 'react';
import { 
  Home, BookOpen, Shield, BarChart2, User, Bell, 
  Search, AlertTriangle, CheckCircle2, HelpCircle, ShieldAlert, Sparkles, Send, 
  ArrowRight, ChevronRight, Zap, Award, Play, AlertCircle, RefreshCw, Upload, Lock,
  TrendingUp, Users, Check, X, FileText, Smartphone, Monitor, Camera, Image as ImageIcon, Volume2
} from 'lucide-react';
import { INPUT_METHODS, PRESET_SAMPLE_SCAMS, analyzeContent } from '../data/mockData';
import ProcessFlow from './ProcessFlow';
import RealWorldSimulator from './RealWorldSimulator';
import InvestmentLiteracy from './InvestmentLiteracy';
import LearningHub from './LearningHub';
import CommunityLeaderboard from './CommunityLeaderboard';

// Custom Target Scanner Icon for 'Scan' Tab matching reference image exactly
const TargetScanIcon = ({ size = 20, color = "#64748b" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3.2" />
    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
  </svg>
);

export default function DirectMobileApp({ 
  userXP, 
  onAddXP, 
  reportedScams, 
  onReportScam 
}) {
  const [activeTab, setActiveTab] = useState('home');
  const [inputMessage, setInputMessage] = useState('"Congratulations! You won ₹50,000. Pay ₹999 to claim your prize."');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [recentScanExpanded, setRecentScanExpanded] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [scanType, setScanType] = useState('text');
  const [deviceFrameMode, setDeviceFrameMode] = useState('fullscreen'); // 'fullscreen' or 'frame'
  const [uploadedFileName, setUploadedFileName] = useState(null);

  // Handle Scan action
  const handleRunScan = (textToAnalyze = inputMessage) => {
    if (!textToAnalyze || textToAnalyze.trim() === '') return;
    setIsAnalyzing(true);
    setTimeout(() => {
      const res = analyzeContent(scanType, textToAnalyze);
      setAnalysisResult(res);
      setIsAnalyzing(false);
      onAddXP(15);
    }, 500);
  };

  // Image Upload handler
  const handleImageUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      setUploadedFileName(file.name);
      setInputMessage(`[OCR Scan: ${file.name}]\n"Congratulations! You won ₹50,000 in festival lottery. Pay ₹999 processing fee immediately to claim."`);
      setScanType('image');
    }
  };

  // Default Recent Scan matching reference screenshot
  const defaultRecentScan = {
    verdict: 'High Risk',
    score: 95,
    text: '"Congratulations! You won ₹50,000. Pay ₹999 to claim your prize."',
    explanation: 'Scammers create fake urgency and request upfront fees (₹999) to claim non-existent prizes.',
    redFlags: [
      'Asks for upfront payment/fee (₹999) to claim prize',
      'Unsolicited lottery win notification',
      'Urgent action demanded'
    ]
  };

  const currentRecent = analysisResult || defaultRecentScan;

  // Render Inner App UI
  const renderAppContent = () => (
    <div style={{
      width: '100%',
      minHeight: deviceFrameMode === 'frame' ? '680px' : '100vh',
      background: '#090d16',
      backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(79, 70, 229, 0.28) 0%, transparent 40%), radial-gradient(circle at 90% 80%, rgba(147, 51, 234, 0.22) 0%, transparent 40%)',
      color: '#ffffff',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      paddingBottom: '85px',
      fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
      boxSizing: 'border-box'
    }}>

      {/* TOP PHONE STATUS BAR */}
      <div style={{
        padding: '8px 20px 4px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '0.8rem',
        fontWeight: '700',
        color: '#ffffff',
        background: 'rgba(9, 13, 22, 0.95)',
        zIndex: 101
      }}>
        <span>9:41</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '0.72rem', letterSpacing: '-0.5px' }}>5G</span>
          <div style={{ width: '18px', height: '9px', border: '1.5px solid #ffffff', borderRadius: '3px', padding: '1px', display: 'flex', alignItems: 'center' }}>
            <div style={{ width: '75%', height: '100%', background: '#ffffff', borderRadius: '1px' }} />
          </div>
        </div>
      </div>

      {/* TOP APP HEADER */}
      <header style={{
        padding: '12px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        background: 'rgba(9, 13, 22, 0.92)',
        backdropFilter: 'blur(12px)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Logo with shield + circuit icon */}
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #9333ea 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 16px rgba(124, 58, 237, 0.5)',
            position: 'relative'
          }}>
            <Shield size={24} color="#ffffff" />
            <Sparkles size={12} color="#5eead4" style={{ position: 'absolute', top: '4px', right: '4px' }} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.3rem', fontWeight: '800', margin: 0, lineHeight: 1.1, color: '#ffffff', letterSpacing: '-0.3px' }}>
              ScamSense
            </h1>
          </div>
        </div>

        {/* Action icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div 
            onClick={() => setShowNotifications(!showNotifications)}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              position: 'relative',
              transition: 'all 0.2s'
            }}
          >
            <Bell size={20} color="#ffffff" />
            <span style={{
              position: 'absolute',
              top: '5px',
              right: '5px',
              width: '9px',
              height: '9px',
              borderRadius: '50%',
              background: '#f43f5e',
              border: '2px solid #090d16'
            }} />
          </div>
        </div>
      </header>

      {/* NOTIFICATIONS DRAWER POPUP */}
      {showNotifications && (
        <div style={{
          background: 'rgba(18, 24, 43, 0.96)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
          padding: '16px 20px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
          animation: 'fadeIn 0.2s ease-out'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: '800', color: '#ffffff', margin: 0 }}>🔔 Scam Alerts & News</h4>
            <X size={18} style={{ cursor: 'pointer', color: '#94a3b8' }} onClick={() => setShowNotifications(false)} />
          </div>
          <div style={{ fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ background: 'rgba(244, 63, 94, 0.15)', padding: '10px 12px', borderRadius: '10px', borderLeft: '3px solid #f43f5e' }}>
              <strong style={{ color: '#fda4af' }}>New WhatsApp Scam Alert:</strong> Fake festival lottery & ₹999 fee messages circulating today. Never click links asking for fees!
            </div>
            <div style={{ background: 'rgba(99, 102, 241, 0.15)', padding: '10px 12px', borderRadius: '10px', borderLeft: '3px solid #6366f1' }}>
              <strong style={{ color: '#a5b4fc' }}>Daily Quiz Ready:</strong> Spot the Scam challenge is live. Earn +30 XP today!
            </div>
          </div>
        </div>
      )}

      {/* MAIN CONTAINER */}
      <main style={{ flex: 1, padding: '16px 18px', maxWidth: '540px', width: '100%', margin: '0 auto' }}>

        {/* TAB 1: HOME (Exact match to Reference Screenshot) */}
        {activeTab === 'home' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {/* GREETING & STATUS BANNER (Matching image) */}
            <div style={{ paddingLeft: '2px', marginBottom: '2px' }}>
              <h2 style={{ fontSize: '1.45rem', fontWeight: '800', margin: '0 0 2px 0', color: '#ffffff' }}>
                Hi, User 👋
              </h2>
              <p style={{ fontSize: '0.92rem', color: '#cbd5e1', margin: 0, fontWeight: '500' }}>
                Stay alert. Stay safe.
              </p>
            </div>

            {/* CARD 1: PASTE MESSAGE / ANALYZER CARD (100% exact match to mockup screenshot) */}
            <div style={{
              background: '#ffffff',
              borderRadius: '22px',
              padding: '20px 22px',
              color: '#0f172a',
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.3)'
            }}>
              <label style={{
                fontSize: '1rem',
                fontWeight: '700',
                color: '#1e293b',
                display: 'block',
                marginBottom: '14px',
                lineHeight: 1.35
              }}>
                Paste a message, link or image to check if it's a scam.
              </label>

              {/* Text Area Input */}
              <div style={{ position: 'relative', marginBottom: '14px' }}>
                <textarea
                  rows={3}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Type or paste here..."
                  style={{
                    width: '100%',
                    background: '#f8fafc',
                    border: '1.5px solid #cbd5e1',
                    borderRadius: '14px',
                    padding: '12px 14px',
                    fontSize: '0.92rem',
                    color: '#0f172a',
                    fontFamily: 'inherit',
                    outline: 'none',
                    resize: 'none',
                    boxSizing: 'border-box',
                    fontWeight: '500'
                  }}
                />

                {/* Optional Image OCR Attachment Trigger */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
                  <label style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.78rem',
                    color: '#6366f1',
                    fontWeight: '700',
                    cursor: 'pointer',
                    background: '#eef2ff',
                    padding: '4px 10px',
                    borderRadius: '8px'
                  }}>
                    <Camera size={14} /> Attach Screenshot / Image
                    <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
                  </label>
                  {uploadedFileName && (
                    <span style={{ fontSize: '0.72rem', color: '#10b981', fontWeight: '600' }}>✓ {uploadedFileName}</span>
                  )}
                </div>
              </div>

              {/* Analyze Button (Vibrant purple gradient matching screenshot) */}
              <button
                onClick={() => handleRunScan()}
                disabled={isAnalyzing}
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #7c3aed 0%, #6366f1 100%)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '16px',
                  padding: '14px',
                  fontSize: '1rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  boxShadow: '0 6px 20px rgba(124, 58, 237, 0.4)',
                  transition: 'all 0.2s ease'
                }}
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCw size={20} className="spin-anim" /> Analyzing AI Heuristics...
                  </>
                ) : (
                  <>
                    <Search size={20} /> Analyze
                  </>
                )}
              </button>

              {/* Preset Quick Sample Scams */}
              <div style={{ marginTop: '14px', display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '4px' }}>
                <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: '700', alignSelf: 'center', whiteSpace: 'nowrap' }}>Presets:</span>
                {PRESET_SAMPLE_SCAMS.slice(0, 3).map(p => (
                  <button
                    key={p.id}
                    onClick={() => { setInputMessage(p.content); handleRunScan(p.content); }}
                    style={{
                      background: '#f1f5f9',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      padding: '5px 10px',
                      fontSize: '0.74rem',
                      color: '#475569',
                      fontWeight: '600',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {p.title}
                  </button>
                ))}
              </div>
            </div>

            {/* CARD 2: RECENT SCAN CARD (100% exact match to mockup screenshot) */}
            <div style={{
              background: '#ffffff',
              borderRadius: '22px',
              padding: '20px 22px',
              color: '#0f172a',
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.3)'
            }}>
              <span style={{
                fontSize: '0.9rem',
                fontWeight: '800',
                color: '#334155',
                display: 'block',
                marginBottom: '12px'
              }}>
                Recent Scan
              </span>

              {/* Risk Alert Red Container */}
              <div 
                onClick={() => setRecentScanExpanded(!recentScanExpanded)}
                style={{
                  background: currentRecent.verdict === 'High Risk' ? '#fff1f2' : currentRecent.verdict === 'Be Careful' ? '#fffbeb' : '#f0fdf4',
                  border: `1.5px solid ${currentRecent.verdict === 'High Risk' ? '#fecdd3' : currentRecent.verdict === 'Be Careful' ? '#fde68a' : '#bbf7d0'}`,
                  borderRadius: '16px',
                  padding: '16px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <ShieldAlert size={26} color={currentRecent.verdict === 'High Risk' ? '#dc2626' : '#d97706'} />
                    <span style={{
                      fontSize: '1.1rem',
                      fontWeight: '800',
                      color: currentRecent.verdict === 'High Risk' ? '#dc2626' : currentRecent.verdict === 'Be Careful' ? '#d97706' : '#16a34a'
                    }}>
                      {currentRecent.verdict}
                    </span>
                  </div>
                  <ChevronRight size={22} color="#64748b" style={{ transform: recentScanExpanded ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }} />
                </div>

                <p style={{
                  fontSize: '0.88rem',
                  color: '#334155',
                  marginTop: '10px',
                  marginBottom: 0,
                  fontWeight: '600',
                  lineHeight: 1.4
                }}>
                  {currentRecent.text}
                </p>

                {/* Expanded Details View */}
                {recentScanExpanded && (
                  <div style={{ marginTop: '14px', paddingTop: '14px', borderTop: '1px solid rgba(0,0,0,0.08)', fontSize: '0.82rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <strong style={{ color: '#0f172a' }}>AI Risk Rating:</strong>
                      <span style={{ fontWeight: '800', color: '#dc2626', fontSize: '1rem' }}>95% High Risk</span>
                    </div>

                    <strong style={{ color: '#0f172a', display: 'block', marginBottom: '4px' }}>Analysis Explanation:</strong>
                    <p style={{ color: '#475569', margin: '0 0 10px 0', lineHeight: 1.4 }}>{currentRecent.explanation}</p>
                    
                    {currentRecent.redFlags && (
                      <div style={{ background: 'rgba(220, 38, 38, 0.06)', padding: '10px', borderRadius: '10px', marginBottom: '10px' }}>
                        <strong style={{ color: '#dc2626', display: 'block', marginBottom: '4px' }}>Detected Red Flags:</strong>
                        <ul style={{ paddingLeft: '18px', margin: 0, color: '#475569' }}>
                          {currentRecent.redFlags.map((flag, idx) => (
                            <li key={idx}>{flag}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onReportScam(currentRecent.text, currentRecent);
                        alert('Reported to ScamSense Community! (+30 XP)');
                      }}
                      style={{
                        width: '100%',
                        background: '#dc2626',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '10px',
                        padding: '10px',
                        fontSize: '0.8rem',
                        fontWeight: '700',
                        cursor: 'pointer'
                      }}
                    >
                      🚩 Report to Community Database (+30 XP)
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* VERDICT LEVELS STANDARD CARD */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '20px',
              padding: '16px 18px'
            }}>
              <span style={{ fontSize: '0.78rem', fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '12px' }}>
                Verdict Levels Standard
              </span>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div style={{ background: 'rgba(244, 63, 94, 0.12)', border: '1px solid rgba(244, 63, 94, 0.3)', borderRadius: '12px', padding: '10px 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ShieldAlert size={18} color="#f43f5e" />
                  <div>
                    <strong style={{ fontSize: '0.8rem', color: '#f43f5e', display: 'block' }}>High Risk</strong>
                    <span style={{ fontSize: '0.68rem', color: '#94a3b8' }}>Multiple scam flags</span>
                  </div>
                </div>

                <div style={{ background: 'rgba(245, 158, 11, 0.12)', border: '1px solid rgba(245, 158, 11, 0.3)', borderRadius: '12px', padding: '10px 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <AlertTriangle size={18} color="#f59e0b" />
                  <div>
                    <strong style={{ fontSize: '0.8rem', color: '#f59e0b', display: 'block' }}>Be Careful</strong>
                    <span style={{ fontSize: '0.68rem', color: '#94a3b8' }}>Suspicious elements</span>
                  </div>
                </div>

                <div style={{ background: 'rgba(14, 165, 233, 0.12)', border: '1px solid rgba(14, 165, 233, 0.3)', borderRadius: '12px', padding: '10px 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <HelpCircle size={18} color="#0ea5e9" />
                  <div>
                    <strong style={{ fontSize: '0.8rem', color: '#0ea5e9', display: 'block' }}>Verify</strong>
                    <span style={{ fontSize: '0.68rem', color: '#94a3b8' }}>Check official site</span>
                  </div>
                </div>

                <div style={{ background: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '12px', padding: '10px 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={18} color="#10b981" />
                  <div>
                    <strong style={{ fontSize: '0.8rem', color: '#10b981', display: 'block' }}>Looks Safe</strong>
                    <span style={{ fontSize: '0.68rem', color: '#94a3b8' }}>No red flags found</span>
                  </div>
                </div>
              </div>
            </div>

            {/* TEEN LITERACY HUB BANNER */}
            <div 
              onClick={() => setActiveTab('learn')}
              style={{
                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.25) 0%, rgba(168, 85, 247, 0.25) 100%)',
                border: '1px solid rgba(139, 92, 246, 0.4)',
                borderRadius: '18px',
                padding: '16px 18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ background: '#7c3aed', padding: '10px', borderRadius: '12px' }}>
                  <Sparkles size={22} color="#ffffff" />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.92rem', fontWeight: '800', margin: 0, color: '#ffffff' }}>Teen Literacy Modules</h4>
                  <span style={{ fontSize: '0.78rem', color: '#cbd5e1' }}>Learn how to spot fake yield & phishing traps</span>
                </div>
              </div>
              <ArrowRight size={20} color="#a5b4fc" />
            </div>

          </div>
        )}

        {/* TAB 2: LEARN */}
        {activeTab === 'learn' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div style={{ marginBottom: '2px' }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: '800', color: '#ffffff', margin: 0 }}>
                📚 Learning Hub & Defense Steps
              </h2>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                7-Step Scam Defense process & Gen-Z financial literacy.
              </p>
            </div>

            {/* 7-Step Process Flow */}
            <ProcessFlow onSelectStep={() => setActiveTab('scan')} />

            {/* Teen Literacy Modules Component */}
            <LearningHub />
          </div>
        )}

        {/* TAB 3: SCAN (Multi-input Detector Engine) */}
        {activeTab === 'scan' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div style={{ marginBottom: '2px' }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: '800', color: '#ffffff', margin: 0 }}>
                🎯 Comprehensive AI Scanner
              </h2>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                Scan messages, links, screenshots, or call transcripts.
              </p>
            </div>

            {/* Dedicated Detector Inputs */}
            <div style={{
              background: 'rgba(18, 24, 43, 0.95)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '22px',
              padding: '20px'
            }}>
              {/* Type selector tabs */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
                {[
                  { id: 'text', label: '💬 Text / SMS' },
                  { id: 'url', label: '🔗 Web Link' },
                  { id: 'image', label: '📷 Screenshot OCR' },
                  { id: 'social', label: '📱 Social DM' }
                ].map(t => (
                  <button
                    key={t.id}
                    onClick={() => setScanType(t.id)}
                    style={{
                      background: scanType === t.id ? 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)' : 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid',
                      borderColor: scanType === t.id ? 'transparent' : 'rgba(255, 255, 255, 0.12)',
                      color: '#ffffff',
                      borderRadius: '10px',
                      padding: '8px 14px',
                      fontSize: '0.82rem',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {scanType === 'image' && (
                <div style={{ marginBottom: '14px' }}>
                  <label style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '24px',
                    border: '2px dashed rgba(99, 102, 241, 0.4)',
                    borderRadius: '14px',
                    background: 'rgba(99, 102, 241, 0.05)',
                    cursor: 'pointer'
                  }}>
                    <ImageIcon size={32} color="#a5b4fc" style={{ marginBottom: '8px' }} />
                    <span style={{ fontSize: '0.88rem', fontWeight: '700', color: '#ffffff' }}>Upload Screenshot Image</span>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Extract text & detect scam patterns automatically</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
                  </label>
                </div>
              )}

              <textarea
                rows={4}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Paste message, email, or URL to inspect..."
                style={{
                  width: '100%',
                  background: 'rgba(12, 17, 31, 0.9)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  borderRadius: '14px',
                  padding: '14px',
                  color: '#ffffff',
                  fontSize: '0.88rem',
                  outline: 'none',
                  boxSizing: 'border-box',
                  marginBottom: '14px',
                  fontFamily: 'inherit'
                }}
              />

              <button
                onClick={() => handleRunScan()}
                disabled={isAnalyzing}
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '14px',
                  padding: '14px',
                  fontSize: '0.95rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 18px rgba(99, 102, 241, 0.4)'
                }}
              >
                {isAnalyzing ? <RefreshCw size={18} className="spin-anim" /> : <Search size={18} />}
                Run Full Heuristic Inspection
              </button>
            </div>

            {/* Analysis Output */}
            {analysisResult && (
              <div style={{
                background: analysisResult.verdict === 'High Risk' ? 'rgba(244, 63, 94, 0.12)' : 'rgba(16, 185, 129, 0.12)',
                border: `1px solid ${analysisResult.verdict === 'High Risk' ? 'rgba(244, 63, 94, 0.35)' : 'rgba(16, 185, 129, 0.35)'}`,
                borderRadius: '20px',
                padding: '20px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ShieldAlert size={26} color={analysisResult.verdict === 'High Risk' ? '#f43f5e' : '#34d399'} />
                    <h3 style={{ fontSize: '1.2rem', fontWeight: '800', margin: 0, color: analysisResult.verdict === 'High Risk' ? '#f43f5e' : '#34d399' }}>
                      {analysisResult.verdict}
                    </h3>
                  </div>
                  <span style={{ fontSize: '1.2rem', fontWeight: '800', color: analysisResult.verdict === 'High Risk' ? '#f43f5e' : '#34d399' }}>
                    {analysisResult.riskScore}% Risk
                  </span>
                </div>

                <p style={{ fontSize: '0.88rem', color: '#cbd5e1', marginBottom: '14px', lineHeight: 1.4 }}>
                  {analysisResult.explanation}
                </p>

                {analysisResult.indicators && (
                  <div style={{ background: 'rgba(0,0,0,0.25)', padding: '12px', borderRadius: '12px', marginBottom: '14px' }}>
                    <strong style={{ fontSize: '0.82rem', color: '#f43f5e', display: 'block', marginBottom: '6px' }}>
                      🚩 Indicators Found:
                    </strong>
                    <ul style={{ fontSize: '0.8rem', color: '#94a3b8', paddingLeft: '18px', margin: 0 }}>
                      {analysisResult.indicators.map((rf, i) => (
                        <li key={i}>{rf}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <button
                  onClick={() => { onReportScam(inputMessage, analysisResult); alert('Reported to ScamSense Community database! (+30 XP)'); }}
                  style={{
                    width: '100%',
                    background: 'rgba(244, 63, 94, 0.2)',
                    border: '1px solid rgba(244, 63, 94, 0.4)',
                    color: '#f43f5e',
                    borderRadius: '12px',
                    padding: '10px',
                    fontSize: '0.85rem',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  🚩 Report Scam (+30 XP)
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: PROGRESS & INTERACTIVE GAME */}
        {activeTab === 'progress' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {/* User XP & Level Card */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.3) 0%, rgba(124, 58, 237, 0.3) 100%)',
              border: '1px solid rgba(139, 92, 246, 0.4)',
              borderRadius: '22px',
              padding: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div>
                <span style={{ fontSize: '0.78rem', color: '#a5b4fc', textTransform: 'uppercase', fontWeight: '800', letterSpacing: '0.5px' }}>
                  Teen Safety Rating
                </span>
                <h3 style={{ fontSize: '1.8rem', fontWeight: '800', margin: '4px 0 0 0', color: '#ffffff' }}>
                  {userXP} <span style={{ fontSize: '1rem', color: '#34d399' }}>XP</span>
                </h3>
                <span style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>Safety Score: <strong>880 / 1000</strong></span>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.1)', padding: '14px', borderRadius: '50%', color: '#fbbf24' }}>
                <Award size={36} />
              </div>
            </div>

            {/* Interactive Spot the Scam Game Simulator */}
            <RealWorldSimulator onAddXP={onAddXP} />

            {/* Investment Literacy Component */}
            <InvestmentLiteracy />
          </div>
        )}

        {/* TAB 5: PROFILE & COMMUNITY */}
        {activeTab === 'profile' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {/* User Info Header */}
            <div style={{
              background: 'rgba(18, 24, 43, 0.95)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '22px',
              padding: '22px',
              textAlign: 'center'
            }}>
              <div style={{
                width: '68px',
                height: '68px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
                margin: '0 auto 14px auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.6rem',
                fontWeight: '800',
                color: '#ffffff',
                boxShadow: '0 4px 20px rgba(99, 102, 241, 0.5)'
              }}>
                Z
              </div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: '800', margin: 0, color: '#ffffff' }}>Alex Teen User</h3>
              <span style={{ fontSize: '0.85rem', color: '#a5b4fc', fontWeight: '600', display: 'block', marginTop: '2px' }}>
                Shield Master Badge 🛡️ • {userXP} XP
              </span>

              {/* View mode toggle */}
              <div style={{ marginTop: '18px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <span style={{ fontSize: '0.8rem', color: '#94a3b8', display: 'block', marginBottom: '10px' }}>App Frame View Mode:</span>
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                  <button
                    onClick={() => setDeviceFrameMode('frame')}
                    style={{
                      background: deviceFrameMode === 'frame' ? 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)' : 'rgba(255,255,255,0.08)',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '10px 16px',
                      color: '#ffffff',
                      fontSize: '0.82rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <Smartphone size={16} /> 3D Phone Shell
                  </button>
                  <button
                    onClick={() => setDeviceFrameMode('fullscreen')}
                    style={{
                      background: deviceFrameMode === 'fullscreen' ? 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)' : 'rgba(255,255,255,0.08)',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '10px 16px',
                      color: '#ffffff',
                      fontSize: '0.82rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <Monitor size={16} /> Full View
                  </button>
                </div>
              </div>
            </div>

            {/* Community & Leaderboard */}
            <CommunityLeaderboard reportedScams={reportedScams} onReportScam={onReportScam} />
          </div>
        )}

      </main>

      {/* FIXED BOTTOM NAVIGATION BAR (Exact match to reference mockup screenshot) */}
      <nav style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '70px',
        background: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        boxShadow: '0 -4px 25px rgba(0, 0, 0, 0.35)',
        zIndex: 1000,
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        borderTopLeftRadius: '20px',
        borderTopRightRadius: '20px'
      }}>
        {[
          { id: 'home', label: 'Home', icon: Home },
          { id: 'learn', label: 'Learn', icon: BookOpen },
          { id: 'scan', label: 'Scan', customIcon: TargetScanIcon },
          { id: 'progress', label: 'Progress', icon: BarChart2 },
          { id: 'profile', label: 'Profile', icon: User }
        ].map(tab => {
          const IconComp = tab.icon;
          const CustomIconComp = tab.customIcon;
          const isActive = activeTab === tab.id;
          const iconColor = isActive ? '#7c3aed' : '#64748b';

          return (
            <div
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flex: 1,
                height: '100%',
                color: isActive ? '#7c3aed' : '#64748b',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{
                background: isActive ? 'rgba(124, 58, 237, 0.12)' : 'transparent',
                borderRadius: '16px',
                padding: '4px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '2px'
              }}>
                {CustomIconComp ? (
                  <CustomIconComp size={22} color={iconColor} />
                ) : (
                  <IconComp size={22} color={iconColor} />
                )}
              </div>
              <span style={{
                fontSize: '0.72rem',
                fontWeight: isActive ? '800' : '600',
                letterSpacing: '-0.2px'
              }}>
                {tab.label}
              </span>
            </div>
          );
        })}
      </nav>

    </div>
  );

  return renderAppContent();
}
