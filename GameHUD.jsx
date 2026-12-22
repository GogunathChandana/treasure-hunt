import React from 'react';
import {
  Clock,
  Trophy,
  Lightbulb,
  Map as MapIcon,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { LEVELS, MAX_HINTS } from '../data/gameData';

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function GameHUD({
  currentLevel,
  unlockedLevels,
  completedLevels,
  score,
  timeRemaining,
  hintsRemaining,
  isPaused,
  soundEnabled,
  onUseHint,
  onOpenMap,
  onTogglePause,
  onToggleSound,
  onRestart,
  onSelectLevel,
}) {
  const isLowTime = timeRemaining <= 120;

  return (
    <header
      className="glass-card"
      style={{
        padding: '0.9rem 1.2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.85rem',
      }}
    >
      {/* Top Row: Brand, Stats, Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        <div>
          <div
            className="font-display title-gradient"
            style={{ fontSize: '1.15rem', fontWeight: 800, letterSpacing: '0.04em' }}
          >
            THE LOST DIGITAL TREASURE
          </div>
          <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
            Level {currentLevel} of {LEVELS.length}:{' '}
            <span style={{ color: '#e2e8f0', fontWeight: 600 }}>
              {LEVELS[currentLevel - 1]?.title}
            </span>
          </div>
        </div>

        {/* Stats Badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.45rem 0.85rem',
              borderRadius: '12px',
              background: isLowTime ? 'rgba(239, 68, 68, 0.22)' : 'rgba(6, 182, 212, 0.16)',
              border: `1px solid ${isLowTime ? 'rgba(248, 113, 113, 0.65)' : 'rgba(34, 211, 238, 0.4)'}`,
              color: isLowTime ? '#fecaca' : '#67e8f9',
              fontWeight: 700,
              fontSize: '0.95rem',
            }}
            className="font-mono"
            title="Time Remaining"
          >
            <Clock size={16} />
            {formatTime(timeRemaining)}
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.45rem 0.85rem',
              borderRadius: '12px',
              background: 'rgba(251, 191, 36, 0.16)',
              border: '1px solid rgba(251, 191, 36, 0.45)',
              color: '#fde047',
              fontWeight: 700,
              fontSize: '0.95rem',
            }}
            title="Current Score"
          >
            <Trophy size={16} />
            {score} pts
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
          <button
            type="button"
            className="btn-icon"
            onClick={onUseHint}
            disabled={hintsRemaining <= 0 || isPaused}
            title="Use a Hint"
            style={{
              borderColor: hintsRemaining > 0 ? 'rgba(251, 191, 36, 0.5)' : undefined,
              color: hintsRemaining > 0 ? '#fde047' : '#94a3b8',
            }}
          >
            <Lightbulb size={16} />
            <span>
              Hint ({hintsRemaining}/{MAX_HINTS})
            </span>
          </button>

          <button type="button" className="btn-icon" onClick={onOpenMap} title="Open Treasure Map">
            <MapIcon size={16} color="#22d3ee" />
            <span>Map</span>
          </button>

          <button
            type="button"
            className="btn-icon"
            onClick={onTogglePause}
            title={isPaused ? 'Resume Game' : 'Pause Game'}
          >
            {isPaused ? <Play size={16} color="#34d399" /> : <Pause size={16} color="#c084fc" />}
            <span>{isPaused ? 'Resume' : 'Pause'}</span>
          </button>

          <button
            type="button"
            className="btn-icon"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound' : 'Unmute sound'}
            title={soundEnabled ? 'Sound On' : 'Sound Off'}
          >
            {soundEnabled ? <Volume2 size={16} color="#22d3ee" /> : <VolumeX size={16} color="#f87171" />}
          </button>

          <button
            type="button"
            className="btn-icon"
            onClick={onRestart}
            title="Restart Game"
            style={{ borderColor: 'rgba(248, 113, 113, 0.4)', color: '#fca5a5' }}
          >
            <RotateCcw size={16} />
            <span>Restart</span>
          </button>
        </div>
      </div>

      {/* Level Progress Indicator */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
          gap: '0.5rem',
        }}
      >
        {LEVELS.map((lvl) => {
          const isUnlocked = unlockedLevels.includes(lvl.id);
          const isCompleted = completedLevels.includes(lvl.id);
          const isCurrent = currentLevel === lvl.id;

          return (
            <button
              key={lvl.id}
              type="button"
              onClick={() => isUnlocked && onSelectLevel(lvl.id)}
              disabled={!isUnlocked}
              title={
                isUnlocked
                  ? `Level ${lvl.id}: ${lvl.title}`
                  : `Locked — Complete Level ${lvl.id - 1} first`
              }
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.35rem',
                padding: '0.45rem 0.5rem',
                borderRadius: '10px',
                border: isCurrent
                  ? '1.5px solid #fbbf24'
                  : isCompleted
                  ? '1px solid rgba(52, 211, 153, 0.55)'
                  : '1px solid rgba(148, 163, 184, 0.22)',
                background: isCurrent
                  ? 'linear-gradient(135deg, rgba(251, 191, 36, 0.22), rgba(168, 85, 247, 0.25))'
                  : isCompleted
                  ? 'rgba(16, 185, 129, 0.16)'
                  : 'rgba(15, 23, 42, 0.45)',
                color: isCurrent ? '#fde047' : isCompleted ? '#a7f3d0' : isUnlocked ? '#e2e8f0' : '#64748b',
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: isUnlocked ? 'pointer' : 'not-allowed',
                transition: 'all 0.2s ease',
              }}
            >
              {isCompleted ? (
                <CheckCircle2 size={14} />
              ) : !isUnlocked ? (
                <Lock size={13} />
              ) : (
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '999px',
                    background: isCurrent ? '#fbbf24' : '#22d3ee',
                  }}
                />
              )}
              <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                L{lvl.id}
              </span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
