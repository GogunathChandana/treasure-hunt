import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Clock, RotateCcw, Sparkles, Home } from 'lucide-react';

function ConfettiBurst() {
  const pieces = useMemo(() => {
    const colors = ['#fde047', '#22d3ee', '#c084fc', '#34d399', '#ec4899', '#fbbf24'];
    return Array.from({ length: 48 }, (_, i) => ({
      id: i,
      left: `${(i * 2.1 + (i % 7) * 3) % 100}%`,
      color: colors[i % colors.length],
      size: 7 + (i % 5) * 2,
      delay: (i % 8) * 0.14,
      duration: 2.8 + (i % 5) * 0.5,
      rotate: (i % 2 === 0 ? 1 : -1) * (180 + i * 15),
    }));
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 40,
      }}
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -30, opacity: 1, rotate: 0 }}
          animate={{ y: '105vh', opacity: [1, 1, 0], rotate: p.rotate }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: p.left,
            top: 0,
            width: p.size,
            height: p.size * 0.6,
            borderRadius: '2px',
            background: p.color,
            boxShadow: `0 0 8px ${p.color}`,
          }}
        />
      ))}
    </div>
  );
}

export default function VictoryScreen({ score, timeRemaining, hintsRemaining, onRestart, onGoHome }) {
  const timeBonus = timeRemaining * 2;
  const finalScore = score + timeBonus;
  const mins = Math.floor(timeRemaining / 60);
  const secs = timeRemaining % 60;

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
        position: 'relative',
      }}
    >
      <ConfettiBurst />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="gold-card"
        style={{
          maxWidth: 620,
          width: '100%',
          padding: '2.5rem 2rem',
          textAlign: 'center',
          position: 'relative',
          zIndex: 45,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.25rem',
        }}
      >
        <motion.div
          animate={{ rotate: [-4, 4, -4] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="treasure-glow"
          style={{
            width: 88,
            height: 88,
            borderRadius: '24px',
            background: 'linear-gradient(135deg, #fde047, #f59e0b)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#140b2e',
          }}
        >
          <Trophy size={46} />
        </motion.div>

        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: '#34d399',
              fontSize: '0.85rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
            }}
          >
            <Sparkles size={16} />
            Treasure Unlocked!
          </div>
          <h1 className="font-display title-gradient" style={{ fontSize: '2.25rem', fontWeight: 800, marginTop: '0.35rem' }}>
            VICTORY!
          </h1>
          <p style={{ color: '#cbd5e1', marginTop: '0.5rem', lineHeight: 1.55 }}>
            Congratulations, Master Explorer! You solved every mystery and recovered{' '}
            <strong>The Lost Digital Treasure</strong>.
          </p>
        </div>

        {/* Score Breakdown */}
        <div
          style={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '0.75rem',
          }}
        >
          <div style={{ padding: '0.9rem', borderRadius: '14px', background: 'rgba(15, 23, 42, 0.7)', border: '1px solid rgba(251, 191, 36, 0.35)' }}>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>TOTAL SCORE</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fde047', marginTop: '0.2rem' }}>
              {finalScore}
            </div>
          </div>
          <div style={{ padding: '0.9rem', borderRadius: '14px', background: 'rgba(15, 23, 42, 0.7)', border: '1px solid rgba(34, 211, 238, 0.35)' }}>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
              <Clock size={12} /> TIME LEFT
            </div>
            <div className="font-mono" style={{ fontSize: '1.4rem', fontWeight: 800, color: '#22d3ee', marginTop: '0.2rem' }}>
              {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </div>
          </div>
          <div style={{ padding: '0.9rem', borderRadius: '14px', background: 'rgba(15, 23, 42, 0.7)', border: '1px solid rgba(168, 85, 247, 0.35)' }}>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>HINTS LEFT</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#c084fc', marginTop: '0.2rem' }}>
              {hintsRemaining} / 3
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', justifyContent: 'center', marginTop: '0.5rem' }}>
          <button type="button" className="btn-primary" onClick={onRestart}>
            <RotateCcw size={18} />
            Play Again
          </button>
          <button type="button" className="btn-secondary" onClick={onGoHome}>
            <Home size={18} />
            Welcome Page
          </button>
        </div>
      </motion.div>
    </div>
  );
}
