import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Camera, FileText, Search, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

const CLUE_SPOTS = [
  {
    id: 'books',
    name: 'Books',
    icon: BookOpen,
    pos: { left: '12%', top: '34%' },
    clueText: 'Ledger Book: "Missing vault log entry recorded at 3:00 AM."',
  },
  {
    id: 'photos',
    name: 'Photographs',
    icon: Camera,
    pos: { left: '44%', top: '26%' },
    clueText: 'Harbor Photo: "The clock tower hands are frozen on the number 3."',
  },
  {
    id: 'notes',
    name: 'Notes',
    icon: FileText,
    pos: { left: '72%', top: '56%' },
    clueText: 'Torn Memo: "The suspect escaped via the Midnight Meridian route."',
  },
  {
    id: 'magnifier',
    name: 'Magnifying Glass',
    icon: Search,
    pos: { left: '26%', top: '66%' },
    clueText: 'UV Ink Revealed: "Remember the hour on the harbor clock: Case #3!"',
  },
];

const OPTIONS = [
  'At 12:00 PM via the Coral Bay Ferry',
  'At 3:00 AM via the Midnight Meridian route',
  'At 6:00 PM through the Ancient Temple gate',
  'At 9:00 AM inside the Quantum Cyber Lab',
];

export default function Level2Detective({
  progress,
  onInspectClue,
  onCompleteLevel,
  onWrongAttempt,
  onNextLevel,
}) {
  const [selectedOption, setSelectedOption] = useState(progress.selectedAnswer ?? null);
  const [magnifierActive, setMagnifierActive] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const inspected = progress.inspectedClues || [];
  const allInspected = CLUE_SPOTS.every((c) => inspected.includes(c.id));

  const handleInspect = (spot) => {
    if (!inspected.includes(spot.id)) {
      onInspectClue(spot.id);
    }
    if (spot.id === 'magnifier') {
      setMagnifierActive(true);
    }
    setFeedback({ type: 'info', text: spot.clueText });
  };

  const handleSolveMystery = (e) => {
    e.preventDefault();
    if (!allInspected) {
      setFeedback({
        type: 'error',
        text: 'Inspect all 4 items in the detective room before submitting your deduction!',
      });
      return;
    }
    if (selectedOption === 1) {
      setFeedback({
        type: 'success',
        text: "Case Solved! You earned the Detective's Seal and recorded Vault Digit 3!",
      });
      onCompleteLevel(2, selectedOption);
    } else {
      onWrongAttempt();
      setFeedback({
        type: 'error',
        text: 'Incorrect deduction. Review the harbor photograph and torn memo!',
      });
    }
  };

  return (
    <div className="glass-card" style={{ padding: '1.35rem', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#c084fc', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Level 2 • Investigation & Deduction
          </span>
          <h2 className="font-display" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fde047' }}>
            The Detective's Mystery
          </h2>
        </div>
        <div
          style={{
            padding: '0.4rem 0.85rem',
            borderRadius: '999px',
            background: allInspected ? 'rgba(16, 185, 129, 0.2)' : 'rgba(168, 85, 247, 0.22)',
            border: `1px solid ${allInspected ? '#34d399' : '#c084fc'}`,
            fontSize: '0.84rem',
            fontWeight: 700,
            color: allInspected ? '#a7f3d0' : '#e9d5ff',
          }}
        >
          Clues Inspected: {inspected.length} / {CLUE_SPOTS.length}
        </div>
      </div>

      <p style={{ color: '#cbd5e1', fontSize: '0.94rem', lineHeight: 1.55 }}>
        Investigate Inspector Vance’s study. Click the <strong>Books</strong>, <strong>Photographs</strong>,{' '}
        <strong>Notes</strong>, and <strong>Magnifying Glass</strong> to uncover the thief’s escape!
      </p>

      {/* Detective Room SVG Scene */}
      <div className="scene-canvas" style={{ height: 320 }}>
        <svg viewBox="0 0 800 360" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%', display: 'block' }}>
          <defs>
            <linearGradient id="detWall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e1038" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <rect width="800" height="360" fill="url(#detWall)" />
          {/* Bookshelf */}
          <rect x="45" y="45" width="160" height="210" rx="6" fill="#451a03" stroke="#92400e" strokeWidth="4" />
          <line x1="45" y1="115" x2="205" y2="115" stroke="#92400e" strokeWidth="4" />
          <line x1="45" y1="185" x2="205" y2="185" stroke="#92400e" strokeWidth="4" />
          {/* Evidence Board */}
          <rect x="275" y="45" width="240" height="145" rx="8" fill="#78350f" stroke="#d97706" strokeWidth="3" />
          <rect x="295" y="65" width="70" height="55" fill="#e2e8f0" />
          <rect x="395" y="70" width="85" height="60" fill="#fde68a" />
          <line x1="330" y1="92" x2="435" y2="100" stroke="#ef4444" strokeWidth="2.5" />
          {/* Detective Desk */}
          <rect x="130" y="255" width="560" height="90" rx="10" fill="#581c87" opacity="0.55" stroke="#a855f7" strokeWidth="2" />
          {/* Lamp Glow */}
          <circle cx="640" cy="145" r="75" fill="#fbbf24" opacity={magnifierActive ? 0.25 : 0.14} />
          <polygon points="615,120 665,120 680,155 600,155" fill="#fbbf24" />
          <rect x="636" y="155" width="8" height="95" fill="#d97706" />
        </svg>

        {CLUE_SPOTS.map((spot) => {
          const Icon = spot.icon;
          const isDone = inspected.includes(spot.id);
          return (
            <motion.button
              key={spot.id}
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleInspect(spot)}
              className={`hotspot-btn ${isDone ? 'found' : ''}`}
              style={{ left: spot.pos.left, top: spot.pos.top }}
            >
              <Icon size={19} />
              <span style={{ fontSize: '0.74rem', fontWeight: 700 }}>
                {isDone ? `✓ ${spot.name}` : spot.name}
              </span>
            </motion.button>
          );
        })}
      </div>

      {feedback && (
        <div className={`feedback-banner feedback-${feedback.type}`}>
          <Sparkles size={17} style={{ flexShrink: 0 }} />
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Multiple-Choice Mystery Puzzle */}
      {!progress.solved ? (
        <form
          onSubmit={handleSolveMystery}
          style={{
            padding: '1rem 1.15rem',
            borderRadius: '14px',
            background: 'rgba(15, 23, 42, 0.65)',
            border: '1px solid rgba(168, 85, 247, 0.4)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
          }}
        >
          <div style={{ fontWeight: 700, color: '#fde047', fontSize: '0.96rem' }}>
            Solve the Mystery: When and how did the thief escape?
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.6rem' }}>
            {OPTIONS.map((opt, idx) => {
              const active = selectedOption === idx;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSelectedOption(idx)}
                  style={{
                    textAlign: 'left',
                    padding: '0.75rem 0.9rem',
                    borderRadius: '12px',
                    border: active ? '1.5px solid #22d3ee' : '1px solid rgba(148, 163, 184, 0.25)',
                    background: active ? 'rgba(6, 182, 212, 0.22)' : 'rgba(15, 23, 42, 0.55)',
                    color: active ? '#e0f2fe' : '#cbd5e1',
                    fontWeight: active ? 700 : 500,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          <div>
            <button type="submit" className="btn-primary" disabled={selectedOption === null}>
              Submit Deduction
            </button>
          </div>
        </form>
      ) : (
        <div
          style={{
            padding: '1rem 1.15rem',
            borderRadius: '14px',
            background: 'rgba(16, 185, 129, 0.16)',
            border: '1px solid rgba(52, 211, 153, 0.5)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#a7f3d0', fontWeight: 700 }}>
            <CheckCircle2 size={20} />
            <span>Level 2 Complete! Detective's Seal (Digit: 3) added to Inventory.</span>
          </div>
          <button type="button" className="btn-primary" onClick={onNextLevel}>
            Next: The Ancient Temple <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
