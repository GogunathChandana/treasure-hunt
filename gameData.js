export const TOTAL_GAME_SECONDS = 15 * 60; // 15 minutes
export const MAX_HINTS = 3;
export const STORAGE_KEY = 'lost_digital_treasure_save_v1';

export const LEVELS = [
  {
    id: 1,
    title: 'The Forgotten Island',
    subtitle: 'Beach & Shipwreck Cove',
    description:
      'Search the shores of Coral Bay to uncover hidden relics and unlock the first Treasure Map Fragment.',
    rewardItem: {
      id: 'map_fragment_1',
      name: 'Map Fragment #1',
      icon: 'Map',
      description: 'Torn parchment bearing the first vault digit: 7 ("Seven moons over Coral Bay").',
    },
    clue: {
      level: 1,
      codeDigit: '7',
      label: 'Coral Bay Cipher',
      detail: 'Seven moons rise over Coral Bay — Digit 1 is 7.',
    },
  },
  {
    id: 2,
    title: "The Detective's Mystery",
    subtitle: 'Inspector Vance’s Study',
    description:
      'Examine books, photographs, and secret notes with your magnifying glass to solve the theft mystery.',
    rewardItem: {
      id: 'detective_seal',
      name: "Detective's Seal",
      icon: 'Search',
      description: 'Official brass seal stamped with Case #3 — the second vault digit: 3.',
    },
    clue: {
      level: 2,
      codeDigit: '3',
      label: 'Case File #3',
      detail: 'The Midnight Meridian heist happened at 3 AM — Digit 2 is 3.',
    },
  },
  {
    id: 3,
    title: 'The Ancient Temple',
    subtitle: 'Sanctum of Glyphs',
    description:
      'Decode ancient stone riddles and unlock the sacred number-pattern seal to claim the Temple Key.',
    rewardItem: {
      id: 'temple_key',
      name: 'Temple Key',
      icon: 'KeyRound',
      description: 'Ornate turquoise key carved with the 9th Pillar glyph — third vault digit: 9.',
    },
    clue: {
      level: 3,
      codeDigit: '9',
      label: 'Solstice Pillar',
      detail: 'Nine stars align above the Temple Altar — Digit 3 is 9.',
    },
  },
  {
    id: 4,
    title: 'The Digital Secret',
    subtitle: 'Quantum Cyber Lab',
    description:
      'Crack binary transmissions and logic-gate passwords in the futuristic lab to earn the Digital Access Card.',
    rewardItem: {
      id: 'access_card',
      name: 'Digital Access Card',
      icon: 'CreditCard',
      description: 'Encrypted holo-card granting access to Vault Node 5 — fourth vault digit: 5.',
    },
    clue: {
      level: 4,
      codeDigit: '5',
      label: 'Vault Node 5',
      detail: 'Quantum server routes to Node 5 — Digit 4 is 5.',
    },
  },
  {
    id: 5,
    title: 'The Hidden Treasure',
    subtitle: 'Chamber of Eternity',
    description:
      'Combine every clue from your journey to enter the final secret code and open the Digital Treasure Chest.',
    rewardItem: {
      id: 'lost_treasure',
      name: 'The Lost Digital Treasure',
      icon: 'Gem',
      description: 'The legendary Crown of Light & Data, restored at last!',
    },
    clue: {
      level: 5,
      codeDigit: '7395',
      label: 'Master Vault Code',
      detail: 'Combine Digits 1 → 4: 7 - 3 - 9 - 5.',
    },
  },
];

export const INITIAL_LEVEL_PROGRESS = {
  1: { foundObjects: [], boxOpened: false, solved: false },
  2: { inspectedClues: [], selectedAnswer: null, solved: false },
  3: { riddleSolved: false, patternSolved: false, solved: false },
  4: { binarySolved: false, logicSolved: false, solved: false },
  5: { chestUnlocked: false, solved: false },
};

export function createInitialGameState(soundEnabled = true) {
  return {
    screen: 'welcome', // 'welcome' | 'playing' | 'victory' | 'gameover'
    currentLevel: 1,
    unlockedLevels: [1],
    completedLevels: [],
    inventory: [],
    clues: [],
    levelProgress: JSON.parse(JSON.stringify(INITIAL_LEVEL_PROGRESS)),
    score: 0,
    timeRemaining: TOTAL_GAME_SECONDS,
    hintsRemaining: MAX_HINTS,
    isPaused: false,
    soundEnabled,
    wrongAttempts: 0,
  };
}
