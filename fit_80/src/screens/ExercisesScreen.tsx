import React, { useState, useEffect } from 'react';
import { EXERCISE_LIBRARY } from '../data/exerciseLibrary';
import type { Exercise } from '../data/exerciseLibrary';
import { ExerciseIllustration } from '../components/ExerciseIllustration';
import { Search, Heart, ZoomIn, ChevronLeft, ChevronRight, X, Sparkles } from 'lucide-react';

export const ExercisesScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  // Load favorites from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('fit_to_80_favorites');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent opening modal
    const updated = favorites.includes(id)
      ? favorites.filter(fId => fId !== id)
      : [...favorites, id];
    setFavorites(updated);
    localStorage.setItem('fit_to_80_favorites', JSON.stringify(updated));
  };

  // Categories list
  const categories = [
    { id: 'all', label: 'All' },
    { id: 'chest', label: 'Chest' },
    { id: 'back', label: 'Back' },
    { id: 'shoulders', label: 'Shoulders' },
    { id: 'biceps', label: 'Biceps' },
    { id: 'triceps', label: 'Triceps' },
    { id: 'legs', label: 'Legs' },
    { id: 'core', label: 'Core' },
    { id: 'pelvic_tilt', label: 'Pelvic Tilt' },
    { id: 'warmup', label: 'Warm-up' },
    { id: 'stretching', label: 'Stretching' },
    { id: 'cooldown', label: 'Cooldown' },
    { id: 'favorites', label: 'Favorites' }
  ];

  // Filtering logic
  const filteredExercises = EXERCISE_LIBRARY.filter((ex) => {
    // Category match
    const categoryMatch = 
      selectedCategory === 'all' || 
      (selectedCategory === 'favorites' && favorites.includes(ex.id)) ||
      ex.category === selectedCategory;

    // Search query match
    const query = searchQuery.toLowerCase();
    const searchMatch = 
      ex.name.toLowerCase().includes(query) ||
      ex.equipment.toLowerCase().includes(query) ||
      ex.musclesPrimary.some(m => m.toLowerCase().includes(query)) ||
      ex.musclesSecondary.some(m => m.toLowerCase().includes(query));

    return categoryMatch && searchMatch;
  });

  // Cycle exercises in filtered list
  const handlePrevExercise = () => {
    if (!selectedExercise) return;
    const currentIdx = filteredExercises.findIndex(ex => ex.id === selectedExercise.id);
    if (currentIdx > 0) {
      setSelectedExercise(filteredExercises[currentIdx - 1]);
      setIsZoomed(false);
    }
  };

  const handleNextExercise = () => {
    if (!selectedExercise) return;
    const currentIdx = filteredExercises.findIndex(ex => ex.id === selectedExercise.id);
    if (currentIdx < filteredExercises.length - 1) {
      setSelectedExercise(filteredExercises[currentIdx + 1]);
      setIsZoomed(false);
    }
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '30px' }}>
      {/* Header */}
      <div className="screen-header">
        <div>
          <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Guides</span>
          <h1 style={{ marginTop: '2px', fontSize: '26px' }}>Exercise Library</h1>
        </div>
      </div>

      <div style={{ padding: '0 20px' }}>
        {/* Search Bar */}
        <div style={{ position: 'relative', marginBottom: '16px' }}>
          <Search 
            size={18} 
            style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} 
          />
          <input
            type="text"
            placeholder="Search exercises, muscles, equipment..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input"
            style={{ paddingLeft: '44px' }}
          />
        </div>

        {/* Categories Horizontal Scroll */}
        <div style={{ 
          display: 'flex', 
          gap: '8px', 
          overflowX: 'auto', 
          paddingBottom: '12px',
          marginBottom: '16px',
          scrollbarWidth: 'none' // Firefox
        }}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              style={{
                flexShrink: 0,
                padding: '8px 16px',
                borderRadius: '12px',
                border: 'none',
                background: selectedCategory === cat.id ? 'var(--primary-color)' : 'rgba(255, 255, 255, 0.04)',
                color: selectedCategory === cat.id ? 'white' : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '13px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              {cat.id === 'favorites' && <Heart size={12} fill="currentColor" />}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Exercises Grid */}
        {filteredExercises.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>
            No exercises found.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredExercises.map((ex) => {
              const isFav = favorites.includes(ex.id);
              return (
                <div 
                  key={ex.id}
                  onClick={() => setSelectedExercise(ex)}
                  className="glass-card" 
                  style={{ 
                    display: 'grid', 
                    gridTemplateColumns: '80px 1fr 40px', 
                    gap: '12px', 
                    alignItems: 'center',
                    padding: '12px',
                    marginBottom: 0,
                    cursor: 'pointer'
                  }}
                >
                  {/* Thumbnail illustration (static start frame) */}
                  <div style={{ width: '80px', height: '80px', borderRadius: '12px', overflow: 'hidden' }}>
                    <ExerciseIllustration exerciseId={ex.id} animate={false} />
                  </div>

                  {/* Text details */}
                  <div style={{ textAlign: 'left' }}>
                    <h4 style={{ margin: '0 0 4px 0', fontSize: '15px' }}>{ex.name}</h4>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                      {ex.category.replace('_', ' ')}
                    </span>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                      {ex.musclesPrimary[0]}
                    </div>
                  </div>

                  {/* Favorite button */}
                  <button 
                    onClick={(e) => toggleFavorite(ex.id, e)}
                    style={{ 
                      background: 'transparent', 
                      border: 'none', 
                      color: isFav ? 'var(--color-steps)' : 'var(--text-muted)', 
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 0
                    }}
                  >
                    <Heart size={20} fill={isFav ? 'currentColor' : 'none'} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* EXERCISE DETAIL DIALOG MODAL */}
      {selectedExercise && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.85)',
          backdropFilter: 'blur(10px)',
          zIndex: 200,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '20px'
        }}>
          <div 
            className="glass-card-no-press animate-scale-in" 
            style={{ 
              width: '100%', 
              maxWidth: '420px', 
              maxHeight: '90vh', 
              overflowY: 'auto', 
              position: 'relative',
              borderColor: 'var(--primary-color)',
              boxShadow: 'var(--shadow-lg)'
            }}
          >
            {/* Close Button */}
            <button 
              onClick={() => { setSelectedExercise(null); setIsZoomed(false); }}
              style={{
                position: 'absolute',
                top: '16px', right: '16px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid var(--surface-border)',
                borderRadius: '50%',
                width: '36px', height: '36px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', cursor: 'pointer', zIndex: 10
              }}
            >
              <X size={18} />
            </button>

            {/* Title */}
            <div style={{ textAlign: 'left', paddingRight: '40px', marginBottom: '16px' }}>
              <span style={{ fontSize: '11px', color: 'var(--primary-color)', fontWeight: 700, textTransform: 'uppercase' }}>
                {selectedCategory === 'favorites' ? 'Favorite Exercise' : `${selectedExercise.category.replace('_', ' ')} Guide`}
              </span>
              <h2 style={{ fontSize: '22px', margin: '2px 0 0 0' }}>{selectedExercise.name}</h2>
            </div>

            {/* Zoom / Vector Area */}
            <div style={{ position: 'relative', height: isZoomed ? '320px' : '220px', transition: 'height 0.3s cubic-bezier(0.4, 0, 0.2, 1)', overflow: 'hidden', borderRadius: '16px', marginBottom: '16px' }}>
              <ExerciseIllustration exerciseId={selectedExercise.id} animate={true} />
              
              {/* Zoom toggle button */}
              <button
                onClick={() => setIsZoomed(!isZoomed)}
                style={{
                  position: 'absolute',
                  top: '8px', left: '8px',
                  background: 'rgba(0,0,0,0.6)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '8px',
                  color: '#a1a1aa',
                  padding: '4px 8px',
                  fontSize: '10px',
                  display: 'flex', alignItems: 'center', gap: '4px',
                  cursor: 'pointer'
                }}
              >
                <ZoomIn size={12} /> {isZoomed ? 'Shrink' : 'Zoom'}
              </button>
            </div>

            {/* Quick Metrics */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px', fontSize: '12px' }}>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '12px', border: '1px solid var(--surface-border)', textAlign: 'left' }}>
                <span style={{ color: 'var(--text-muted)' }}>Difficulty</span>
                <div style={{ fontWeight: 700, marginTop: '2px', color: 'var(--primary-color)' }}>{selectedExercise.difficulty}</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '12px', border: '1px solid var(--surface-border)', textAlign: 'left' }}>
                <span style={{ color: 'var(--text-muted)' }}>Equipment</span>
                <div style={{ fontWeight: 700, marginTop: '2px' }}>{selectedExercise.equipment}</div>
              </div>
            </div>

            {/* Target Muscles */}
            <div style={{ textAlign: 'left', marginBottom: '20px' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600 }}>Muscles Worked</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
                {selectedExercise.musclesPrimary.map(m => (
                  <span key={m} style={{ background: 'var(--primary-glow)', color: 'var(--primary-color)', border: '1px solid rgba(168, 85, 247, 0.3)', padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600 }}>
                    {m} (Primary)
                  </span>
                ))}
                {selectedExercise.musclesSecondary.map(m => (
                  <span key={m} style={{ background: 'rgba(20, 184, 166, 0.1)', color: 'var(--tertiary-color)', border: '1px solid rgba(20, 184, 166, 0.3)', padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600 }}>
                    {m} (Secondary)
                  </span>
                ))}
              </div>
            </div>

            {/* Form alignments */}
            <div style={{ textAlign: 'left', marginBottom: '20px', borderTop: '1px solid var(--surface-border)', paddingTop: '16px' }}>
              <h4 style={{ fontSize: '14px', marginBottom: '10px', color: 'var(--color-strength)' }}>Correct Setup & Alignment</h4>
              <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <li><strong>Posture:</strong> {selectedExercise.correctForm.posture}</li>
                <li><strong>Breathing:</strong> {selectedExercise.correctForm.breathing}</li>
                {selectedExercise.correctForm.grip && <li><strong>Grip:</strong> {selectedExercise.correctForm.grip}</li>}
                {selectedExercise.correctForm.feet && <li><strong>Feet placement:</strong> {selectedExercise.correctForm.feet}</li>}
              </ul>
            </div>

            {/* Incorrect alignments */}
            <div style={{ textAlign: 'left', marginBottom: '20px' }}>
              <h4 style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--error-color)' }}>Common Mistakes to Avoid</h4>
              <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {selectedExercise.incorrectForm.mistakes.map((m, i) => <li key={i}>{m}</li>)}
              </ul>
            </div>

            {/* Step-by-step instructions */}
            <div style={{ textAlign: 'left', marginBottom: '20px' }}>
              <h4 style={{ fontSize: '14px', marginBottom: '8px' }}>Step-by-step Instructions</h4>
              <ol style={{ margin: 0, paddingLeft: '20px', fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {selectedExercise.instructions.map((inst, i) => <li key={i}>{inst}</li>)}
              </ol>
            </div>

            {/* Trainer Tips */}
            <div style={{ 
              background: 'rgba(20, 184, 166, 0.08)', 
              borderColor: 'rgba(20, 184, 166, 0.2)',
              borderWidth: '1px',
              borderStyle: 'solid',
              borderRadius: '16px',
              padding: '12px 16px',
              textAlign: 'left',
              fontSize: '13px',
              marginBottom: '24px'
            }}>
              <div style={{ fontWeight: 700, color: 'var(--tertiary-color)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <Sparkles size={14} /> Trainer Tip:
              </div>
              <div style={{ color: 'var(--text-secondary)' }}>{selectedExercise.trainerTips}</div>
            </div>

            {/* Navigation inside modal */}
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--surface-border)', paddingTop: '16px' }}>
              <button 
                onClick={handlePrevExercise}
                disabled={filteredExercises.findIndex(ex => ex.id === selectedExercise.id) === 0}
                className="btn-secondary" 
                style={{ padding: '8px 16px', borderRadius: '12px', fontSize: '12px' }}
              >
                <ChevronLeft size={16} /> Previous
              </button>
              <button 
                onClick={handleNextExercise}
                disabled={filteredExercises.findIndex(ex => ex.id === selectedExercise.id) === filteredExercises.length - 1}
                className="btn-secondary" 
                style={{ padding: '8px 16px', borderRadius: '12px', fontSize: '12px' }}
              >
                Next <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
