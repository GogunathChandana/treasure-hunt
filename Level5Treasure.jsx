import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gem, LockOpen, Sparkles, ShieldCheck } from 'lucide-react';

export default function Level5Treasure({
  clues,
  inventory,
  onCompleteGame,
  onWrongAttempt,
}) {
  const [vaultCode, setVaultCode] = useState('');
  const [feedback, setFeedback] = useState(null);

  const requiredIds = ['map_fragment_1', 'detective_seal', 'temple_key', 'access_card'];
  const hasAllRelics = requiredIds.every((id) => inventory.some((item) => item.id === id));

  const handleUnlock = (e) => {
    e.preventDefault();
    if (!hasAllRelics) {
      setFeedback({
        type: 'error',
        text: 'You must collect all 4 key relics from Levels 1–4 before opening the final chest!',
      });
      return;
    }

    if (vaultCode.trim() === '7395') {
      setFeedback({
        type: 'success',
        text: 'VAULT UNLOCKED! The Lost Digital Treasure is yours!',
      });
      onCompleteGame();
    } else {
      onWrongAttempt();
      setFeedback({
        type: 'error',
        text: 'Incorrect Vault Code! Combine the 4 digits from Levels 1 → 4 in order.',
      });
    }
  };

  return (
    <div className="gold-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
      <div>
        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#fde047', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Level 5 • Grand Finale
        </span>
        <h2 className="font-display title-gradient" style={{ fontSize: '1.65rem', fontWeight: 800 }}>
          The Hidden Treasure
        </h2>
        <p style={{ color: '#cbd5e1', fontSize: '0.94rem', marginTop: '0.35rem', lineHeight: 1.55 }}>
          You have reached the Chamber of Eternity! Combine the 4 secret digits from your previous
          levels to unlock the Digital Treasure Chest.
        </p>
      </div>

      {/* Magical Treasure Room Chest Visual */}
      <div
        className="scene-canvas"
        style={{
          padding: '1.5rem',
          background: 'radial-gradient(circle at 50% 35%, rgba(168, 85, 247, 0.35), rgba(15, 23, 42, 0.92))',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem',
        }}
      >
        <motion.div
          animate={{ y: [0, -7, 0], scale: [1, 1.03, 1] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="treasure-glow"
          style={{
            width: 86,
            height: 86,
            borderRadius: '24px',
            background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.25), rgba(34, 211, 238, 0.25))',
            border: '2px solid rgba(251, 191, 36, 0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fde047',
          }}
        >
          <Gem size={44} />
        </motion.div>

        {/* Clue Synthesis Grid */}
        <div
          style={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: '0.65rem',
          }}
        >
          {[1, 2, 3, 4].map((lvlNum) => {
            const foundClue = clues.find((c) => c.level === lvlNum);
            return (
              <div
                key={lvlNum}
                style={{
                  padding: '0.7rem 0.5rem',
                  borderRadius: '12px',
                  background: 'rgba(15, 10, 35, 0.8)',
                  border: '1px solid rgba(251, 191, 36, 0.4)',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 700 }}>
                  LEVEL {lvlNum}
                </div>
                <div
                  className="font-mono"
                  style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fde047', marginTop: '0.2rem' }}
                >
                  {foundClue ? foundClue.codeDigit : '?'}
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            fontSize: '0.84rem',
            color: hasAllRelics ? '#a7f3d0' : '#fca5a5',
            fontWeight: 600,
          }}
        >
          <ShieldCheck size={17} />
          {hasAllRelics
            ? 'All 4 Key Relics verified: Map Fragment, Seal, Temple Key, Access Card'
            : 'Missing required relics from earlier levels'}
        </div>
      </div>

      {feedback && (
        <div className={`feedback-banner feedback-${feedback.type}`}>
          <Sparkles size={17} style={{ flexShrink: 0 }} />
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Final Secret Code Form */}
      <form
        onSubmit={handleUnlock}
        style={{
          padding: '1.1rem',
          borderRadius: '14px',
          background: 'rgba(15, 23, 42, 0.72)',
          border: '1px solid rgba(251, 191, 36, 0.45)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.8rem',
        }}
      >
        <label htmlFor="final-vault-code" style={{ fontWeight: 700, color: '#fde047', fontSize: '0.96rem' }}>
          Enter the 4-Digit Master Vault Code:
        </label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <input
            id="final-vault-code"
            type="text"
            maxLength={4}
            className="game-input font-mono"
            style={{ flex: 1, minWidth: 180, fontSize: '1.25rem', letterSpacing: '0.25em', textAlign: 'center' }}
            placeholder="• • • •"
            value={vaultCode}
            onChange={(e) => setVaultCode(e.target.value)}
          />
          <button type="submit" className="btn-primary">
            <LockOpen size={18} />
            Unlock Treasure Chest
          </button>
        </div>
      </form>
    </div>
  );
}
