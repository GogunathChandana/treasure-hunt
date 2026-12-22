import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lightbulb, Play, RotateCcw, HelpCircle, X } from 'lucide-react';
import {
  LEVELS,
  STORAGE_KEY,
  createInitialGameState,
} from './data/gameData';
import { sound } from './utils/sound';
import ParticlesBackground from './components/ParticlesBackground';
import WelcomeScreen from './components/WelcomeScreen';
import GameHUD from './components/GameHUD';
import InventoryPanel from './components/InventoryPanel';
import InteractiveMapModal from './components/InteractiveMapModal';
import HowToPlayModal from './components/HowToPlayModal';
import Level1Island from './components/levels/Level1Island';
import Level2Detective from './components/levels/Level2Detective';
import Level3Temple from './components/levels/Level3Temple';
import Level4DigitalLab from './components/levels/Level4DigitalLab';
import Level5Treasure from './components/levels/Level5Treasure';
import VictoryScreen from './components/VictoryScreen';
import GameOverScreen from './components/GameOverScreen';

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.levelProgress) return null;
    return parsed;
  } catch {
    return null;
  }
}

function getContextHint(gameState) {
  const { currentLevel, levelProgress } = gameState;
  const p = levelProgress[currentLevel] || {};
  switch (currentLevel) {
    case 1:
      if ((p.foundObjects || []).length < 4) {
        return 'Click all 4 glowing objects on the island (Map, Brass Key, Message Bottle, and Treasure Box).';
      }
      return 'Read the Message in a Bottle: "Count the SEVEN moons over Coral Bay." Enter 7 to unlock the box!';
    case 2:
      if ((p.inspectedClues || []).length < 4) {
        return 'Inspect all 4 items in the room: Books, Photographs, Notes, and the Magnifying Glass.';
      }
      return 'The harbor photo shows 3:00 AM and the torn memo mentions the Midnight Meridian route.';
    case 3:
      if (!p.riddleSolved) {
        return 'Stone Riddle Hint: What has cities, mountains, and water, yet is flat? Answer: MAP.';
      }
      return 'Number Pattern Hint: Each number increases by +2 (1, 3, 5, 7, ...). The next number is 9!';
    case 4:
      if (!p.binarySolved) {
        return 'Use the ASCII Binary Reference in the lab: K=01001011, E=01000101, Y=01011001 -> KEY.';
      }
      return 'Logic Hint: Binary 0101 equals 4 + 1 = 5. Enter 5 for the Vault Node!';
    case 5:
      return 'Combine your 4 collected digits from Levels 1 → 4 in order: 7 - 3 - 9 - 5 (7395).';
    default:
      return 'Explore the current scene and check your Vault Clues panel!';
  }
}

