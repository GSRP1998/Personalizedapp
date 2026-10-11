import React, { useState } from 'react';
import { INPUT_METHODS, PRESET_SAMPLE_SCAMS, analyzeContent } from '../data/mockData';
import { 
  ShieldAlert, ShieldCheck, AlertTriangle, HelpCircle, 
  MessageSquare, Mail, Link as LinkIcon, Image as ImageIcon, 
  MessageCircle, Globe, Share2, Sparkles, Send, RefreshCw, 
  Shield, CheckCircle2, Lock, FileText, Upload, AtSign
} from 'lucide-react';

const iconMap = {
  MessageSquare, Mail, Link: LinkIcon, Image: ImageIcon, MessageCircle, Instagram: AtSign, Twitter: Globe
};

export default function ScamDetector({ onReportScam }) {
  const [selectedType, setSelectedType] = useState('text');
  const [inputText, setInputText] = useState('');
  const [selectedPresetId, setSelectedPresetId] = useState('');
  const [uploadedImageName, setUploadedImageName] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [reportSuccess, setReportSuccess] = useState(false);

  // Handle Preset selection
  const handleSelectPreset = (preset) => {
    setSelectedPresetId(preset.id);
    setSelectedType(preset.type);
    setInputText(preset.content);
    setUploadedImageName(null);
    setAnalysisResult(null);
    setReportSuccess(false);
  };

  // Simulated Image File Upload
  const handleImageUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      setUploadedImageName(file.name);
      // Auto fill simulated OCR extracted text from screenshot
      setInputText(`[OCR Extracted Text from ${file.name}]\nCONGRATULATIONS! You won $50,000 cash in the Teen Mega Draw! Pay $99 processing fee immediately at http://claim-cash-win.tk/verify`);
      setAnalysisResult(null);
    }
  };

  // Run AI Analysis
  const handleRunAnalysis = () => {
    if (!inputText || inputText.trim() === '') return;

    setIsAnalyzing(true);
    setAnalysisResult(null);
    setReportSuccess(false);

    setTimeout(() => {
      const result = analyzeContent(selectedType, inputText);
      setAnalysisResult(result);
      setIsAnalyzing(false);
    }, 700);
  };

  // Clear Form
  const handleClear = () => {
    setInputText('');
    setSelectedPresetId('');
    setUploadedImageName(null);
    setAnalysisResult(null);
    setReportSuccess(false);
  };

  // Render Verdict Card Theme Colors & Icons
  const renderVerdictHeader = (result) => {
    if (result.verdict === 'High Risk') {
      return {
        bg: 'var(--verdict-high-risk-bg)',
        border: 'var(--verdict-high-risk-border)',
        color: 'var(--verdict-high-risk)',
        icon: ShieldAlert,
        badgeText: 'High Risk'
      };
    } else if (result.verdict === 'Be Careful') {
      return {
        bg: 'var(--verdict-careful-bg)',
        border: 'var(--verdict-careful-border)',
        color: 'var(--verdict-careful)',
        icon: AlertTriangle,
        badgeText: 'Be Careful'
      };
    } else if (result.verdict === 'Verify') {
      return {
        bg: 'var(--verdict-verify-bg)',
        border: 'var(--verdict-verify-border)',
        color: 'var(--verdict-verify)',
        icon: HelpCircle,
        badgeText: 'Verify'
      };
    } else {
      return {
        bg: 'var(--verdict-safe-bg)',
        border: 'var(--verdict-safe-border)',
        color: 'var(--verdict-safe)',
        icon: ShieldCheck,
        badgeText: 'Looks Safe'
      };
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: analysisResult ? '1fr 1fr' : '1fr', gap: '24px' }}>
      
      {/* Input & Scanner Column */}
      <div className="glass-card" style={{ padding: '28px' }}>
        
        {/* Header */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ background: 'var(--gradient-brand)', padding: '10px', borderRadius: '12px', color: 'white' }}>
              <Shield size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.4rem', fontWeight: '800' }}>AI Scam Detector</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                Detect scams in messages, emails, URLs, screenshots & social posts.
              </p>
            </div>
          </div>
        </div>

        {/* Input Methods Selector Bar */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.5px', display: 'block', marginBottom: '10px' }}>
            Select Input Method:
          </label>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {INPUT_METHODS.map(method => {
              const IconComponent = iconMap[method.icon] || MessageSquare;
              const isSelected = selectedType === method.id;

              return (
                <button
                  key={method.id}
                  onClick={() => setSelectedType(method.id)}
                  style={{
                    background: isSelected ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid',
                    borderColor: isSelected ? method.color : 'rgba(255, 255, 255, 0.08)',
                    color: isSelected ? '#ffffff' : 'var(--text-muted)',
                    padding: '8px 14px',
                    borderRadius: '10px',
                    fontSize: '0.82rem',
                    fontWeight: isSelected ? '700' : '500',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'all 0.2s'
                  }}
                >
                  <IconComponent size={15} color={method.color} />
                  <span>{method.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Preset Sample Quick Buttons */}
        <div style={{ marginBottom: '20px', background: 'rgba(255,255,255,0.02)', padding: '14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: '700', color: '#a5b4fc', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={14} /> Try Instant Preset Samples:
            </span>
            {inputText && (
              <button onClick={handleClear} style={{ background: 'none', border: 'none', color: 'var(--text-dim)', fontSize: '0.75rem', cursor: 'pointer' }}>
                Clear Input
              </button>
            )}
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {PRESET_SAMPLE_SCAMS.map(preset => (
              <button
                key={preset.id}
                onClick={() => handleSelectPreset(preset)}
                style={{
                  background: selectedPresetId === preset.id ? 'rgba(99, 102, 241, 0.3)' : 'rgba(255,255,255,0.05)',
                  border: '1px solid',
                  borderColor: selectedPresetId === preset.id ? 'var(--primary-indigo)' : 'rgba(255,255,255,0.1)',
                  color: selectedPresetId === preset.id ? '#ffffff' : 'var(--text-muted)',
                  fontSize: '0.78rem',
                  padding: '5px 12px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Image File Scanner Mode vs Textarea */}
        {selectedType === 'image' ? (
          <div style={{ marginBottom: '20px' }}>
            <div 
              style={{
                border: '2px dashed var(--primary-indigo)',
                borderRadius: '16px',
                padding: '30px',
                textAlign: 'center',
                background: 'rgba(99, 102, 241, 0.05)',
                cursor: 'pointer'
              }}
            >
              <Upload size={36} color="var(--primary-indigo)" style={{ margin: '0 auto 10px auto' }} />
              <h4 style={{ fontSize: '0.98rem', fontWeight: '700' }}>Drop screenshot or image here</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                Supports PNG, JPG, WebP. ScamSense AI OCR will extract text automatically.
              </p>
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleImageUpload}
                style={{ marginTop: '12px', fontSize: '0.8rem', color: 'var(--text-muted)' }} 
              />
            </div>
            {uploadedImageName && (
              <div style={{ marginTop: '10px', fontSize: '0.82rem', color: '#34d399', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <CheckCircle2 size={16} /> Screenshot loaded: <strong>{uploadedImageName}</strong>
              </div>
            )}
          </div>
        ) : (
          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.5px', display: 'block', marginBottom: '8px' }}>
              Paste Message, Link, or Email text to analyze:
            </label>
            <textarea
              className="custom-input"
              rows={5}
              placeholder="e.g. Paste suspicious SMS, Instagram DM, email body, or website link here..."
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                setSelectedPresetId('');
              }}
              style={{ resize: 'vertical', fontFamily: 'inherit' }}
            />
          </div>
        )}

        {/* Analyze Action Button */}
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            className="btn-primary"
            onClick={handleRunAnalysis}
            disabled={isAnalyzing || !inputText || inputText.trim() === ''}
            style={{ flex: 1, opacity: (!inputText || inputText.trim() === '') ? 0.6 : 1 }}
          >
            {isAnalyzing ? (
              <>
                <RefreshCw size={18} className="animate-spin" /> Scanning with AI Engine...
              </>
            ) : (
              <>
                <Sparkles size={18} /> Analyze with ScamSense AI
              </>
            )}
          </button>
        </div>

      </div>

      {/* Verdict & Analysis Results Column */}
      {analysisResult && (() => {
        const headerInfo = renderVerdictHeader(analysisResult);
        const VerdictIcon = headerInfo.icon;

        return (
          <div className="glass-card animate-fade-in" style={{ padding: '28px', border: `1.5px solid ${headerInfo.border}`, background: 'rgba(15, 23, 42, 0.95)' }}>
            
            {/* Verdict Header Badge */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
              <div 
                style={{ 
                  background: headerInfo.bg, 
                  border: `1px solid ${headerInfo.border}`, 
                  color: headerInfo.color,
                  padding: '10px 20px',
                  borderRadius: '14px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontWeight: '800',
                  fontSize: '1.2rem'
                }}
              >
                <VerdictIcon size={24} />
                <span>Verdict: {headerInfo.badgeText}</span>
              </div>

              {/* Risk Meter */}
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '700' }}>
                  Calculated Risk Score
                </span>
                <div style={{ fontSize: '1.5rem', fontWeight: '800', color: headerInfo.color }}>
                  {analysisResult.riskScore}%
                </div>
              </div>
            </div>

            {/* Risk Progress Bar */}
            <div style={{ height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '999px', overflow: 'hidden', marginBottom: '24px' }}>
              <div 
                style={{ 
                  height: '100%', 
                  width: `${analysisResult.riskScore}%`, 
                  background: headerInfo.color,
                  borderRadius: '999px',
                  transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
                }} 
              />
            </div>

            {/* Clear Explanation */}
            <div style={{ marginBottom: '22px' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '6px' }}>AI Explanation for Teens</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-main)', lineHeight: '1.6', background: 'rgba(255,255,255,0.03)', padding: '14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
                {analysisResult.explanation}
              </p>
            </div>

            {/* Indicators / Red Flags */}
            <div style={{ marginBottom: '22px' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '10px' }}>Detected Scam Indicators</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {analysisResult.indicators.map((ind, idx) => (
                  <div 
                    key={idx}
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      padding: '10px 14px',
                      borderRadius: '10px',
                      fontSize: '0.88rem',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      color: headerInfo.color
                    }}
                  >
                    <span style={{ fontSize: '1rem', lineHeight: 1 }}>📌</span>
                    <span style={{ color: 'var(--text-main)', fontWeight: '500' }}>{ind}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actionable Steps */}
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '10px' }}>Recommended Safety Action</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {analysisResult.actionSteps.map((step, idx) => (
                  <div key={idx} style={{ fontSize: '0.86rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} color={headerInfo.color} />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Share / Community Report Button */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '18px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button
                className="btn-secondary"
                onClick={() => {
                  if (onReportScam) onReportScam(inputText, analysisResult);
                  setReportSuccess(true);
                }}
                disabled={reportSuccess}
                style={{ flex: 1 }}
              >
                {reportSuccess ? (
                  <>
                    <CheckCircle2 size={16} color="#34d399" /> Reported to Community!
                  </>
                ) : (
                  <>
                    <Share2 size={16} /> Report & Warn Community
                  </>
                )}
              </button>
            </div>

          </div>
        );
      })()}

    </div>
  );
}
