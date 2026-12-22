import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Map, KeyRound, Wine, Package, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';

const HIDDEN_OBJECTS = [
  {
    id: 'map',
    name: 'Tattered Map',
    icon: Map,
    pos: { left: '16%', top: '64%' },
    item: {
      id: 'island_map',
      name: 'Tattered Island Map',
      icon: 'Map',
      description: 'Marks a buried treasure box near the shipwreck.',
    },
    message: 'You found a Tattered Island Map! It points toward a buried box near the cove.',
  },
  {
    id: 'key',
    name: 'Brass Key',
    icon: KeyRound,
    pos: { left: '76%', top: '68%' },
    item: {
      id: 'brass_key',
      name: 'Rusty Brass Key',
      icon: 'KeyRound',
      description: 'An old pirate key that fits a small barnacled chest.',
    },
    message: 'You uncovered a Rusty Brass Key gleaming in the sand!',
  },
  {
    id: 'bottle',
    name: 'Message Bottle',
    icon: Wine,
    pos: { left: '43%', top: '52%' },
    item: {
      id: 'message_bottle',
      name: 'Message in a Bottle',
      icon: 'Wine',
      description: 'Note reads: "Count the SEVEN moons over Coral Bay to open the box."',
    },
    message: 'Message in a Bottle: "Count the SEVEN moons over Coral Bay to open the box."',
  },
  {
    id: 'box',
    name: 'Treasure Box',
    icon: Package,
    pos: { left: '62%', top: '44%' },
    item: {
      id: 'treasure_box',
      name: 'Barnacled Treasure Box',
      icon: 'Package',
      description: 'A sturdy iron-bound box waiting to be unlocked.',
    },
    message: 'You found the Barnacled Treasure Box! Now unlock it below using your clues.',
  },
];