export default function App() {
  const [savedSnapshot, setSavedSnapshot] = useState(() => loadSavedState());
  const [gameState, setGameState] = useState(() => {
    const saved = loadSavedState();
    if (saved && saved.screen === 'playing') {
      return { ...saved, isPaused: false };
    }
    return createInitialGameState(saved?.soundEnabled ?? true);
  });

  const [showMap, setShowMap] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [activeHint, setActiveHint] = useState(null);

  // Sync sound manager
  useEffect(() => {
    sound.setEnabled(gameState.soundEnabled);
  }, [gameState.soundEnabled]);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
      setSavedSnapshot(gameState);
    } catch {
      // Ignore storage quota errors
    }
  }, [gameState]);

  // 15-minute Countdown Timer
  useEffect(() => {
    if (gameState.screen !== 'playing' || gameState.isPaused || showMap || showHowToPlay) {
      return undefined;
    }

    const timer = setInterval(() => {
      setGameState((prev) => {
        if (prev.timeRemaining <= 1) {
          sound.gameOver();
          return { ...prev, timeRemaining: 0, screen: 'gameover', isPaused: false };
        }
        return { ...prev, timeRemaining: prev.timeRemaining - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState.screen, gameState.isPaused, showMap, showHowToPlay]);

  const handleToggleSound = useCallback(() => {
    setGameState((prev) => {
      const next = !prev.soundEnabled;
      sound.setEnabled(next);
      if (next) sound.click();
      return { ...prev, soundEnabled: next };
    });
  }, []);

  const handleStartNewGame = useCallback(() => {
    sound.click();
    const fresh = createInitialGameState(gameState.soundEnabled);
    fresh.screen = 'playing';
    setActiveHint(null);
    setShowMap(false);
    setGameState(fresh);
  }, [gameState.soundEnabled]);

  const handleContinueGame = useCallback(() => {
    sound.click();
    if (savedSnapshot) {
      setGameState({ ...savedSnapshot, screen: 'playing', isPaused: false });
    }
  }, [savedSnapshot]);

  const handleRestartGame = useCallback(() => {
    sound.click();
    localStorage.removeItem(STORAGE_KEY);
    const fresh = createInitialGameState(gameState.soundEnabled);
    fresh.screen = 'playing';
    setActiveHint(null);
    setShowMap(false);
    setGameState(fresh);
  }, [gameState.soundEnabled]);

  const handleGoHome = useCallback(() => {
    sound.click();
    setGameState((prev) => ({ ...prev, screen: 'welcome', isPaused: false }));
  }, []);

  const handleSelectLevel = useCallback((levelId) => {
    setGameState((prev) => {
      if (!prev.unlockedLevels.includes(levelId)) return prev;
      sound.click();
      setActiveHint(null);
      return { ...prev, currentLevel: levelId };
    });
  }, []);

  const handleUseHint = useCallback(() => {
    if (gameState.hintsRemaining <= 0) return;
    sound.hint();
    const hintText = getContextHint(gameState);
    setActiveHint(hintText);
    setGameState((prev) => ({
      ...prev,
      hintsRemaining: Math.max(0, prev.hintsRemaining - 1),
      score: Math.max(0, prev.score - 50),
    }));
  }, [gameState]);

  const handleWrongAttempt = useCallback(() => {
    sound.error();
    setGameState((prev) => ({
      ...prev,
      score: Math.max(0, prev.score - 25),
      wrongAttempts: prev.wrongAttempts + 1,
    }));
  }, []);

  // Level 1: Find hidden object
  const handleFindObject = useCallback((objectId, item) => {
    sound.collect();
    setGameState((prev) => {
      const l1 = prev.levelProgress[1];
      if (l1.foundObjects.includes(objectId)) return prev;
      const alreadyHasItem = prev.inventory.some((i) => i.id === item.id);
      return {
        ...prev,
        score: prev.score + 50,
        inventory: alreadyHasItem ? prev.inventory : [...prev.inventory, item],
        levelProgress: {
          ...prev.levelProgress,
          1: { ...l1, foundObjects: [...l1.foundObjects, objectId] },
        },
      };
    });
  }, []);

  // Level 2: Inspect detective clue
  const handleInspectClue = useCallback((clueId) => {
    sound.collect();
    setGameState((prev) => {
      const l2 = prev.levelProgress[2];
      if (l2.inspectedClues.includes(clueId)) return prev;
      return {
        ...prev,
        score: prev.score + 50,
        levelProgress: {
          ...prev.levelProgress,
          2: { ...l2, inspectedClues: [...l2.inspectedClues, clueId] },
        },
      };
    });
  }, []);

  // Level 3 & 4: Multi-step sub-puzzle completion
  const handleSolveStep = useCallback((levelId, stepKey) => {
    sound.success();
    setGameState((prev) => ({
      ...prev,
      score: prev.score + 150,
      levelProgress: {
        ...prev.levelProgress,
        [levelId]: {
          ...prev.levelProgress[levelId],
          [stepKey]: true,
        },
      },
    }));
  }, []);

  // Complete a level (1..4), award relic + clue, unlock next level
  const handleCompleteLevel = useCallback((levelId, extraAnswer = null) => {
    sound.levelUnlock();
    const levelDef = LEVELS.find((l) => l.id === levelId);
    setActiveHint(null);

    setGameState((prev) => {
      const alreadyCompleted = prev.completedLevels.includes(levelId);
      const nextLevelId = Math.min(5, levelId + 1);
      const unlocked = prev.unlockedLevels.includes(nextLevelId)
        ? prev.unlockedLevels
        : [...prev.unlockedLevels, nextLevelId];
      const completed = alreadyCompleted ? prev.completedLevels : [...prev.completedLevels, levelId];

      const hasReward = prev.inventory.some((i) => i.id === levelDef.rewardItem.id);
      const hasClue = prev.clues.some((c) => c.level === levelId);

      return {
        ...prev,
        score: alreadyCompleted ? prev.score : prev.score + 300,
        unlockedLevels: unlocked,
        completedLevels: completed,
        inventory: hasReward ? prev.inventory : [...prev.inventory, levelDef.rewardItem],
        clues: hasClue ? prev.clues : [...prev.clues, levelDef.clue],
        levelProgress: {
          ...prev.levelProgress,
          [levelId]: {
            ...prev.levelProgress[levelId],
            solved: true,
            ...(extraAnswer !== null ? { selectedAnswer: extraAnswer } : {}),
          },
        },
      };
    });
  }, []);

  // Complete Level 5 -> Victory!
  const handleCompleteGame = useCallback(() => {
    sound.victory();
    const finalRelic = LEVELS[4].rewardItem;
    setGameState((prev) => {
      const hasRelic = prev.inventory.some((i) => i.id === finalRelic.id);
      return {
        ...prev,
        screen: 'victory',
        score: prev.score + 500,
        completedLevels: prev.completedLevels.includes(5)
          ? prev.completedLevels
          : [...prev.completedLevels, 5],
        inventory: hasRelic ? prev.inventory : [...prev.inventory, finalRelic],
        levelProgress: {
          ...prev.levelProgress,
          5: { chestUnlocked: true, solved: true },
        },
      };
    });
  }, []);

  const hasSavedInProgress =
    savedSnapshot &&
    savedSnapshot.screen === 'playing' &&
    savedSnapshot.timeRemaining > 0 &&
    (savedSnapshot.currentLevel > 1 || savedSnapshot.score > 0);

  return (
    <div className="app-shell">
      <ParticlesBackground />

      {gameState.screen === 'welcome' && (
        <WelcomeScreen
          onStartNew={handleStartNewGame}
          onContinue={handleContinueGame}
          hasSavedGame={Boolean(hasSavedInProgress)}
          savedLevel={savedSnapshot?.currentLevel ?? 1}
          onOpenHowToPlay={() => {
            sound.click();
            setShowHowToPlay(true);
          }}
          soundEnabled={gameState.soundEnabled}
          onToggleSound={handleToggleSound}
        />
      )}

      {gameState.screen === 'playing' && (
        <div className="game-container">
          <GameHUD
            currentLevel={gameState.currentLevel}
            unlockedLevels={gameState.unlockedLevels}
            completedLevels={gameState.completedLevels}
            score={gameState.score}
            timeRemaining={gameState.timeRemaining}
            hintsRemaining={gameState.hintsRemaining}
            isPaused={gameState.isPaused}
            soundEnabled={gameState.soundEnabled}
            onUseHint={handleUseHint}
            onOpenMap={() => {
              sound.click();
              setShowMap(true);
            }}
            onTogglePause={() => {
              sound.click();
              setGameState((prev) => ({ ...prev, isPaused: !prev.isPaused }));
            }}
            onToggleSound={handleToggleSound}
            onRestart={handleRestartGame}
            onSelectLevel={handleSelectLevel}
          />

          {/* Active Hint Banner */}
          <AnimatePresence>
            {activeHint && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  padding: '0.85rem 1.15rem',
                  borderRadius: '14px',
                  background: 'rgba(251, 191, 36, 0.16)',
                  border: '1px solid rgba(251, 191, 36, 0.55)',
                  color: '#fef08a',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.92rem', fontWeight: 600 }}>
                  <Lightbulb size={19} color="#fde047" style={{ flexShrink: 0 }} />
                  <span>
                    <strong>Hint:</strong> {activeHint}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveHint(null)}
                  style={{ background: 'transparent', border: 'none', color: '#fde047', cursor: 'pointer' }}
                  aria-label="Dismiss hint"
                >
                  <X size={17} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Level + Inventory Grid */}
          <div className="level-grid">
            <AnimatePresence mode="wait">
              <motion.main
                key={gameState.currentLevel}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.28 }}
              >
                {gameState.currentLevel === 1 && (
                  <Level1Island
                    progress={gameState.levelProgress[1]}
                    onFindObject={handleFindObject}
                    onCompleteLevel={(lvl) => handleCompleteLevel(lvl)}
                    onWrongAttempt={handleWrongAttempt}
                    onNextLevel={() => handleSelectLevel(2)}
                  />
                )}
                {gameState.currentLevel === 2 && (
                  <Level2Detective
                    progress={gameState.levelProgress[2]}
                    onInspectClue={handleInspectClue}
                    onCompleteLevel={(lvl, ans) => handleCompleteLevel(lvl, ans)}
                    onWrongAttempt={handleWrongAttempt}
                    onNextLevel={() => handleSelectLevel(3)}
                  />
                )}
                {gameState.currentLevel === 3 && (
                  <Level3Temple
                    progress={gameState.levelProgress[3]}
                    onSolveStep={(stepKey) => handleSolveStep(3, stepKey)}
                    onCompleteLevel={(lvl) => handleCompleteLevel(lvl)}
                    onWrongAttempt={handleWrongAttempt}
                    onNextLevel={() => handleSelectLevel(4)}
                  />
                )}
                {gameState.currentLevel === 4 && (
                  <Level4DigitalLab
                    progress={gameState.levelProgress[4]}
                    onSolveStep={(stepKey) => handleSolveStep(4, stepKey)}
                    onCompleteLevel={(lvl) => handleCompleteLevel(lvl)}
                    onWrongAttempt={handleWrongAttempt}
                    onNextLevel={() => handleSelectLevel(5)}
                  />
                )}
                {gameState.currentLevel === 5 && (
                  <Level5Treasure
                    clues={gameState.clues}
                    inventory={gameState.inventory}
                    onCompleteGame={handleCompleteGame}
                    onWrongAttempt={handleWrongAttempt}
                  />
                )}
              </motion.main>
            </AnimatePresence>

            <InventoryPanel inventory={gameState.inventory} clues={gameState.clues} />
          </div>
        </div>
      )}

      {gameState.screen === 'victory' && (
        <VictoryScreen
          score={gameState.score}
          timeRemaining={gameState.timeRemaining}
          hintsRemaining={gameState.hintsRemaining}
          onRestart={handleRestartGame}
          onGoHome={handleGoHome}
        />
      )}

      {gameState.screen === 'gameover' && (
        <GameOverScreen
          score={gameState.score}
          currentLevel={gameState.currentLevel}
          onRestart={handleRestartGame}
          onGoHome={handleGoHome}
        />
      )}

      {/* Pause Overlay */}
      {gameState.screen === 'playing' && gameState.isPaused && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 55,
            background: 'rgba(6, 4, 18, 0.85)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            className="gold-card"
            style={{
              maxWidth: 420,
              width: '100%',
              padding: '2rem',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            <h2 className="font-display title-gradient" style={{ fontSize: '1.75rem', fontWeight: 800 }}>
              Game Paused
            </h2>
            <p style={{ color: '#cbd5e1', fontSize: '0.94rem' }}>
              Your countdown timer is paused. Resume whenever you’re ready!
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                sound.click();
                setGameState((prev) => ({ ...prev, isPaused: false }));
              }}
            >
              <Play size={18} fill="currentColor" />
              Resume Game
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                sound.click();
                setShowHowToPlay(true);
              }}
            >
              <HelpCircle size={18} />
              How to Play
            </button>
            <button type="button" className="btn-secondary" onClick={handleRestartGame}>
              <RotateCcw size={18} />
              Restart Game
            </button>
          </motion.div>
        </div>
      )}

      {/* Interactive Map Modal */}
      {showMap && (
        <InteractiveMapModal
          currentLevel={gameState.currentLevel}
          unlockedLevels={gameState.unlockedLevels}
          completedLevels={gameState.completedLevels}
          onSelectLevel={handleSelectLevel}
          onClose={() => setShowMap(false)}
        />
      )}

      {/* How to Play Modal */}
      {showHowToPlay && <HowToPlayModal onClose={() => setShowHowToPlay(false)} />}
    </div>
  );
}
