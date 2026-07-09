import React, { useState, useEffect } from 'react';

interface ExerciseIllustrationProps {
  exerciseId: string;
  isCorrect?: boolean; // If false, shows incorrect form indicators
  animate?: boolean;  // If true, automatically toggles frames
}

export const ExerciseIllustration: React.FC<ExerciseIllustrationProps> = ({ 
  exerciseId, 
  isCorrect = true,
  animate = true
}) => {
  const [frame, setFrame] = useState<'start' | 'end'>('start');

  // Animation interval to switch frames
  useEffect(() => {
    if (!animate) return;
    const timer = setInterval(() => {
      setFrame((prev) => (prev === 'start' ? 'end' : 'start'));
    }, 1500);
    return () => clearInterval(timer);
  }, [animate]);

  // Helper to draw motion path arrows
  const renderArrow = (d: string) => (
    <path 
      d={d} 
      fill="none" 
      stroke="#a855f7" 
      strokeWidth="2.5" 
      strokeDasharray="4,4" 
      markerEnd="url(#arrowhead)" 
    />
  );

  // Render SVG based on exercise ID
  const renderSvgContent = () => {
    const isStart = frame === 'start';

    switch (exerciseId) {
      case 'leg_extension':
        return (
          <>
            {/* Background Grid */}
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1"/>
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Machine Outline */}
            <path d="M 60 170 L 120 170 L 120 120 L 70 80 L 70 170" fill="none" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="4" />
            <line x1="120" y1="120" x2="160" y2="120" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="4" />
            
            {/* Pivot Point */}
            <circle cx="120" cy="120" r="6" fill="#14b8a6" />

            {/* Torso & Head (Seat is around x:70, y:120) */}
            <line x1="80" y1="120" x2="75" y2="70" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
            <circle cx="73" cy="55" r="10" fill="#fafafa" />

            {/* Thigh (Always seated) */}
            <line x1="80" y1="120" x2="120" y2="120" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />

            {/* Shin - moves from start (down) to end (extended) */}
            {isStart ? (
              <line x1="120" y1="120" x2="120" y2="160" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" style={{ transition: 'all 0.5s' }} />
            ) : (
              <line x1="120" y1="120" x2="160" y2="120" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" style={{ transition: 'all 0.5s' }} />
            )}

            {/* Footpad (attached to shin) */}
            {isStart ? (
              <circle cx="120" cy="155" r="8" fill="#a855f7" style={{ transition: 'all 0.5s' }} />
            ) : (
              <circle cx="155" cy="120" r="8" fill="#a855f7" style={{ transition: 'all 0.5s' }} />
            )}

            {/* Muscle highlight (Quads) */}
            <path 
              d="M 85 116 L 115 116 L 105 124 Z" 
              fill={isStart ? 'url(#primaryGlow)' : 'url(#activeGlow)'} 
              opacity="0.8" 
              style={{ transition: 'fill 0.5s' }}
            />

            {/* Hands holding handle */}
            <line x1="90" y1="120" x2="90" y2="135" stroke="#fafafa" strokeWidth="4" strokeLinecap="round" />
            <circle cx="90" cy="135" r="3" fill="#14b8a6" />

            {/* Motion Arrow */}
            {isStart && renderArrow("M 125 150 Q 150 150 150 128")}
            
            {/* Incorrect Alignment Check */}
            {!isCorrect && (
              <>
                <line x1="75" y1="70" x2="90" y2="85" stroke="#ef4444" strokeWidth="3" strokeDasharray="3,3" />
                <text x="140" y="45" fill="#ef4444" fontSize="10" fontWeight="bold">Back off pad!</text>
              </>
            )}
          </>
        );

      case 'romanian_deadlift':
        return (
          <>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Floor */}
            <line x1="20" y1="180" x2="200" y2="180" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="3" />

            {isStart ? (
              // Standing Tall
              <>
                {/* Legs */}
                <line x1="110" y1="180" x2="110" y2="120" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
                {/* Hips & Torso */}
                <line x1="110" y1="120" x2="110" y2="60" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
                {/* Head */}
                <circle cx="110" cy="45" r="10" fill="#fafafa" />
                {/* Arms holding bar */}
                <line x1="110" y1="75" x2="120" y2="110" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                {/* Barbell */}
                <circle cx="120" cy="110" r="8" fill="#14b8a6" />
                <line x1="90" y1="110" x2="150" y2="110" stroke="#14b8a6" strokeWidth="5" />
                {/* Highlight glutes/hams */}
                <circle cx="106" cy="125" r="8" fill="url(#primaryGlow)" />
              </>
            ) : (
              // Hip Hinge (End)
              <>
                {/* Legs (Soft bend in knee) */}
                <line x1="110" y1="180" x2="108" y2="135" stroke="#fafafa" strokeWidth="8" />
                <line x1="108" y1="135" x2="100" y2="115" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
                {/* Hips & Torso Hinging forward */}
                <line x1="100" y1="115" x2="150" y2="100" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
                {/* Head (Neutral neck, looking down/forward) */}
                <circle cx="160" cy="95" r="10" fill="#fafafa" />
                {/* Arms vertical */}
                <line x1="140" y1="103" x2="140" y2="140" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                {/* Barbell close to shins */}
                <circle cx="140" cy="140" r="8" fill="#a855f7" />
                <line x1="110" y1="140" x2="170" y2="140" stroke="#a855f7" strokeWidth="5" />
                {/* Hamstring highlight */}
                <path d="M 108 135 L 100 115 L 94 135 Z" fill="url(#activeGlow)" opacity="0.8" />
              </>
            )}

            {/* Motion Arrow */}
            {isStart && renderArrow("M 125 110 Q 145 125 140 138")}
            {!isCorrect && !isStart && (
              <>
                <path d="M 100 115 Q 125 90 150 100" fill="none" stroke="#ef4444" strokeWidth="3" strokeDasharray="3,3" />
                <text x="120" y="55" fill="#ef4444" fontSize="10" fontWeight="bold">Do not round back!</text>
              </>
            )}
          </>
        );

      case 'bench_press':
        return (
          <>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Flat Bench */}
            <rect x="50" y="130" width="120" height="15" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" strokeWidth="2" rx="4" />
            <line x1="60" y1="145" x2="60" y2="180" stroke="rgba(255,255,255,0.3)" strokeWidth="4" />
            <line x1="160" y1="145" x2="160" y2="180" stroke="rgba(255,255,255,0.3)" strokeWidth="4" />

            {/* Body lying down */}
            {/* Legs flat on floor */}
            <path d="M 150 130 L 165 155 L 165 180" fill="none" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
            {/* Head at left, torso on bench */}
            <circle cx="70" cy="115" r="9" fill="#fafafa" />
            <line x1="79" y1="124" x2="150" y2="124" stroke="#fafafa" strokeWidth="10" strokeLinecap="round" />

            {/* Arms & Barbell */}
            {isStart ? (
              // Arms extended up
              <>
                <line x1="105" y1="120" x2="105" y2="80" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                <circle cx="105" cy="75" r="7" fill="#14b8a6" />
                <line x1="75" y1="75" x2="135" y2="75" stroke="#14b8a6" strokeWidth="5" />
              </>
            ) : (
              // Barbell at chest
              <>
                <line x1="105" y1="120" x2="95" y2="108" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                <line x1="95" y1="108" x2="105" y2="114" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                <circle cx="105" cy="112" r="7" fill="#a855f7" />
                <line x1="75" y1="112" x2="135" y2="112" stroke="#a855f7" strokeWidth="5" />
                {/* Chest highlight */}
                <ellipse cx="105" cy="124" rx="12" ry="5" fill="url(#activeGlow)" />
              </>
            )}

            {isStart && renderArrow("M 105 82 L 105 106")}
          </>
        );

      case 'lat_pulldown':
        return (
          <>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Seat */}
            <line x1="70" y1="140" x2="110" y2="140" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="6" />
            <line x1="90" y1="140" x2="90" y2="180" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="4" />

            {/* Torso */}
            <line x1="90" y1="140" x2="95" y2="90" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
            <circle cx="97" cy="76" r="9" fill="#fafafa" />

            {/* Arms and Pulley */}
            {isStart ? (
              <>
                {/* Arms straight up wide */}
                <line x1="95" y1="96" x2="80" y2="50" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                <line x1="95" y1="96" x2="115" y2="50" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                {/* Barbell Bar */}
                <line x1="60" y1="50" x2="135" y2="50" stroke="#14b8a6" strokeWidth="5" strokeLinecap="round" />
                {/* Cable line */}
                <line x1="97" y1="20" x2="97" y2="50" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="2" />
              </>
            ) : (
              <>
                {/* Elbows tucked down */}
                <line x1="95" y1="96" x2="83" y2="108" stroke="#fafafa" strokeWidth="6" />
                <line x1="83" y1="108" x2="72" y2="85" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                
                <line x1="95" y1="96" x2="107" y2="108" stroke="#fafafa" strokeWidth="6" />
                <line x1="107" y1="108" x2="118" y2="85" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                {/* Bar at chest */}
                <line x1="60" y1="85" x2="135" y2="85" stroke="#a855f7" strokeWidth="5" strokeLinecap="round" />
                <line x1="97" y1="20" x2="97" y2="85" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="2" />
                {/* Lats highlight */}
                <path d="M 90 102 L 95 90 L 102 102 Z" fill="url(#activeGlow)" opacity="0.8" />
              </>
            )}

            {isStart && renderArrow("M 97 53 L 97 80")}
          </>
        );

      case 'seated_cable_row':
        return (
          <>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Machine seat & frame */}
            <line x1="50" y1="150" x2="150" y2="150" stroke="rgba(255,255,255,0.2)" strokeWidth="6" />
            <rect x="155" y="100" width="10" height="60" fill="rgba(255,255,255,0.15)" />
            <circle cx="160" cy="110" r="5" fill="#14b8a6" />

            {/* Torso (Seated) */}
            <line x1="85" y1="150" x2="85" y2="90" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
            <circle cx="85" cy="76" r="9" fill="#fafafa" />
            {/* Legs on footrests */}
            <line x1="85" y1="150" x2="135" y2="135" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
            <line x1="135" y1="135" x2="145" y2="120" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />

            {/* Arms & Cable */}
            {isStart ? (
              <>
                {/* Arms straight forward */}
                <line x1="85" y1="102" x2="135" y2="105" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                {/* Cable line */}
                <line x1="135" y1="105" x2="160" y2="110" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="2" />
              </>
            ) : (
              <>
                {/* Elbows pulled back */}
                <line x1="85" y1="102" x2="68" y2="112" stroke="#fafafa" strokeWidth="6" />
                <line x1="68" y1="112" x2="95" y2="112" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                {/* Cable line to hands */}
                <line x1="95" y1="112" x2="160" y2="110" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="2" />
                {/* Rhomboid highlight */}
                <circle cx="85" cy="100" r="6" fill="url(#activeGlow)" />
              </>
            )}

            {isStart && renderArrow("M 130 105 L 105 110")}
          </>
        );

      case 'shoulder_press':
        return (
          <>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Seat with backrest */}
            <line x1="80" y1="170" x2="120" y2="170" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="6" />
            <line x1="90" y1="170" x2="90" y2="95" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="4" />

            {/* Torso */}
            <line x1="95" y1="170" x2="95" y2="100" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
            <circle cx="95" cy="85" r="9" fill="#fafafa" />

            {/* Pressing dumbbells */}
            {isStart ? (
              <>
                {/* Elbows bent down/shoulders */}
                <line x1="95" y1="110" x2="80" y2="120" stroke="#fafafa" strokeWidth="6" />
                <line x1="80" y1="120" x2="80" y2="110" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                
                <line x1="95" y1="110" x2="110" y2="120" stroke="#fafafa" strokeWidth="6" />
                <line x1="110" y1="120" x2="110" y2="110" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />

                {/* Dumbbells at chin/ears */}
                <circle cx="80" cy="105" r="5" fill="#14b8a6" />
                <line x1="72" y1="105" x2="88" y2="105" stroke="#14b8a6" strokeWidth="4" />
                <circle cx="110" cy="105" r="5" fill="#14b8a6" />
                <line x1="102" y1="105" x2="118" y2="105" stroke="#14b8a6" strokeWidth="4" />
              </>
            ) : (
              <>
                {/* Arms straight overhead */}
                <line x1="95" y1="100" x2="85" y2="60" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                <line x1="95" y1="100" x2="105" y2="60" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />

                {/* Dumbbells overhead */}
                <circle cx="85" cy="55" r="5" fill="#a855f7" />
                <line x1="77" y1="55" x2="93" y2="55" stroke="#a855f7" strokeWidth="4" />
                <circle cx="105" cy="55" r="5" fill="#a855f7" />
                <line x1="97" y1="55" x2="113" y2="55" stroke="#a855f7" strokeWidth="4" />

                {/* Delts highlight */}
                <circle cx="95" cy="102" r="7" fill="url(#activeGlow)" />
              </>
            )}

            {isStart && renderArrow("M 80 100 L 85 68")}
          </>
        );

      case 'biceps_curl':
        return (
          <>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Standing body */}
            <line x1="90" y1="180" x2="90" y2="125" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
            <line x1="90" y1="125" x2="90" y2="70" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
            <circle cx="90" cy="55" r="9" fill="#fafafa" />

            {isStart ? (
              <>
                {/* Arm extended straight down at side */}
                <line x1="90" y1="85" x2="90" y2="130" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                {/* Dumbbell in hand */}
                <circle cx="90" cy="133" r="5" fill="#14b8a6" />
                <line x1="82" y1="133" x2="98" y2="133" stroke="#14b8a6" strokeWidth="4" />
                {/* Bicep uncontracted */}
                <circle cx="88" cy="98" r="4" fill="url(#primaryGlow)" />
              </>
            ) : (
              <>
                {/* Arm bent curling up */}
                <line x1="90" y1="85" x2="90" y2="108" stroke="#fafafa" strokeWidth="6" />
                <line x1="90" y1="108" x2="78" y2="92" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                {/* Dumbbell at shoulder */}
                <circle cx="78" cy="88" r="5" fill="#a855f7" />
                <line x1="70" y1="88" x2="86" y2="88" stroke="#a855f7" strokeWidth="4" />
                {/* Bicep contracted (bulging) */}
                <ellipse cx="85" cy="96" rx="6" ry="4" fill="url(#activeGlow)" />
              </>
            )}

            {isStart && renderArrow("M 96 130 Q 75 110 78 98")}
          </>
        );

      case 'triceps_pushdown':
        return (
          <>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Pulley Machine anchor */}
            <circle cx="130" cy="40" r="5" fill="rgba(255, 255, 255, 0.3)" />
            
            {/* Standing body, slightly hinged */}
            <line x1="80" y1="180" x2="85" y2="125" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
            <line x1="85" y1="125" x2="95" y2="80" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
            <circle cx="98" cy="65" r="9" fill="#fafafa" />

            {/* Upper arm is pinned (stays static) */}
            <line x1="92" y1="88" x2="92" y2="115" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />

            {isStart ? (
              <>
                {/* Forearm bent up at 90 deg */}
                <line x1="92" y1="115" x2="115" y2="115" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                {/* Cable */}
                <line x1="130" y1="40" x2="115" y2="115" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="2" />
                <circle cx="115" cy="115" r="4" fill="#14b8a6" />
              </>
            ) : (
              <>
                {/* Forearm fully extended straight down */}
                <line x1="92" y1="115" x2="92" y2="150" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                {/* Cable straight to hands */}
                <line x1="130" y1="40" x2="92" y2="150" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="2" />
                <circle cx="92" cy="150" r="4" fill="#a855f7" />
                {/* Triceps contracted */}
                <ellipse cx="88" cy="102" rx="4" ry="7" fill="url(#activeGlow)" />
              </>
            )}

            {isStart && renderArrow("M 115 120 Q 102 145 95 145")}
          </>
        );

      // HIIT EXERCISES
      case 'jumping_jacks':
        return (
          <>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {isStart ? (
              // Standing close
              <>
                <line x1="90" y1="170" x2="97" y2="120" stroke="#fafafa" strokeWidth="7" />
                <line x1="104" y1="170" x2="97" y2="120" stroke="#fafafa" strokeWidth="7" />
                <line x1="97" y1="120" x2="97" y2="70" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
                <circle cx="97" cy="55" r="10" fill="#fafafa" />
                <line x1="97" y1="80" x2="88" y2="120" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                <line x1="97" y1="80" x2="106" y2="120" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
              </>
            ) : (
              // Jump Wide & overhead arms
              <>
                <line x1="75" y1="170" x2="97" y2="120" stroke="#fafafa" strokeWidth="7" />
                <line x1="119" y1="170" x2="97" y2="120" stroke="#fafafa" strokeWidth="7" />
                <line x1="97" y1="120" x2="97" y2="70" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
                <circle cx="97" cy="55" r="10" fill="#fafafa" />
                <line x1="97" y1="80" x2="75" y2="40" stroke="#a855f7" strokeWidth="6" strokeLinecap="round" />
                <line x1="97" y1="80" x2="119" y2="40" stroke="#a855f7" strokeWidth="6" strokeLinecap="round" />
              </>
            )}
          </>
        );

      case 'mountain_climbers':
        return (
          <>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Plank frame */}
            <line x1="60" y1="150" x2="60" y2="105" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" /> {/* Arms */}
            <line x1="60" y1="105" x2="140" y2="125" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" /> {/* Torso */}
            <circle cx="50" cy="100" r="8" fill="#fafafa" /> {/* Head */}

            {isStart ? (
              <>
                {/* Leg 1 straight, Leg 2 bent in */}
                <line x1="140" y1="125" x2="160" y2="155" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                <line x1="140" y1="125" x2="105" y2="135" stroke="#a855f7" strokeWidth="6" strokeLinecap="round" />
                <line x1="105" y1="135" x2="100" y2="118" stroke="#a855f7" strokeWidth="6" strokeLinecap="round" />
              </>
            ) : (
              <>
                {/* Leg 1 bent, Leg 2 straight */}
                <line x1="140" y1="125" x2="115" y2="135" stroke="#a855f7" strokeWidth="6" strokeLinecap="round" />
                <line x1="115" y1="135" x2="110" y2="118" stroke="#a855f7" strokeWidth="6" strokeLinecap="round" />
                <line x1="140" y1="125" x2="160" y2="155" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
              </>
            )}
          </>
        );

      case 'high_knees':
        return (
          <>
            <rect width="100%" height="100%" fill="url(#grid)" />
            <line x1="90" y1="180" x2="90" y2="125" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" /> {/* Stance Leg */}
            <line x1="90" y1="125" x2="90" y2="70" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
            <circle cx="90" cy="55" r="9" fill="#fafafa" />

            {isStart ? (
              // Knee high
              <>
                <line x1="90" y1="125" x2="120" y2="125" stroke="#a855f7" strokeWidth="6" strokeLinecap="round" /> {/* Knee up */}
                <line x1="120" y1="125" x2="120" y2="155" stroke="#a855f7" strokeWidth="6" strokeLinecap="round" /> {/* Foot down */}
              </>
            ) : (
              // Alternate knee high
              <>
                <line x1="90" y1="125" x2="60" y2="125" stroke="#a855f7" strokeWidth="6" strokeLinecap="round" />
                <line x1="60" y1="125" x2="60" y2="155" stroke="#a855f7" strokeWidth="6" strokeLinecap="round" />
              </>
            )}
          </>
        );

      case 'reverse_crunch':
        return (
          <>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Torso on floor */}
            <line x1="50" y1="150" x2="120" y2="150" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
            <circle cx="40" cy="142" r="8" fill="#fafafa" />

            {isStart ? (
              // Legs bent over hips
              <>
                <line x1="120" y1="150" x2="120" y2="110" stroke="#fafafa" strokeWidth="7" />
                <line x1="120" y1="110" x2="155" y2="110" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
              </>
            ) : (
              // Hips curled off floor, knees pulled in
              <>
                <path d="M 120 150 Q 100 130 90 100" fill="none" stroke="#a855f7" strokeWidth="7" strokeLinecap="round" />
                <line x1="90" y1="100" x2="115" y2="75" stroke="#a855f7" strokeWidth="6" strokeLinecap="round" />
                {/* Ab highlight */}
                <circle cx="105" cy="142" r="6" fill="url(#activeGlow)" />
              </>
            )}
          </>
        );

      case 'dead_bug':
        return (
          <>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Torso on floor */}
            <line x1="60" y1="140" x2="130" y2="140" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
            <circle cx="50" cy="133" r="8" fill="#fafafa" />

            {isStart ? (
              // Tabletop (all up)
              <>
                {/* Arms pointing up */}
                <line x1="80" y1="140" x2="80" y2="90" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                <line x1="90" y1="140" x2="90" y2="90" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
                {/* Legs tabletop */}
                <line x1="130" y1="140" x2="130" y2="105" stroke="#fafafa" strokeWidth="7" strokeLinecap="round" />
                <line x1="130" y1="105" x2="160" y2="105" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
              </>
            ) : (
              // Opposite arm and leg extended
              <>
                {/* Left arm overhead, right leg extended */}
                <line x1="80" y1="140" x2="80" y2="90" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" /> {/* arm up */}
                <line x1="90" y1="140" x2="45" y2="140" stroke="#a855f7" strokeWidth="6" strokeLinecap="round" /> {/* arm back */}
                <line x1="130" y1="140" x2="130" y2="105" stroke="#fafafa" strokeWidth="7" /> {/* leg up */}
                <line x1="130" y1="105" x2="160" y2="105" stroke="#fafafa" strokeWidth="6" />
                <line x1="130" y1="140" x2="175" y2="145" stroke="#a855f7" strokeWidth="7" strokeLinecap="round" /> {/* leg out */}
              </>
            )}
          </>
        );

      case 'glute_bridge':
        return (
          <>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Back flat vs elevated bridge */}
            {isStart ? (
              <>
                <line x1="50" y1="150" x2="110" y2="150" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
                <circle cx="40" cy="142" r="8" fill="#fafafa" />
                {/* Feet flat */}
                <line x1="110" y1="150" x2="125" y2="120" stroke="#fafafa" strokeWidth="7" />
                <line x1="125" y1="120" x2="125" y2="150" stroke="#fafafa" strokeWidth="7" />
              </>
            ) : (
              <>
                {/* Elevated line */}
                <line x1="50" y1="150" x2="115" y2="110" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
                <circle cx="42" cy="145" r="8" fill="#fafafa" />
                {/* Legs support */}
                <line x1="115" y1="110" x2="125" y2="150" stroke="#fafafa" strokeWidth="7" strokeLinecap="round" />
                {/* Glute highlight */}
                <circle cx="100" cy="120" r="7" fill="url(#activeGlow)" />
              </>
            )}
          </>
        );

      case 'bird_dog':
        return (
          <>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Tabletop setup */}
            {/* Support arm/leg */}
            <line x1="80" y1="120" x2="80" y2="160" stroke="#fafafa" strokeWidth="6" /> {/* Arm */}
            <line x1="120" y1="120" x2="120" y2="160" stroke="#fafafa" strokeWidth="6" /> {/* Leg */}
            <line x1="80" y1="120" x2="120" y2="120" stroke="#fafafa" strokeWidth="8" /> {/* Torso */}
            <circle cx="70" cy="110" r="8" fill="#fafafa" />

            {isStart ? (
              <></>
            ) : (
              <>
                {/* Extended arm forward, opposite leg back */}
                <line x1="80" y1="120" x2="45" y2="120" stroke="#a855f7" strokeWidth="6" strokeLinecap="round" />
                <line x1="120" y1="120" x2="155" y2="120" stroke="#a855f7" strokeWidth="6" strokeLinecap="round" />
              </>
            )}
          </>
        );

      case 'side_plank':
        return (
          <>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Diagonal line */}
            <line x1="60" y1="150" x2="150" y2="110" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
            <circle cx="160" cy="105" r="8" fill="#fafafa" />
            {/* Support elbow */}
            <line x1="110" y1="128" x2="110" y2="158" stroke="#fafafa" strokeWidth="6" strokeLinecap="round" />
            
            {/* Oblique highlight */}
            {!isStart && <ellipse cx="110" cy="133" rx="10" ry="4" fill="url(#activeGlow)" transform="rotate(-20 110 133)" />}
          </>
        );

      case 'front_plank':
        return (
          <>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Flat horizontal line support */}
            <line x1="50" y1="150" x2="140" y2="150" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
            <circle cx="150" cy="142" r="8" fill="#fafafa" />
            {/* Elbow support front */}
            <line x1="130" y1="150" x2="130" y2="175" stroke="rgba(255,255,255,0.3)" strokeWidth="6" />
            {/* Core glow */}
            <rect x="80" y="146" width="30" height="8" rx="4" fill="url(#activeGlow)" />
          </>
        );

      case 'hip_flexor_stretch':
        return (
          <>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Half kneeling */}
            <line x1="85" y1="170" x2="85" y2="130" stroke="#fafafa" strokeWidth="7" /> {/* kneeling thigh */}
            <line x1="85" y1="130" x2="120" y2="130" stroke="#fafafa" strokeWidth="7" />
            <line x1="120" y1="130" x2="120" y2="170" stroke="#fafafa" strokeWidth="7" /> {/* front leg foot */}
            {/* Torso */}
            <line x1="85" y1="130" x2="85" y2="80" stroke="#fafafa" strokeWidth="8" strokeLinecap="round" />
            <circle cx="85" cy="65" r="9" fill="#fafafa" />
            {/* Stretching arrow / target highlight */}
            <path d="M 80 130 L 92 130 L 86 142 Z" fill="url(#activeGlow)" />
          </>
        );

      default:
        // Generic Placeholder SVG
        return (
          <>
            <rect width="100%" height="100%" fill="url(#grid)" />
            <circle cx="100" cy="100" r="40" fill="none" stroke="#a855f7" strokeWidth="4" />
            <path d="M 80 100 L 120 100 M 100 80 L 100 120" stroke="#14b8a6" strokeWidth="4" />
            <text x="55" y="160" fill="#fafafa" fontSize="12" fontWeight="bold">Interactive Exercise</text>
          </>
        );
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '220px' }}>
      <svg 
        viewBox="0 0 200 200" 
        width="100%" 
        height="100%" 
        style={{ 
          background: 'rgba(9, 9, 11, 0.45)', 
          borderRadius: '16px', 
          border: '1px solid var(--surface-border)'
        }}
      >
        <defs>
          <marker id="arrowhead" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="#a855f7" />
          </marker>
          {/* Active Gradient glows */}
          <radialGradient id="primaryGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="activeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
          </radialGradient>
        </defs>
        {renderSvgContent()}
      </svg>
      {/* Frame indicator badge */}
      <div 
        style={{ 
          position: 'absolute', 
          bottom: '8px', 
          right: '8px', 
          background: 'rgba(0, 0, 0, 0.6)', 
          color: '#a1a1aa',
          padding: '4px 8px', 
          borderRadius: '8px',
          fontSize: '10px',
          fontWeight: 600,
          textTransform: 'uppercase',
          border: '1px solid rgba(255, 255, 255, 0.08)'
        }}
      >
        {frame === 'start' ? 'Starting Position' : 'Ending Position'}
      </div>
    </div>
  );
};
