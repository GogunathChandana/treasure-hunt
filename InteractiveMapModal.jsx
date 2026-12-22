import React from 'react';
import { motion } from 'framer-motion';
import { X, Lock, CheckCircle2, Compass, MapPin } from 'lucide-react';
import { LEVELS } from '../data/gameData';

const MAP_COORDS = [
  { x: 16, y: 74 },
  { x: 34, y: 36 },
  { x: 54, y: 66 },
  { x: 72, y: 30 },
  { x: 86, y: 62 },
];

export default function InteractiveMapModal({
  currentLevel,
  unlockedLevels,
  completedLevels,
  onSelectLevel,
  onClose,
}) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        background: 'rgba(6, 4, 18, 0.82)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.92 }}
        className="gold-card"
        style={{
          width: '100%',
          maxWidth: 820,
          padding: '1.5rem',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Compass size={22} color="#fbbf24" />
            <h2 className="font-display title-gradient" style={{ fontSize: '1.45rem', fontWeight: 800 }}>
              Interactive Expedition Map
            </h2>
          </div>
          <button type="button" className="btn-icon" onClick={onClose} aria-label="Close Map">
            <X size={18} />
          </button>
        </div>

        {/* Visual Map Canvas */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 330,
            borderRadius: '16px',
            overflow: 'hidden',
            border: '1px solid rgba(251, 191, 36, 0.4)',
            background: 'linear-gradient(135deg, #0c4a6e 0%, #1e1b4b 55%, #3b0764 100%)',
          }}
        >
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
            {/* Island landmasses */}
            <ellipse cx="16" cy="74" rx="13" ry="15" fill="#d97706" opacity="0.45" />
            <ellipse cx="34" cy="36" rx="12" ry="14" fill="#6366f1" opacity="0.4" />
            <ellipse cx="54" cy="66" rx="13" ry="15" fill="#0d9488" opacity="0.45" />
            <ellipse cx="72" cy="30" rx="12" ry="14" fill="#06b6d4" opacity="0.35" />
            <ellipse cx="86" cy="62" rx="13" ry="16" fill="#f59e0b" opacity="0.45" />

            {/* Dotted Trail */}
            <polyline
              points={MAP_COORDS.map((c) => `${c.x},${c.y}`).join(' ')}
              fill="none"
              stroke="#fde047"
              strokeWidth="1.2"
              strokeDasharray="2.5 2"
              opacity="0.75"
            />
          </svg>

          {LEVELS.map((lvl, idx) => {
            const pos = MAP_COORDS[idx];
            const isUnlocked = unlockedLevels.includes(lvl.id);
            const isCompleted = completedLevels.includes(lvl.id);
            const isCurrent = currentLevel === lvl.id;

            return (
              <button
                key={lvl.id}
                type="button"
                disabled={!isUnlocked}
                onClick={() => {
                  onSelectLevel(lvl.id);
                  onClose();
                }}
                style={{
                  position: 'absolute',
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  transform: 'translate(-50%, -50%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.25rem',
                  background: 'transparent',
                  border: 'none',
                  cursor: isUnlocked ? 'pointer' : 'not-allowed',
                }}
              >
                <motion.div
                  animate={isCurrent ? { scale: [1, 1.15, 1] } : {}}
                  transition={{ duration: 1.6, repeat: Infinity }}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '999px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: isCurrent
                      ? 'linear-gradient(135deg, #fde047, #f59e0b)'
                      : isCompleted
                      ? 'linear-gradient(135deg, #34d399, #059669)'
                      : isUnlocked
                      ? 'linear-gradient(135deg, #22d3ee, #6366f1)'
                      : 'rgba(15, 23, 42, 0.85)',
                    border: '2px solid rgba(255,255,255,0.65)',
                    color: isCurrent || isCompleted ? '#0f172a' : '#f8fafc',
                    boxShadow: isCurrent
                      ? '0 0 22px rgba(251, 191, 36, 0.85)'
                      : '0 4px 12px rgba(0,0,0,0.45)',
                  }}
                >
                  {isCompleted ? (
                    <CheckCircle2 size={20} />
                  ) : !isUnlocked ? (
                    <Lock size={18} color="#94a3b8" />
                  ) : (
                    <MapPin size={20} />
                  )}
                </motion.div>
                <span
                  style={{
                    padding: '0.2rem 0.55rem',
                    borderRadius: '8px',
                    background: 'rgba(9, 6, 24, 0.85)',
                    border: '1px solid rgba(255,255,255,0.18)',
                    color: isUnlocked ? '#f8fafc' : '#94a3b8',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {lvl.id}. {lvl.title}
                </span>
              </button>
            );
          })}
        </div>

        <p style={{ marginTop: '0.9rem', fontSize: '0.86rem', color: '#cbd5e1', textAlign: 'center' }}>
          Click any unlocked location on the map to travel there. Locked levels require completing
          previous challenges first.
        </p>
      </motion.div>
    </div>
  );
}