export default function Level1Island({
  progress,
  onFindObject,
  onCompleteLevel,
  onWrongAttempt,
  onNextLevel,
}) {
  const [codeInput, setCodeInput] = useState('');
  const [feedback, setFeedback] = useState(null);

  const foundObjects = progress.foundObjects || [];
  const allFound = HIDDEN_OBJECTS.every((obj) => foundObjects.includes(obj.id));

  const handleObjectClick = (obj) => {
    if (foundObjects.includes(obj.id)) {
      setFeedback({ type: 'info', text: `${obj.name}: ${obj.message}` });
      return;
    }
    onFindObject(obj.id, obj.item);
    setFeedback({ type: 'success', text: obj.message });
  };

  const handleUnlockSubmit = (e) => {
    e.preventDefault();
    if (!allFound) {
      setFeedback({
        type: 'error',
        text: 'Find all 4 hidden objects on the island before unlocking the Treasure Box!',
      });
      return;
    }
    const cleaned = codeInput.trim().toLowerCase();
    if (cleaned === '7' || cleaned === 'seven') {
      setFeedback({
        type: 'success',
        text: 'The Treasure Box clicks open! You obtained Map Fragment #1 and Vault Digit 7!',
      });
      onCompleteLevel(1);
    } else {
      onWrongAttempt();
      setFeedback({
        type: 'error',
        text: 'That is not the right number. Re-read the Message in a Bottle clue!',
      });
    }
  };

  return (
    <div className="glass-card" style={{ padding: '1.35rem', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#22d3ee', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Level 1 • Hidden Object Exploration
          </span>
          <h2 className="font-display" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fde047' }}>
            The Forgotten Island
          </h2>
        </div>
        <div
          style={{
            padding: '0.4rem 0.85rem',
            borderRadius: '999px',
            background: allFound ? 'rgba(16, 185, 129, 0.2)' : 'rgba(251, 191, 36, 0.16)',
            border: `1px solid ${allFound ? '#34d399' : '#fbbf24'}`,
            fontSize: '0.84rem',
            fontWeight: 700,
            color: allFound ? '#a7f3d0' : '#fde047',
          }}
        >
          Found: {foundObjects.length} / {HIDDEN_OBJECTS.length}
        </div>
      </div>

      <p style={{ color: '#cbd5e1', fontSize: '0.94rem', lineHeight: 1.55 }}>
        Search Coral Bay for 4 hidden objects: the <strong>Map</strong>, <strong>Brass Key</strong>,{' '}
        <strong>Message Bottle</strong>, and <strong>Treasure Box</strong>. Then use the clue to claim the first Map Fragment!
      </p>

      {/* Interactive Island Scene */}
      <div className="scene-canvas" style={{ height: 340 }}>
        <svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%', display: 'block' }}>
          <defs>
            <linearGradient id="l1Sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="55%" stopColor="#4c1d95" />
              <stop offset="100%" stopColor="#0e7490" />
            </linearGradient>
            <linearGradient id="l1Sea" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
            <linearGradient id="l1Sand" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fcd34d" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
          </defs>
          <rect width="800" height="380" fill="url(#l1Sky)" />
          {/* 7 glowing moons hint in the sky */}
          {[140, 210, 280, 350, 420, 490, 560].map((cx, i) => (
            <circle key={i} cx={cx} cy={54 + (i % 2) * 14} r={i === 3 ? 16 : 9} fill="#fde047" opacity={0.85} />
          ))}
          {/* Ocean */}
          <rect x="0" y="170" width="800" height="210" fill="url(#l1Sea)" />
          {/* Shipwreck silhouette */}
          <path d="M520 195 L635 195 L615 230 L535 230 Z" fill="#451a03" />
          <line x1="575" y1="130" x2="575" y2="195" stroke="#78350f" strokeWidth="6" />
          <path d="M578 135 L620 165 L578 180 Z" fill="#e2e8f0" opacity="0.7" />
          {/* Sandy Island Shore */}
          <path d="M0 265 Q240 205 460 250 T800 245 L800 380 L0 380 Z" fill="url(#l1Sand)" />
          {/* Palm Tree */}
          <path d="M110 315 Q125 220 95 145" stroke="#78350f" strokeWidth="13" strokeLinecap="round" fill="none" />
          <path d="M95 145 Q40 130 25 165 Q65 155 95 145 Z" fill="#10b981" />
          <path d="M95 145 Q150 120 175 155 Q135 150 95 145 Z" fill="#059669" />
          <path d="M95 145 Q75 95 125 100 Q110 125 95 145 Z" fill="#34d399" />
        </svg>

        {HIDDEN_OBJECTS.map((obj) => {
          const Icon = obj.icon;
          const isFound = foundObjects.includes(obj.id);
          return (
            <motion.button
              key={obj.id}
              type="button"
              onClick={() => handleObjectClick(obj)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.94 }}
              className={`hotspot-btn ${isFound ? 'found' : ''}`}
              style={{ left: obj.pos.left, top: obj.pos.top }}
            >
              <Icon size={20} />
              <span style={{ fontSize: '0.74rem', fontWeight: 700 }}>
                {isFound ? `✓ ${obj.name}` : obj.name}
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

      {/* Unlock Treasure Box Form */}
      {!progress.solved ? (
        <form
          onSubmit={handleUnlockSubmit}
          style={{
            padding: '1rem 1.15rem',
            borderRadius: '14px',
            background: 'rgba(15, 23, 42, 0.65)',
            border: '1px solid rgba(251, 191, 36, 0.35)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
          }}
        >
          <div style={{ fontWeight: 700, color: '#fde047', fontSize: '0.96rem' }}>
            Unlock the Barnacled Treasure Box
          </div>
          <p style={{ fontSize: '0.86rem', color: '#cbd5e1' }}>
            How many moons shine above Coral Bay in the bottle’s riddle? Enter the number to claim your Map Fragment:
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <input
              type="text"
              className="game-input"
              style={{ flex: 1, minWidth: 180 }}
              placeholder="Enter number (e.g. 7)"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
            />
            <button type="submit" className="btn-primary">
              Unlock Box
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
            <span>Level 1 Complete! Map Fragment #1 (Digit: 7) added to Inventory.</span>
          </div>
          <button type="button" className="btn-primary" onClick={onNextLevel}>
            Next: Detective’s Mystery <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
