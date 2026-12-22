import React from 'react';
import { motion } from 'framer-motion';
import { X, Search, Lightbulb, Clock, Trophy, ShieldCheck } from 'lucide-react';

export default function HowToPlayModal({ onClose }) {
  const rules = [
    {
      icon: Search,
      color: '#22d3ee',
      title: '1. Explore & Collect Clues',
      desc: 'Search interactive scenes in each level to find hidden objects, inspect detective evidence, and collect key relics.',
    },
    {
      icon: ShieldCheck,
      color: '#c084fc',
      title: '2. Solve Puzzles to Unlock Levels',
      desc: 'Each level ends with a mystery, riddle, pattern, or digital puzzle. Solving it rewards a key item and a secret vault digit.',
    },
    {
      icon: Lightbulb,
      color: '#fde047',
      title: '3. Use Your 3 Hints Wisely',
      desc: 'You have 3 hints per game. Hints give tailored guidance for your current step, at a small -50 pts cost.',
    },
    {
      icon: Clock,
      color: '#f87171',
      title: '4. Beat the 15-Minute Timer',
      desc: 'Complete all 5 levels before the countdown reaches 00:00. Remaining seconds award a speed bonus!',
    },
    {
      icon: Trophy,
      color: '#34d399',
      title: '5. Crack the Final Vault',
      desc: 'In Level 5, combine the 4 secret digits collected across Levels 1–4 to unlock The Lost Digital Treasure.',
    },
  ];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'rgba(6, 4, 18, 0.84)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: 620,
          padding: '1.75rem',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.25rem',
          }}
        >
          <h2 className="font-display title-gradient" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
            How to Play
          </h2>
          <button type="button" className="btn-icon" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {rules.map((r) => {
            const Icon = r.icon;
            return (
              <div
                key={r.title}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.85rem',
                  padding: '0.85rem 1rem',
                  borderRadius: '14px',
                  background: 'rgba(15, 23, 42, 0.6)',
                  border: '1px solid rgba(168, 85, 247, 0.28)',
                }}
              >
                <div
                  style={{
                    padding: '0.5rem',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.06)',
                    color: r.color,
                    flexShrink: 0,
                  }}
                >
                  <Icon size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: '#f8fafc', fontSize: '0.96rem' }}>
                    {r.title}
                  </div>
                  <div style={{ color: '#cbd5e1', fontSize: '0.86rem', marginTop: '0.2rem', lineHeight: 1.5 }}>
                    {r.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: '1.4rem', textAlign: 'right' }}>
          <button type="button" className="btn-primary" onClick={onClose}>
            Got It!
          </button>
        </div>
      </motion.div>
    </div>
  );
}
