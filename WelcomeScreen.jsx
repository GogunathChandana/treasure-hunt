import React from 'react';
import { motion } from 'framer-motion';
import { Play, HelpCircle, Volume2, VolumeX, Sparkles, Compass, RotateCcw } from 'lucide-react';

export default function WelcomeScreen({
  onStartNew,
  onContinue,
  hasSavedGame,
  savedLevel,
  onOpenHowToPlay,
  soundEnabled,
  onToggleSound,
}) {
  return (
    <div
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1.25rem',
        overflow: 'hidden',
      }}
    >
      {/* Colorful Treasure Island SVG Backdrop */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#140736" />
            <stop offset="45%" stopColor="#2e1065" />
            <stop offset="75%" stopColor="#0e7490" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>
          <radialGradient id="sunGlow" cx="50%" cy="42%" r="36%">
            <stop offset="0%" stopColor="#fde047" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="oceanGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0891b2" />
            <stop offset="50%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>
          <linearGradient id="sandGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#skyGrad)" />
        <circle cx="720" cy="390" r="320" fill="url(#sunGlow)" />
        <circle cx="720" cy="390" r="85" fill="#fde047" opacity="0.85" />

        {/* Distant Mountains */}
        <path d="M0 560 L220 430 L420 540 L640 410 L860 540 L1100 420 L1440 560 L1440 620 L0 620 Z" fill="#1e1b4b" opacity="0.7" />

        {/* Ocean */}
        <rect x="0" y="560" width="1440" height="340" fill="url(#oceanGrad)" />
        <path d="M0 590 Q180 570 360 590 T720 590 T1080 590 T1440 590" stroke="#22d3ee" strokeWidth="3" fill="none" opacity="0.45" />
        <path d="M0 640 Q200 620 400 640 T800 640 T1200 640 T1440 640" stroke="#67e8f9" strokeWidth="2" fill="none" opacity="0.3" />

        {/* Treasure Island */}
        <path d="M220 770 Q720 620 1220 770 Q1320 830 1440 900 L0 900 Q120 830 220 770 Z" fill="url(#sandGrad)" />

        {/* Left Palm Tree */}
        <path d="M230 760 Q255 610 210 500" stroke="#78350f" strokeWidth="18" strokeLinecap="round" fill="none" />
        <path d="M210 500 Q130 470 95 520 Q160 510 210 500 Z" fill="#10b981" />
        <path d="M210 500 Q150 425 100 445 Q165 465 210 500 Z" fill="#059669" />
        <path d="M210 500 Q275 430 325 465 Q265 475 210 500 Z" fill="#10b981" />
        <path d="M210 500 Q290 505 315 555 Q255 525 210 500 Z" fill="#047857" />

        {/* Right Palm Tree */}
        <path d="M1210 770 Q1185 620 1230 515" stroke="#78350f" strokeWidth="18" strokeLinecap="round" fill="none" />
        <path d="M1230 515 Q1310 485 1345 535 Q1280 525 1230 515 Z" fill="#10b981" />
        <path d="M1230 515 Q1290 440 1340 460 Q1275 480 1230 515 Z" fill="#059669" />
        <path d="M1230 515 Q1165 445 1115 480 Q1175 490 1230 515 Z" fill="#10b981" />
        <path d="M1230 515 Q1150 520 1125 570 Q1185 540 1230 515 Z" fill="#047857" />
      </svg>

      {/* Top Sound Button */}
      <div style={{ position: 'fixed', top: '1.25rem', right: '1.25rem', zIndex: 10 }}>
        <button
          type="button"
          className="btn-icon"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Turn Sound Off' : 'Turn Sound On'}
        >
          {soundEnabled ? <Volume2 size={18} color="#22d3ee" /> : <VolumeX size={18} color="#f87171" />}
          <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
        </button>
      </div>

      {/* Main Welcome Card */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="gold-card"
        style={{
          position: 'relative',
          zIndex: 5,
          maxWidth: 700,
          width: '100%',
          padding: '2.5rem 2rem',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.35rem',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 1rem',
            borderRadius: '999px',
            background: 'rgba(6, 182, 212, 0.16)',
            border: '1px solid rgba(34, 211, 238, 0.4)',
            color: '#67e8f9',
            fontSize: '0.82rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          <Compass size={15} />
          5-Level Adventure • Detective • Cyber Mystery
        </div>

        {/* Animated Treasure Chest */}
        <motion.div
          className="float-slow treasure-glow"
          whileHover={{ scale: 1.08, rotate: [-1, 2, -1, 0] }}
          transition={{ duration: 0.4 }}
          style={{ width: 148, height: 122, cursor: 'pointer' }}
        >
          <svg viewBox="0 0 160 130" width="100%" height="100%">
            <defs>
              <linearGradient id="chestWood" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#92400e" />
                <stop offset="100%" stopColor="#451a03" />
              </linearGradient>
              <linearGradient id="chestGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
            </defs>
            {/* Glow aura */}
            <ellipse cx="80" cy="112" rx="62" ry="11" fill="#fbbf24" opacity="0.25" />
            {/* Chest Base */}
            <rect x="24" y="56" width="112" height="56" rx="10" fill="url(#chestWood)" stroke="url(#chestGold)" strokeWidth="4" />
            {/* Chest Lid */}
            <motion.g
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path d="M22 56 Q22 22 80 22 Q138 22 138 56 Z" fill="url(#chestWood)" stroke="url(#chestGold)" strokeWidth="4" />
              {/* Gold Bands */}
              <rect x="44" y="24" width="10" height="32" fill="url(#chestGold)" />
              <rect x="106" y="24" width="10" height="32" fill="url(#chestGold)" />
              {/* Glowing Crack */}
              <rect x="28" y="53" width="104" height="5" rx="2" fill="#22d3ee" opacity="0.9" />
            </motion.g>
            {/* Base Gold Bands */}
            <rect x="44" y="58" width="10" height="52" fill="url(#chestGold)" />
            <rect x="106" y="58" width="10" height="52" fill="url(#chestGold)" />
            {/* Lock Plate */}
            <rect x="68" y="48" width="24" height="28" rx="6" fill="url(#chestGold)" stroke="#78350f" strokeWidth="2" />
            <circle cx="80" cy="60" r="4" fill="#1e1b4b" />
            <path d="M78 62 L82 62 L83 70 L77 70 Z" fill="#1e1b4b" />
            {/* Sparkles */}
            <circle cx="32" cy="18" r="3" fill="#fde047" />
            <circle cx="132" cy="22" r="3.5" fill="#22d3ee" />
            <circle cx="80" cy="10" r="2.5" fill="#c084fc" />
          </svg>
        </motion.div>

        <div>
          <h1
            className="font-display title-gradient"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.15rem)',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '0.03em',
            }}
          >
            THE LOST DIGITAL TREASURE
          </h1>
          <p
            style={{
              marginTop: '0.75rem',
              color: '#cbd5e1',
              fontSize: '1.02rem',
              lineHeight: 1.6,
              maxWidth: 540,
              marginInline: 'auto',
            }}
          >
            Explore forgotten islands, crack detective mysteries, decode ancient temple glyphs, and
            breach a quantum vault before the 15-minute countdown expires!
          </p>
        </div>

        {/* Action Buttons */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.9rem',
            justifyContent: 'center',
            marginTop: '0.4rem',
          }}
        >
          {hasSavedGame ? (
            <>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                className="btn-primary"
                onClick={onContinue}
              >
                <Play size={19} fill="currentColor" />
                Continue (Level {savedLevel})
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                className="btn-secondary"
                onClick={onStartNew}
              >
                <RotateCcw size={18} />
                New Game
              </motion.button>
            </>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              className="btn-primary"
              style={{ padding: '0.95rem 2.3rem', fontSize: '1.08rem' }}
              onClick={onStartNew}
            >
              <Play size={20} fill="currentColor" />
              Play Game
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            className="btn-secondary"
            onClick={onOpenHowToPlay}
          >
            <HelpCircle size={18} />
            How to Play
          </motion.button>
        </div>

        {/* Feature Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.6rem',
            justifyContent: 'center',
            marginTop: '0.35rem',
            fontSize: '0.82rem',
            color: '#94a3b8',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            <Sparkles size={14} color="#fbbf24" /> 5 Interactive Levels
          </span>
          <span>•</span>
          <span>3 Hints Per Game</span>
          <span>•</span>
          <span>15-Min Countdown</span>
          <span>•</span>
          <span>Auto-Saved Progress</span>
        </div>
      </motion.div>
    </div>
  );
}
