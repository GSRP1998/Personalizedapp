import React, { useState } from 'react';
import DirectMobileApp from './components/DirectMobileApp';

export default function App() {
  const [userXP, setUserXP] = useState(450);
  const [reportedScams, setReportedScams] = useState([]);

  const handleAddXP = (amount) => {
    setUserXP(prev => prev + amount);
  };

  const handleReportScam = (scamText, analysis) => {
    setReportedScams(prev => [
      { text: scamText, analysis, timestamp: new Date().toLocaleTimeString() },
      ...prev
    ]);
    handleAddXP(30);
  };

  // Render 100% Exclusive Direct Mobile Application UI
  return (
    <DirectMobileApp
      userXP={userXP}
      onAddXP={handleAddXP}
      reportedScams={reportedScams}
      onReportScam={handleReportScam}
    />
  );
}
