import React from 'react';
import { motion } from 'framer-motion';
import { Hourglass, RotateCcw, Home, Trophy } from 'lucide-react';

export default function GameOverScreen({ score, currentLevel, onRestart, onGoHome }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card"
        style={{
          maxWidth: 540,
          width: '100%',
          padding: '2.5rem 2rem',
          textAlign: 'center',
          borderColor: 'rgba(248, 113, 113, 0.5)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.2rem',
        }}
      >
        <div
          style={{
            width: 82,
            height: 82,
            borderRadius: '22px',
            background: 'rgba(239, 68, 68, 0.2)',
            border: '2px solid rgba(248, 113, 113, 0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fca5a5',
          }}
        >
          <Hourglass size={42} />
        </div>

        <div>
          <h1 className="font-display" style={{ fontSize: '2.1rem', fontWeight: 800, color: '#fca5a5' }}>
            TIME EXPIRED!
          </h1>
          <p style={{ color: '#cbd5e1', marginTop: '0.5rem', lineHeight: 1.55 }}>
            The 15-minute countdown ran out at <strong>Level {currentLevel}</strong>, and the digital
            vault sealed itself. Ready for another expedition?
          </p>
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.65rem 1.25rem',
            borderRadius: '12px',
            background: 'rgba(15, 23, 42, 0.7)',
            border: '1px solid rgba(251, 191, 36, 0.35)',
            color: '#fde047',
            fontWeight: 700,
          }}
        >
          <Trophy size={18} />
          Final Score: {score} pts
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', justifyContent: 'center' }}>
          <button type="button" className="btn-primary" onClick={onRestart}>
            <RotateCcw size={18} />
            Restart Expedition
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
