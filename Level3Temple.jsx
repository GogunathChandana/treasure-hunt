import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, ArrowRight, KeyRound } from 'lucide-react';

export default function Level3Temple({
  progress,
  onSolveStep,
  onCompleteLevel,
  onWrongAttempt,
  onNextLevel,
}) {
  const [riddleAnswer, setRiddleAnswer] = useState('');
  const [patternAnswer, setPatternAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);

  const handleRiddleSubmit = (e) => {
    e.preventDefault();
    const cleaned = riddleAnswer.trim().toLowerCase();
    if (cleaned === 'map' || cleaned === 'a map') {
      onSolveStep('riddleSolved');
      setFeedback({
        type: 'success',
        text: 'The stone glyphs ignite! Now solve the Number-Pattern Lock to claim the Temple Key.',
      });
    } else {
      onWrongAttempt();
      setFeedback({
        type: 'error',
        text: 'The temple stone remains silent. Hint: Explorers use it to navigate!',
      });
    }
  };

  const handlePatternSubmit = (e) => {
    e.preventDefault();
    if (patternAnswer.trim() === '9') {
      setFeedback({
        type: 'success',
        text: 'The Sanctum Pillar opens! You claimed the Temple Key and Vault Digit 9!',
      });
      onCompleteLevel(3);
    } else {
      onWrongAttempt();
      setFeedback({
        type: 'error',
        text: 'Incorrect number! Look at the odd-number pattern: +2 each step.',
      });
    }
  };

  return (
    <div className="glass-card" style={{ padding: '1.35rem', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#22d3ee', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Level 3 • Riddles & Number Patterns
          </span>
          <h2 className="font-display" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fde047' }}>
            The Ancient Temple
          </h2>
        </div>
        <div
          style={{
            padding: '0.4rem 0.85rem',
            borderRadius: '999px',
            background: progress.solved ? 'rgba(16, 185, 129, 0.2)' : 'rgba(6, 182, 212, 0.18)',
            border: `1px solid ${progress.solved ? '#34d399' : '#22d3ee'}`,
            fontSize: '0.84rem',
            fontWeight: 700,
            color: progress.solved ? '#a7f3d0' : '#67e8f9',
          }}
        >
          Seals Unlocked: {(progress.riddleSolved ? 1 : 0) + (progress.solved ? 1 : 0)} / 2
        </div>
      </div>

      {/* Ancient Temple SVG Scene */}
      <div className="scene-canvas" style={{ height: 210 }}>
        <svg viewBox="0 0 800 240" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%', display: 'block' }}>
          <defs>
            <linearGradient id="templeBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#134e4a" />
            </linearGradient>
          </defs>
          <rect width="800" height="240" fill="url(#templeBg)" />
          {/* Temple Pillars */}
          {[90, 210, 590, 710].map((x) => (
            <g key={x}>
              <rect x={x - 22} y="30" width="44" height="190" rx="4" fill="#1e293b" stroke="#0d9488" strokeWidth="2" />
              <text x={x} y="95" textAnchor="middle" fill="#22d3ee" fontSize="18" fontWeight="bold">◈</text>
              <text x={x} y="140" textAnchor="middle" fill="#fbbf24" fontSize="18" fontWeight="bold">✦</text>
              <text x={x} y="185" textAnchor="middle" fill="#c084fc" fontSize="18" fontWeight="bold">⟁</text>
            </g>
          ))}
          {/* Center Altar */}
          <rect x="315" y="125" width="170" height="95" rx="8" fill="#1e1b4b" stroke="#fbbf24" strokeWidth="3" />
          <motion.circle
            cx="400"
            cy="82"
            r="34"
            fill="rgba(34, 211, 238, 0.2)"
            stroke="#22d3ee"
            strokeWidth="3"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
          <text x="400" y="90" textAnchor="middle" fill="#fde047" fontSize="26" fontWeight="bold">
            {progress.solved ? '9' : '❖'}
          </text>
        </svg>
      </div>

      {feedback && (
        <div className={`feedback-banner feedback-${feedback.type}`}>
          <Sparkles size={17} style={{ flexShrink: 0 }} />
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Step 1: Stone Riddle */}
      <form
        onSubmit={handleRiddleSubmit}
        style={{
          padding: '1rem 1.15rem',
          borderRadius: '14px',
          background: 'rgba(15, 23, 42, 0.65)',
          border: `1px solid ${progress.riddleSolved ? 'rgba(52, 211, 153, 0.5)' : 'rgba(34, 211, 238, 0.35)'}`,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.65rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 700, color: '#22d3ee' }}>Seal 1: The Ancient Stone Riddle</span>
          {progress.riddleSolved && <CheckCircle2 size={18} color="#34d399" />}
        </div>
        <p style={{ fontSize: '0.92rem', color: '#e2e8f0', fontStyle: 'italic' }}>
          “I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?”
        </p>
        {!progress.riddleSolved && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <input
              type="text"
              className="game-input"
              style={{ flex: 1, minWidth: 180 }}
              placeholder="Enter one-word answer..."
              value={riddleAnswer}
              onChange={(e) => setRiddleAnswer(e.target.value)}
            />
            <button type="submit" className="btn-primary">
              Speak Answer
            </button>
          </div>
        )}
      </form>

      {/* Step 2: Number Pattern Lock */}
      {!progress.solved ? (
        <form
          onSubmit={handlePatternSubmit}
          style={{
            padding: '1rem 1.15rem',
            borderRadius: '14px',
            background: 'rgba(15, 23, 42, 0.65)',
            border: '1px solid rgba(251, 191, 36, 0.38)',
            opacity: progress.riddleSolved ? 1 : 0.55,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.65rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: '#fde047' }}>
            <KeyRound size={17} />
            <span>Seal 2: Sacred Number-Pattern Lock</span>
          </div>
          <p style={{ fontSize: '0.92rem', color: '#e2e8f0' }}>
            Complete the sequence carved on the 9th Pillar:{' '}
            <span className="font-mono" style={{ color: '#22d3ee', fontWeight: 700, fontSize: '1.05rem' }}>
              1 , 3 , 5 , 7 , ?
            </span>
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <input
              type="text"
              className="game-input"
              style={{ flex: 1, minWidth: 180 }}
              placeholder="Enter missing number..."
              disabled={!progress.riddleSolved}
              value={patternAnswer}
              onChange={(e) => setPatternAnswer(e.target.value)}
            />
            <button type="submit" className="btn-primary" disabled={!progress.riddleSolved}>
              Unlock Temple Key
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
            <span>Level 3 Complete! Temple Key (Digit: 9) added to Inventory.</span>
          </div>
          <button type="button" className="btn-primary" onClick={onNextLevel}>
            Next: The Digital Secret <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
