import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  RotateCcw,
  Volume2,
  VolumeX,
  Sparkles,
  Trophy,
  Check,
  Play,
  PartyPopper,
  Star,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { sounds } from '../utils/audio';

interface MathAdditionStageProps {
  soundEnabled: boolean;
  onBack: () => void;
  onToggleSound: () => void;
}

type MathOperation = 'ADD' | 'SUB' | 'MUL' | 'DIV';

interface MathEquation {
  id: string;
  a: number;
  b: number;
  answer: number;
  op: MathOperation;
}

interface OperationLevel {
  levelNumber: number;
  title: string;
  equations: MathEquation[];
}

const HINDI_NUM_WORDS: Record<number, string> = {
  0: 'शून्य',
  1: 'एक',
  2: 'दो',
  3: 'तीन',
  4: 'चार',
  5: 'पाँच',
  6: 'छह',
  7: 'सात',
  8: 'आठ',
  9: 'नौ',
  10: 'दस',
  11: 'ग्यारह',
  12: 'बारह',
  13: 'तेरह',
  14: 'चौदह',
  15: 'पंद्रह',
  16: 'सोलह',
  17: 'सत्रह',
  18: 'अठारह',
  19: 'उन्नीस',
  20: 'बीस',
  21: 'इक्कीस',
  22: 'बाईस',
  24: 'चौबीस',
  26: 'छब्बीस',
  27: 'सत्ताईस',
  28: 'अट्ठाइस',
  30: 'तीस',
  32: 'बत्तीस',
  34: 'चौंतीस',
  36: 'छत्तीस',
  40: 'चालीस',
};

const ENGLISH_NUM_WORDS: Record<number, string> = {
  0: 'Zero',
  1: 'One',
  2: 'Two',
  3: 'Three',
  4: 'Four',
  5: 'Five',
  6: 'Six',
  7: 'Seven',
  8: 'Eight',
  9: 'Nine',
  10: 'Ten',
  11: 'Eleven',
  12: 'Twelve',
  13: 'Thirteen',
  14: 'Fourteen',
  15: 'Fifteen',
  16: 'Sixteen',
  17: 'Seventeen',
  18: 'Eighteen',
  19: 'Nineteen',
  20: 'Twenty',
};

const ADDITION_LEVELS: OperationLevel[] = [
  {
    levelNumber: 1,
    title: 'जोड़ लेवल 1 (1–10)',
    equations: [
      { id: 'add-l1-1', a: 3, b: 2, answer: 5, op: 'ADD' },
      { id: 'add-l1-2', a: 4, b: 3, answer: 7, op: 'ADD' },
      { id: 'add-l1-3', a: 3, b: 5, answer: 8, op: 'ADD' },
      { id: 'add-l1-4', a: 2, b: 2, answer: 4, op: 'ADD' },
      { id: 'add-l1-5', a: 6, b: 3, answer: 9, op: 'ADD' },
      { id: 'add-l1-6', a: 1, b: 1, answer: 2, op: 'ADD' },
      { id: 'add-l1-7', a: 2, b: 1, answer: 3, op: 'ADD' },
      { id: 'add-l1-8', a: 4, b: 2, answer: 6, op: 'ADD' },
      { id: 'add-l1-9', a: 6, b: 4, answer: 10, op: 'ADD' },
    ],
  },
  {
    levelNumber: 2,
    title: 'जोड़ लेवल 2 (अभ्यास)',
    equations: [
      { id: 'add-l2-1', a: 1, b: 0, answer: 1, op: 'ADD' },
      { id: 'add-l2-2', a: 5, b: 2, answer: 7, op: 'ADD' },
      { id: 'add-l2-3', a: 4, b: 4, answer: 8, op: 'ADD' },
      { id: 'add-l2-4', a: 1, b: 2, answer: 3, op: 'ADD' },
      { id: 'add-l2-5', a: 5, b: 4, answer: 9, op: 'ADD' },
      { id: 'add-l2-6', a: 3, b: 3, answer: 6, op: 'ADD' },
      { id: 'add-l2-7', a: 1, b: 4, answer: 5, op: 'ADD' },
      { id: 'add-l2-8', a: 7, b: 3, answer: 10, op: 'ADD' },
      { id: 'add-l2-9', a: 2, b: 0, answer: 2, op: 'ADD' },
    ],
  },
  {
    levelNumber: 3,
    title: 'जोड़ लेवल 3 (मज़ा)',
    equations: [
      { id: 'add-l3-1', a: 8, b: 1, answer: 9, op: 'ADD' },
      { id: 'add-l3-2', a: 1, b: 3, answer: 4, op: 'ADD' },
      { id: 'add-l3-3', a: 5, b: 5, answer: 10, op: 'ADD' },
      { id: 'add-l3-4', a: 2, b: 5, answer: 7, op: 'ADD' },
      { id: 'add-l3-5', a: 1, b: 0, answer: 1, op: 'ADD' },
      { id: 'add-l3-6', a: 6, b: 2, answer: 8, op: 'ADD' },
      { id: 'add-l3-7', a: 3, b: 2, answer: 5, op: 'ADD' },
      { id: 'add-l3-8', a: 2, b: 4, answer: 6, op: 'ADD' },
      { id: 'add-l3-9', a: 1, b: 1, answer: 2, op: 'ADD' },
    ],
  },
  {
    levelNumber: 4,
    title: 'जोड़ लेवल 4 (11–20)',
    equations: [
      { id: 'add-l4-1', a: 8, b: 3, answer: 11, op: 'ADD' },
      { id: 'add-l4-2', a: 7, b: 5, answer: 12, op: 'ADD' },
      { id: 'add-l4-3', a: 6, b: 7, answer: 13, op: 'ADD' },
      { id: 'add-l4-4', a: 9, b: 5, answer: 14, op: 'ADD' },
      { id: 'add-l4-5', a: 8, b: 7, answer: 15, op: 'ADD' },
      { id: 'add-l4-6', a: 9, b: 7, answer: 16, op: 'ADD' },
      { id: 'add-l4-7', a: 9, b: 8, answer: 17, op: 'ADD' },
      { id: 'add-l4-8', a: 10, b: 9, answer: 19, op: 'ADD' },
      { id: 'add-l4-9', a: 10, b: 10, answer: 20, op: 'ADD' },
    ],
  },
];

const SUBTRACTION_LEVELS: OperationLevel[] = [
  {
    levelNumber: 1,
    title: 'घटाव लेवल 1 (1–10)',
    equations: [
      { id: 'sub-l1-1', a: 7, b: 2, answer: 5, op: 'SUB' },
      { id: 'sub-l1-2', a: 9, b: 2, answer: 7, op: 'SUB' },
      { id: 'sub-l1-3', a: 10, b: 2, answer: 8, op: 'SUB' },
      { id: 'sub-l1-4', a: 6, b: 2, answer: 4, op: 'SUB' },
      { id: 'sub-l1-5', a: 10, b: 1, answer: 9, op: 'SUB' },
      { id: 'sub-l1-6', a: 5, b: 3, answer: 2, op: 'SUB' },
      { id: 'sub-l1-7', a: 8, b: 5, answer: 3, op: 'SUB' },
      { id: 'sub-l1-8', a: 9, b: 3, answer: 6, op: 'SUB' },
      { id: 'sub-l1-9', a: 4, b: 3, answer: 1, op: 'SUB' },
    ],
  },
  {
    levelNumber: 2,
    title: 'घटाव लेवल 2 (अभ्यास)',
    equations: [
      { id: 'sub-l2-1', a: 8, b: 3, answer: 5, op: 'SUB' },
      { id: 'sub-l2-2', a: 10, b: 0, answer: 10, op: 'SUB' },
      { id: 'sub-l2-3', a: 7, b: 4, answer: 3, op: 'SUB' },
      { id: 'sub-l2-4', a: 9, b: 5, answer: 4, op: 'SUB' },
      { id: 'sub-l2-5', a: 6, b: 4, answer: 2, op: 'SUB' },
      { id: 'sub-l2-6', a: 10, b: 3, answer: 7, op: 'SUB' },
      { id: 'sub-l2-7', a: 8, b: 7, answer: 1, op: 'SUB' },
      { id: 'sub-l2-8', a: 9, b: 1, answer: 8, op: 'SUB' },
      { id: 'sub-l2-9', a: 10, b: 4, answer: 6, op: 'SUB' },
    ],
  },
  {
    levelNumber: 3,
    title: 'घटाव लेवल 3 (मज़ा)',
    equations: [
      { id: 'sub-l3-1', a: 10, b: 5, answer: 5, op: 'SUB' },
      { id: 'sub-l3-2', a: 12, b: 2, answer: 10, op: 'SUB' },
      { id: 'sub-l3-3', a: 10, b: 1, answer: 9, op: 'SUB' },
      { id: 'sub-l3-4', a: 8, b: 2, answer: 6, op: 'SUB' },
      { id: 'sub-l3-5', a: 7, b: 5, answer: 2, op: 'SUB' },
      { id: 'sub-l3-6', a: 9, b: 6, answer: 3, op: 'SUB' },
      { id: 'sub-l3-7', a: 10, b: 6, answer: 4, op: 'SUB' },
      { id: 'sub-l3-8', a: 8, b: 1, answer: 7, op: 'SUB' },
      { id: 'sub-l3-9', a: 10, b: 9, answer: 1, op: 'SUB' },
    ],
  },
  {
    levelNumber: 4,
    title: 'घटाव लेवल 4 (11–20)',
    equations: [
      { id: 'sub-l4-1', a: 15, b: 4, answer: 11, op: 'SUB' },
      { id: 'sub-l4-2', a: 18, b: 6, answer: 12, op: 'SUB' },
      { id: 'sub-l4-3', a: 19, b: 6, answer: 13, op: 'SUB' },
      { id: 'sub-l4-4', a: 20, b: 6, answer: 14, op: 'SUB' },
      { id: 'sub-l4-5', a: 19, b: 4, answer: 15, op: 'SUB' },
      { id: 'sub-l4-6', a: 20, b: 4, answer: 16, op: 'SUB' },
      { id: 'sub-l4-7', a: 20, b: 3, answer: 17, op: 'SUB' },
      { id: 'sub-l4-8', a: 20, b: 1, answer: 19, op: 'SUB' },
      { id: 'sub-l4-9', a: 20, b: 0, answer: 20, op: 'SUB' },
    ],
  },
];

const MULTIPLICATION_LEVELS: OperationLevel[] = [
  {
    levelNumber: 1,
    title: 'गुणा लेवल 1 (1–10)',
    equations: [
      { id: 'mul-l1-1', a: 1, b: 1, answer: 1, op: 'MUL' },
      { id: 'mul-l1-2', a: 2, b: 2, answer: 4, op: 'MUL' },
      { id: 'mul-l1-3', a: 1, b: 3, answer: 3, op: 'MUL' },
      { id: 'mul-l1-4', a: 5, b: 1, answer: 5, op: 'MUL' },
      { id: 'mul-l1-5', a: 3, b: 2, answer: 6, op: 'MUL' },
      { id: 'mul-l1-6', a: 7, b: 1, answer: 7, op: 'MUL' },
      { id: 'mul-l1-7', a: 2, b: 4, answer: 8, op: 'MUL' },
      { id: 'mul-l1-8', a: 3, b: 3, answer: 9, op: 'MUL' },
      { id: 'mul-l1-9', a: 5, b: 2, answer: 10, op: 'MUL' },
    ],
  },
  {
    levelNumber: 2,
    title: 'गुणा लेवल 2 (पहाड़े)',
    equations: [
      { id: 'mul-l2-1', a: 4, b: 1, answer: 4, op: 'MUL' },
      { id: 'mul-l2-2', a: 2, b: 3, answer: 6, op: 'MUL' },
      { id: 'mul-l2-3', a: 4, b: 2, answer: 8, op: 'MUL' },
      { id: 'mul-l2-4', a: 3, b: 3, answer: 9, op: 'MUL' },
      { id: 'mul-l2-5', a: 2, b: 5, answer: 10, op: 'MUL' },
      { id: 'mul-l2-6', a: 1, b: 11, answer: 11, op: 'MUL' },
      { id: 'mul-l2-7', a: 3, b: 4, answer: 12, op: 'MUL' },
      { id: 'mul-l2-8', a: 7, b: 2, answer: 14, op: 'MUL' },
      { id: 'mul-l2-9', a: 5, b: 3, answer: 15, op: 'MUL' },
    ],
  },
  {
    levelNumber: 3,
    title: 'गुणा लेवल 3 (अभ्यास)',
    equations: [
      { id: 'mul-l3-1', a: 2, b: 4, answer: 8, op: 'MUL' },
      { id: 'mul-l3-2', a: 3, b: 3, answer: 9, op: 'MUL' },
      { id: 'mul-l3-3', a: 5, b: 2, answer: 10, op: 'MUL' },
      { id: 'mul-l3-4', a: 2, b: 6, answer: 12, op: 'MUL' },
      { id: 'mul-l3-5', a: 7, b: 2, answer: 14, op: 'MUL' },
      { id: 'mul-l3-6', a: 3, b: 5, answer: 15, op: 'MUL' },
      { id: 'mul-l3-7', a: 4, b: 4, answer: 16, op: 'MUL' },
      { id: 'mul-l3-8', a: 6, b: 3, answer: 18, op: 'MUL' },
      { id: 'mul-l3-9', a: 4, b: 5, answer: 20, op: 'MUL' },
    ],
  },
  {
    levelNumber: 4,
    title: 'गुणा लेवल 4 (11–20)',
    equations: [
      { id: 'mul-l4-1', a: 11, b: 1, answer: 11, op: 'MUL' },
      { id: 'mul-l4-2', a: 6, b: 2, answer: 12, op: 'MUL' },
      { id: 'mul-l4-3', a: 13, b: 1, answer: 13, op: 'MUL' },
      { id: 'mul-l4-4', a: 7, b: 2, answer: 14, op: 'MUL' },
      { id: 'mul-l4-5', a: 3, b: 5, answer: 15, op: 'MUL' },
      { id: 'mul-l4-6', a: 8, b: 2, answer: 16, op: 'MUL' },
      { id: 'mul-l4-7', a: 17, b: 1, answer: 17, op: 'MUL' },
      { id: 'mul-l4-8', a: 9, b: 2, answer: 18, op: 'MUL' },
      { id: 'mul-l4-9', a: 10, b: 2, answer: 20, op: 'MUL' },
    ],
  },
];

const DIVISION_LEVELS: OperationLevel[] = [
  {
    levelNumber: 1,
    title: 'भाग लेवल 1 (1–10)',
    equations: [
      { id: 'div-l1-1', a: 4, b: 2, answer: 2, op: 'DIV' },
      { id: 'div-l1-2', a: 6, b: 2, answer: 3, op: 'DIV' },
      { id: 'div-l1-3', a: 8, b: 2, answer: 4, op: 'DIV' },
      { id: 'div-l1-4', a: 10, b: 2, answer: 5, op: 'DIV' },
      { id: 'div-l1-5', a: 12, b: 2, answer: 6, op: 'DIV' },
      { id: 'div-l1-6', a: 14, b: 2, answer: 7, op: 'DIV' },
      { id: 'div-l1-7', a: 16, b: 2, answer: 8, op: 'DIV' },
      { id: 'div-l1-8', a: 18, b: 2, answer: 9, op: 'DIV' },
      { id: 'div-l1-9', a: 20, b: 2, answer: 10, op: 'DIV' },
    ],
  },
  {
    levelNumber: 2,
    title: 'भाग लेवल 2 (अभ्यास)',
    equations: [
      { id: 'div-l2-1', a: 6, b: 3, answer: 2, op: 'DIV' },
      { id: 'div-l2-2', a: 9, b: 3, answer: 3, op: 'DIV' },
      { id: 'div-l2-3', a: 12, b: 3, answer: 4, op: 'DIV' },
      { id: 'div-l2-4', a: 15, b: 3, answer: 5, op: 'DIV' },
      { id: 'div-l2-5', a: 18, b: 3, answer: 6, op: 'DIV' },
      { id: 'div-l2-6', a: 21, b: 3, answer: 7, op: 'DIV' },
      { id: 'div-l2-7', a: 24, b: 3, answer: 8, op: 'DIV' },
      { id: 'div-l2-8', a: 27, b: 3, answer: 9, op: 'DIV' },
      { id: 'div-l2-9', a: 30, b: 3, answer: 10, op: 'DIV' },
    ],
  },
  {
    levelNumber: 3,
    title: 'भाग लेवल 3 (मज़ा)',
    equations: [
      { id: 'div-l3-1', a: 8, b: 4, answer: 2, op: 'DIV' },
      { id: 'div-l3-2', a: 12, b: 4, answer: 3, op: 'DIV' },
      { id: 'div-l3-3', a: 16, b: 4, answer: 4, op: 'DIV' },
      { id: 'div-l3-4', a: 20, b: 4, answer: 5, op: 'DIV' },
      { id: 'div-l3-5', a: 24, b: 4, answer: 6, op: 'DIV' },
      { id: 'div-l3-6', a: 28, b: 4, answer: 7, op: 'DIV' },
      { id: 'div-l3-7', a: 32, b: 4, answer: 8, op: 'DIV' },
      { id: 'div-l3-8', a: 36, b: 4, answer: 9, op: 'DIV' },
      { id: 'div-l3-9', a: 40, b: 4, answer: 10, op: 'DIV' },
    ],
  },
  {
    levelNumber: 4,
    title: 'भाग लेवल 4 (11–20)',
    equations: [
      { id: 'div-l4-1', a: 22, b: 2, answer: 11, op: 'DIV' },
      { id: 'div-l4-2', a: 24, b: 2, answer: 12, op: 'DIV' },
      { id: 'div-l4-3', a: 26, b: 2, answer: 13, op: 'DIV' },
      { id: 'div-l4-4', a: 28, b: 2, answer: 14, op: 'DIV' },
      { id: 'div-l4-5', a: 30, b: 2, answer: 15, op: 'DIV' },
      { id: 'div-l4-6', a: 32, b: 2, answer: 16, op: 'DIV' },
      { id: 'div-l4-7', a: 34, b: 2, answer: 17, op: 'DIV' },
      { id: 'div-l4-8', a: 36, b: 2, answer: 18, op: 'DIV' },
      { id: 'div-l4-9', a: 40, b: 2, answer: 20, op: 'DIV' },
    ],
  },
];

const BOTTOM_NUMBERS = Array.from({ length: 20 }, (_, i) => i + 1);

interface FeedbackBanner {
  id: number;
  type: 'correct' | 'wrong';
  headline: string;
  subtext: string;
}

interface DragGhostState {
  num: number;
  x: number;
  y: number;
}

export const MathAdditionStage: React.FC<MathAdditionStageProps> = ({
  soundEnabled,
  onBack,
  onToggleSound,
}) => {
  const [operation, setOperation] = useState<MathOperation>('ADD');
  const [levelIndex, setLevelIndex] = useState(0);

  const levels =
    operation === 'ADD'
      ? ADDITION_LEVELS
      : operation === 'SUB'
      ? SUBTRACTION_LEVELS
      : operation === 'MUL'
      ? MULTIPLICATION_LEVELS
      : DIVISION_LEVELS;
  const currentLevel = levels[levelIndex];
  const opSymbol =
    operation === 'ADD' ? '+' : operation === 'SUB' ? '-' : operation === 'MUL' ? '×' : '÷';

  const [solvedMap, setSolvedMap] = useState<Record<string, number>>({});
  const [wrongSlotId, setWrongSlotId] = useState<string | null>(null);
  const [hoveredSlotId, setHoveredSlotId] = useState<string | null>(null);
  const [selectedNum, setSelectedNum] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<FeedbackBanner | null>(null);
  const [showVictory, setShowVictory] = useState(false);
  const [dragGhost, setDragGhost] = useState<DragGhostState | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const slotRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const trayScrollRef = useRef<HTMLDivElement | null>(null);
  const feedbackTimerRef = useRef<number | null>(null);
  const cleanupDragRef = useRef<(() => void) | null>(null);

  const solvedMapRef = useRef(solvedMap);
  solvedMapRef.current = solvedMap;
  const currentLevelRef = useRef(currentLevel);
  currentLevelRef.current = currentLevel;
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
      cleanupDragRef.current?.();
    };
  }, []);

  const updateScrollButtons = useCallback(() => {
    const el = trayScrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [updateScrollButtons]);

  const scrollTrayBy = (direction: 'left' | 'right') => {
    const el = trayScrollRef.current;
    if (!el) return;
    sounds.playSnap(soundEnabled);
    const step = Math.max(el.clientWidth * 0.85, 220);
    el.scrollBy({
      left: direction === 'right' ? step : -step,
      behavior: 'smooth',
    });
  };

  const showTimedFeedback = useCallback((banner: Omit<FeedbackBanner, 'id'>) => {
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    const id = Date.now();
    setFeedback({ ...banner, id });
    feedbackTimerRef.current = window.setTimeout(() => {
      setFeedback((prev) => (prev?.id === id ? null : prev));
      feedbackTimerRef.current = null;
    }, 4000);
  }, []);

  const resetStage = (nextOp: MathOperation, nextIdx: number) => {
    setOperation(nextOp);
    setLevelIndex(nextIdx);
    setSolvedMap({});
    setWrongSlotId(null);
    setHoveredSlotId(null);
    setSelectedNum(null);
    setDragGhost(null);
    setFeedback(null);
    setShowVictory(false);
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = null;
    }
    if (trayScrollRef.current) {
      trayScrollRef.current.scrollTo({
        left: nextIdx === 3 ? trayScrollRef.current.scrollWidth : 0,
        behavior: 'smooth',
      });
    }
  };

  const evaluateDrop = useCallback(
    (eq: MathEquation, droppedNum: number) => {
      const latestSolved = solvedMapRef.current;
      if (latestSolved[eq.id] !== undefined) return;
      const sym = eq.op === 'ADD' ? '+' : eq.op === 'SUB' ? '-' : eq.op === 'MUL' ? '×' : '÷';
      const isSoundOn = soundEnabledRef.current;

      if (droppedNum === eq.answer) {
        const nextSolved = { ...latestSolved, [eq.id]: droppedNum };
        setSolvedMap(nextSolved);
        setSelectedNum(null);
        setScore((s) => s + 10);

        if (eq.op === 'ADD') {
          sounds.speakMathAdditionCorrect(eq.a, eq.b, eq.answer, isSoundOn);
          showTimedFeedback({
            type: 'correct',
            headline: `${eq.a} + ${eq.b} = ${eq.answer}`,
            subtext: `${ENGLISH_NUM_WORDS[eq.a] ?? eq.a} + ${ENGLISH_NUM_WORDS[eq.b] ?? eq.b} = ${eq.answer}! बिल्कुल सही जवाब!`,
          });
        } else if (eq.op === 'SUB') {
          sounds.speakMathSubtractionCorrect(eq.a, eq.b, eq.answer, isSoundOn);
          showTimedFeedback({
            type: 'correct',
            headline: `${eq.a} - ${eq.b} = ${eq.answer}`,
            subtext: `${HINDI_NUM_WORDS[eq.a] ?? eq.a} में से ${HINDI_NUM_WORDS[eq.b] ?? eq.b} घटाएं = ${HINDI_NUM_WORDS[eq.answer] ?? eq.answer}! बिल्कुल सही जवाब!`,
          });
        } else if (eq.op === 'MUL') {
          sounds.speakMathMultiplyCorrect(eq.a, eq.b, eq.answer, isSoundOn);
          showTimedFeedback({
            type: 'correct',
            headline: `${eq.a} × ${eq.b} = ${eq.answer}`,
            subtext: `${HINDI_NUM_WORDS[eq.a] ?? eq.a} गुणा ${HINDI_NUM_WORDS[eq.b] ?? eq.b} = ${HINDI_NUM_WORDS[eq.answer] ?? eq.answer}! बिल्कुल सही जवाब!`,
          });
        } else {
          sounds.speakMathDivideCorrect(eq.a, eq.b, eq.answer, isSoundOn);
          showTimedFeedback({
            type: 'correct',
            headline: `${eq.a} ÷ ${eq.b} = ${eq.answer}`,
            subtext: `${HINDI_NUM_WORDS[eq.a] ?? eq.a} भाग ${HINDI_NUM_WORDS[eq.b] ?? eq.b} = ${HINDI_NUM_WORDS[eq.answer] ?? eq.answer}! बिल्कुल सही जवाब!`,
          });
        }

        if (Object.keys(nextSolved).length === currentLevelRef.current.equations.length) {
          setTimeout(() => {
            if (eq.op === 'ADD') {
              sounds.speakMathAdditionVictory(soundEnabledRef.current);
            } else if (eq.op === 'SUB') {
              sounds.speakMathSubtractionVictory(soundEnabledRef.current);
            } else if (eq.op === 'MUL') {
              sounds.speakMathMultiplyVictory(soundEnabledRef.current);
            } else {
              sounds.speakMathDivideVictory(soundEnabledRef.current);
            }
            setShowVictory(true);
          }, 1200);
        }
      } else {
        if (eq.op === 'ADD') {
          sounds.speakMathAdditionWrong(isSoundOn);
        } else if (eq.op === 'SUB') {
          sounds.speakMathSubtractionWrong(isSoundOn);
        } else if (eq.op === 'MUL') {
          sounds.speakMathMultiplyWrong(isSoundOn);
        } else {
          sounds.speakMathDivideWrong(isSoundOn);
        }
        setWrongSlotId(eq.id);
        setTimeout(() => setWrongSlotId(null), 600);

        showTimedFeedback({
          type: 'wrong',
          headline: `${eq.a} ${sym} ${eq.b} ≠ ${droppedNum}`,
          subtext: `ओहो! ${eq.a} ${sym} ${eq.b} बराबर ${droppedNum} नहीं होता, फिर से कोशिश करो!`,
        });
      }
    },
    [showTimedFeedback]
  );

  const findTargetEquationAtViewportPoint = useCallback((vx: number, vy: number): MathEquation | null => {
    let bestEq: MathEquation | null = null;
    let bestDist = Infinity;

    for (const eq of currentLevelRef.current.equations) {
      if (solvedMapRef.current[eq.id] !== undefined) continue;
      const el = slotRefs.current[eq.id];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (
        vx >= rect.left - 24 &&
        vx <= rect.right + 24 &&
        vy >= rect.top - 24 &&
        vy <= rect.bottom + 24
      ) {
        const cx = (rect.left + rect.right) / 2;
        const cy = (rect.top + rect.bottom) / 2;
        const dist = Math.hypot(vx - cx, vy - cy);
        if (dist < bestDist) {
          bestDist = dist;
          bestEq = eq;
        }
      }
    }
    return bestEq;
  }, []);

  const handleTilePointerDown = (e: React.PointerEvent<HTMLDivElement>, num: number) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    cleanupDragRef.current?.();

    const startX = e.clientX;
    const startY = e.clientY;
    const pointerId = e.pointerId;
    const pointerType = e.pointerType;
    let isDragging = false;
    let cancelled = false;

    const cleanup = () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);
      cleanupDragRef.current = null;
    };

    const onPointerMove = (moveEvent: PointerEvent) => {
      if (moveEvent.pointerId !== pointerId || cancelled) return;
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      const dist = Math.hypot(dx, dy);

      if (!isDragging) {
        if (dist < 7) return;
        // Let horizontal touch swipes scroll the bottom 1-20 tray smoothly
        if (pointerType === 'touch' && Math.abs(dx) > Math.abs(dy) * 1.15 && dy > -12) {
          cancelled = true;
          cleanup();
          return;
        }
        isDragging = true;
        sounds.playPop(soundEnabledRef.current);
        setSelectedNum(num);
      }

      if (moveEvent.cancelable) {
        moveEvent.preventDefault();
      }
      setDragGhost({ num, x: moveEvent.clientX, y: moveEvent.clientY });
      const target = findTargetEquationAtViewportPoint(moveEvent.clientX, moveEvent.clientY);
      setHoveredSlotId(target ? target.id : null);
    };

    const onPointerUp = (upEvent: PointerEvent) => {
      if (upEvent.pointerId !== pointerId) return;
      cleanup();
      if (cancelled) return;

      if (isDragging) {
        setDragGhost(null);
        setHoveredSlotId(null);
        const eq = findTargetEquationAtViewportPoint(upEvent.clientX, upEvent.clientY);
        if (eq) {
          evaluateDrop(eq, num);
        }
      } else {
        sounds.playSnap(soundEnabledRef.current);
        setSelectedNum((prev) => (prev === num ? null : num));
      }
    };

    const onPointerCancel = (cancelEvent: PointerEvent) => {
      if (cancelEvent.pointerId !== pointerId) return;
      cancelled = true;
      cleanup();
      setDragGhost(null);
      setHoveredSlotId(null);
    };

    cleanupDragRef.current = cleanup;
    window.addEventListener('pointermove', onPointerMove, { passive: false });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerCancel);
  };

  const handleSlotTap = (eq: MathEquation) => {
    if (solvedMap[eq.id] !== undefined || selectedNum === null) return;
    evaluateDrop(eq, selectedNum);
  };

  const solvedCount = Object.keys(solvedMap).length;

  return (
    <div
      id="math-addition-stage"
      className="relative w-full h-full max-h-[100dvh] flex flex-col justify-between overflow-hidden select-none box-border pb-[max(0.25rem,env(safe-area-inset-bottom,0px))]"
    >
      {/* SLIM TOP CONTROLS BAR */}
      <div
        id="math-addition-top-bar"
        className="relative z-30 w-full max-w-6xl mx-auto px-1.5 [@media(min-height:580px)]:px-4 pt-0.5 [@media(min-height:580px)]:pt-1 flex items-center justify-between gap-1 [@media(min-height:580px)]:gap-1.5 shrink-0 flex-nowrap overflow-x-auto [scrollbar-width:none]"
      >
        <div className="flex items-center gap-1 [@media(min-height:580px)]:gap-1.5 shrink-0">
          <button
            onClick={() => {
              sounds.playPop(soundEnabled);
              onBack();
            }}
            className="px-2 [@media(min-height:580px)]:px-3 py-0.5 [@media(min-height:580px)]:py-1 rounded-full bg-black/65 hover:bg-black/85 border border-white/35 text-yellow-300 flex items-center gap-1 text-[11px] [@media(min-height:580px)]:text-sm font-black active:scale-95 transition-all shadow-md cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3 h-3 [@media(min-height:580px)]:w-3.5 [@media(min-height:580px)]:h-3.5" />
            <span className="hidden sm:inline">वापस</span>
          </button>

          {/* Addition (+) / Subtraction (-) / Multiply (×) / Division (÷) Switcher */}
          <div className="flex items-center gap-0.5 bg-black/65 p-0.5 rounded-full border border-white/30 shrink-0">
            <button
              onClick={() => {
                sounds.playSnap(soundEnabled);
                if (operation !== 'ADD') resetStage('ADD', 0);
              }}
              className={`px-1.5 [@media(min-height:580px)]:px-2.5 py-0.5 [@media(min-height:580px)]:py-1 rounded-full text-[10px] [@media(min-height:580px)]:text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
                operation === 'ADD'
                  ? 'bg-red-600 text-yellow-300 border border-yellow-300 shadow'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              जोड़ (+)
            </button>
            <button
              onClick={() => {
                sounds.playSnap(soundEnabled);
                if (operation !== 'SUB') resetStage('SUB', 0);
              }}
              className={`px-1.5 [@media(min-height:580px)]:px-2.5 py-0.5 [@media(min-height:580px)]:py-1 rounded-full text-[10px] [@media(min-height:580px)]:text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
                operation === 'SUB'
                  ? 'bg-purple-600 text-yellow-300 border border-yellow-300 shadow'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              घटाव (−)
            </button>
            <button
              onClick={() => {
                sounds.playSnap(soundEnabled);
                if (operation !== 'MUL') resetStage('MUL', 0);
              }}
              className={`px-1.5 [@media(min-height:580px)]:px-2.5 py-0.5 [@media(min-height:580px)]:py-1 rounded-full text-[10px] [@media(min-height:580px)]:text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
                operation === 'MUL'
                  ? 'bg-sky-600 text-yellow-300 border border-yellow-300 shadow'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              गुणा (×)
            </button>
            <button
              onClick={() => {
                sounds.playSnap(soundEnabled);
                if (operation !== 'DIV') resetStage('DIV', 0);
              }}
              className={`px-1.5 [@media(min-height:580px)]:px-2.5 py-0.5 [@media(min-height:580px)]:py-1 rounded-full text-[10px] [@media(min-height:580px)]:text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
                operation === 'DIV'
                  ? 'bg-amber-600 text-yellow-300 border border-yellow-300 shadow'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              भाग (÷)
            </button>
          </div>

          {/* Level Pills */}
          <div className="flex items-center gap-0.5 bg-black/55 p-0.5 rounded-full border border-white/25 shrink-0">
            {levels.map((lvl, idx) => (
              <button
                key={lvl.levelNumber}
                onClick={() => {
                  sounds.playSnap(soundEnabled);
                  resetStage(operation, idx);
                }}
                className={`px-1.5 [@media(min-height:580px)]:px-2 py-0.5 rounded-full text-[10px] [@media(min-height:580px)]:text-xs font-black transition-all cursor-pointer ${
                  levelIndex === idx
                    ? 'bg-yellow-400 text-red-950 shadow'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                L{lvl.levelNumber}
              </button>
            ))}
          </div>
        </div>

        {/* Compact Progress Chip (desktop/tablet height only) */}
        <div className="hidden [@media(min-height:580px)]:md:flex items-center justify-center px-2 shrink-0">
          <div className="bg-black/55 border border-white/30 px-3 py-1 rounded-full text-xs font-black text-yellow-200 whitespace-nowrap">
            {currentLevel.title} • {solvedCount}/9 हल
          </div>
        </div>

        <div className="flex items-center gap-1 [@media(min-height:580px)]:gap-1.5 shrink-0">
          <div className="flex items-center gap-1 bg-amber-500/95 text-slate-950 font-black px-1.5 [@media(min-height:580px)]:px-2.5 py-0.5 [@media(min-height:580px)]:py-1 rounded-full text-[11px] [@media(min-height:580px)]:text-sm shadow border border-yellow-200">
            <Trophy className="w-3 h-3 [@media(min-height:580px)]:w-3.5 [@media(min-height:580px)]:h-3.5 fill-slate-950 text-slate-950" />
            <span>{score}</span>
          </div>

          <button
            onClick={() => {
              sounds.playPop(soundEnabled);
              resetStage(operation, levelIndex);
            }}
            className="p-1 [@media(min-height:580px)]:p-1.5 rounded-full bg-black/65 hover:bg-black/85 border border-white/35 text-white active:scale-95 transition-transform cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-3 h-3 [@media(min-height:580px)]:w-4 [@media(min-height:580px)]:h-4 text-yellow-300" />
          </button>

          <button
            onClick={onToggleSound}
            className="p-1 [@media(min-height:580px)]:p-1.5 rounded-full bg-black/65 hover:bg-black/85 border border-white/35 text-white active:scale-95 transition-transform cursor-pointer"
            title="Toggle Sound"
          >
            {soundEnabled ? (
              <Volume2 className="w-3 h-3 [@media(min-height:580px)]:w-4 [@media(min-height:580px)]:h-4 text-yellow-300" />
            ) : (
              <VolumeX className="w-3 h-3 [@media(min-height:580px)]:w-4 [@media(min-height:580px)]:h-4 text-red-400" />
            )}
          </button>
        </div>
      </div>

      {/* DEDICATED CELEBRATORY CONGRATS FEEDBACK BANNER (Height-adaptive for phones) */}
      <div
        id="math-addition-feedback-banner"
        className="relative z-20 w-full max-w-4xl mx-auto px-2 [@media(min-height:580px)]:px-4 pt-0.5 [@media(min-height:580px)]:pt-1 shrink-0 min-h-[28px] [@media(min-height:430px)]:min-h-[34px] [@media(min-height:580px)]:min-h-[72px] flex items-center justify-center"
      >
        <AnimatePresence mode="wait">
          {feedback ? (
            <motion.div
              key={feedback.id}
              initial={{ scale: 0.88, opacity: 0, y: -6 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: -4 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className={`relative w-full rounded-xl [@media(min-height:580px)]:rounded-2xl border-2 [@media(min-height:580px)]:border-[3px] px-2 [@media(min-height:580px)]:px-6 py-0.5 [@media(min-height:580px)]:py-2.5 shadow-xl overflow-hidden flex items-center justify-between gap-2 [@media(min-height:580px)]:gap-4 ${
                feedback.type === 'correct'
                  ? 'bg-gradient-to-r from-emerald-700 via-green-600 to-teal-700 border-yellow-300 text-white'
                  : 'bg-gradient-to-r from-red-700 via-rose-700 to-red-800 border-yellow-300 text-white'
              }`}
            >
              <div className="flex items-center gap-1.5 [@media(min-height:580px)]:gap-4 min-w-0">
                <div className="shrink-0 bg-[#ffff00] border border-black [@media(min-height:580px)]:border-2 rounded-lg [@media(min-height:580px)]:rounded-xl px-2 [@media(min-height:580px)]:px-4 py-0.5 [@media(min-height:580px)]:py-1.5 shadow">
                  <span className="font-black text-xs [@media(min-height:430px)]:text-sm [@media(min-height:580px)]:text-2xl [@media(min-height:740px)]:text-3xl text-[#ff0000] leading-none whitespace-nowrap">
                    {feedback.headline}
                  </span>
                </div>

                <div className="flex flex-row [@media(min-height:580px)]:flex-col items-center [@media(min-height:580px)]:items-start gap-1.5 [@media(min-height:580px)]:gap-0 text-left min-w-0">
                  {feedback.type === 'correct' ? (
                    <div className="flex items-center gap-1 [@media(min-height:580px)]:gap-2 shrink-0">
                      <PartyPopper className="w-3.5 h-3.5 [@media(min-height:580px)]:w-6 [@media(min-height:580px)]:h-6 text-yellow-300 animate-bounce shrink-0" />
                      <span className="text-[11px] [@media(min-height:430px)]:text-xs [@media(min-height:580px)]:text-xl [@media(min-height:740px)]:text-2xl font-black text-yellow-300 tracking-wide drop-shadow whitespace-nowrap">
                        🎉 शाबाश!
                        <span className="hidden [@media(min-height:580px)]:inline"> CONGRATS! बधाई हो!</span>
                      </span>
                      <Sparkles className="w-5 h-5 text-yellow-200 animate-pulse shrink-0 hidden [@media(min-height:580px)]:inline" />
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 shrink-0">
                      <Sparkles className="w-3.5 h-3.5 [@media(min-height:580px)]:w-5 [@media(min-height:580px)]:h-5 text-yellow-300 shrink-0" />
                      <span className="text-[11px] [@media(min-height:430px)]:text-xs [@media(min-height:580px)]:text-xl font-black text-yellow-300 whitespace-nowrap">
                        थोड़ा ध्यान से सोचो!
                      </span>
                    </div>
                  )}
                  <p className="text-[10px] [@media(min-height:430px)]:text-xs [@media(min-height:580px)]:text-base font-bold text-white/95 truncate">
                    {feedback.subtext}
                  </p>
                </div>
              </div>

              {feedback.type === 'correct' && (
                <div className="shrink-0 flex items-center gap-0.5 [@media(min-height:580px)]:gap-1 bg-yellow-400 text-red-950 font-black px-1.5 [@media(min-height:580px)]:px-3.5 py-0.5 [@media(min-height:580px)]:py-1.5 rounded-lg [@media(min-height:580px)]:rounded-xl border border-white [@media(min-height:580px)]:border-2 shadow text-[10px] [@media(min-height:580px)]:text-base">
                  <Star className="w-3 h-3 [@media(min-height:580px)]:w-4 [@media(min-height:580px)]:h-4 fill-red-700 text-red-700" />
                  <span>+10</span>
                </div>
              )}

              <motion.div
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: 4, ease: 'linear' }}
                className="absolute bottom-0 left-0 h-0.5 [@media(min-height:580px)]:h-1.5 bg-gradient-to-r from-yellow-300 via-amber-300 to-white"
              />
            </motion.div>
          ) : (
            <motion.div
              key={`idle-${operation}-${levelIndex}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-3xl bg-black/55 border border-white/30 [@media(min-height:580px)]:border-2 px-2.5 [@media(min-height:580px)]:px-5 py-0.5 [@media(min-height:580px)]:py-2 rounded-xl [@media(min-height:580px)]:rounded-2xl text-center shadow backdrop-blur-xs"
            >
              <p className="text-[10px] [@media(min-height:430px)]:text-[11px] [@media(min-height:580px)]:text-sm font-black text-yellow-200 truncate">
                {operation === 'ADD'
                  ? 'जोड़ (+)'
                  : operation === 'SUB'
                  ? 'घटाव (−)'
                  : operation === 'MUL'
                  ? 'गुणा (×)'
                  : 'भाग (÷)'}
                : नीचे 1–20 से सही नंबर खींचकर सफेद बॉक्स में रखें ({solvedCount}/9 हल
                <span className="hidden [@media(min-height:580px)]:inline"> • 11–20 के लिए दाईं ओर स्क्रॉल करें →</span>)
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* UPPER SECTION: STATIONARY 3x3 EQUATIONS GRID (Contained strictly inside remaining height) */}
      <div
        id="math-addition-equations-grid"
        className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-2 [@media(min-height:580px)]:px-6 flex items-center justify-center min-h-0 overflow-hidden py-0.5 [@media(min-height:580px)]:py-2"
      >
        <div className="grid grid-cols-3 grid-rows-3 gap-x-2 gap-y-1 [@media(min-height:390px)]:gap-x-3 [@media(min-height:390px)]:gap-y-1.5 [@media(min-height:460px)]:gap-y-2 [@media(min-height:580px)]:gap-x-6 [@media(min-height:580px)]:gap-y-4 w-full max-h-full items-center justify-items-center">
          {currentLevel.equations.map((eq) => {
            const solvedVal = solvedMap[eq.id];
            const isSolved = solvedVal !== undefined;
            const isWrong = wrongSlotId === eq.id;
            const isHovered = hoveredSlotId === eq.id;

            return (
              <div
                key={eq.id}
                className="flex items-center justify-center gap-1 [@media(min-height:450px)]:gap-1.5 [@media(min-height:580px)]:gap-3 w-full max-w-[205px] [@media(min-height:450px)]:max-w-[245px] [@media(min-height:580px)]:max-w-[330px]"
              >
                {/* RED EQUATION BOX WITH YELLOW TEXT */}
                <div
                  className="flex-1 h-10 [@media(min-height:390px)]:h-11 [@media(min-height:450px)]:h-12 [@media(min-height:580px)]:h-16 [@media(min-height:740px)]:h-20 bg-[#ff0000] border-2 [@media(min-height:580px)]:border-[3px] border-black rounded-lg [@media(min-height:450px)]:rounded-xl [@media(min-height:580px)]:rounded-2xl flex items-center justify-center shadow-lg px-1 [@media(min-height:580px)]:px-3"
                  style={{
                    boxShadow: '0 4px 10px rgba(0,0,0,0.35), inset 0 2px 4px rgba(255,255,255,0.25)',
                  }}
                >
                  <span
                    className="font-black text-lg [@media(min-height:390px)]:text-xl [@media(min-height:450px)]:text-2xl [@media(min-height:580px)]:text-4xl [@media(min-height:740px)]:text-5xl text-[#ffff00] tracking-wider leading-none whitespace-nowrap"
                    style={{
                      textShadow:
                        '1.5px 1.5px 0px #000, -1px -1px 0px #000, 1px -1px 0px #000, -1px 1px 0px #000',
                    }}
                  >
                    {eq.a}{opSymbol}{eq.b}=
                  </span>
                </div>

                {/* WHITE ANSWER DROP BOX */}
                <div
                  ref={(el) => {
                    slotRefs.current[eq.id] = el;
                  }}
                  data-eq-id={eq.id}
                  onClick={() => handleSlotTap(eq)}
                  className={`relative w-10 h-10 [@media(min-height:390px)]:w-11 [@media(min-height:390px)]:h-11 [@media(min-height:450px)]:w-12 [@media(min-height:450px)]:h-12 [@media(min-height:580px)]:w-16 [@media(min-height:580px)]:h-16 [@media(min-height:740px)]:w-20 [@media(min-height:740px)]:h-20 rounded-lg [@media(min-height:450px)]:rounded-xl [@media(min-height:580px)]:rounded-2xl border-2 [@media(min-height:580px)]:border-[3px] flex items-center justify-center transition-all duration-150 shrink-0 shadow-lg ${
                    isWrong
                      ? 'animate-shake bg-red-200 border-red-700 ring-2 [@media(min-height:580px)]:ring-4 ring-red-400'
                      : isSolved
                      ? 'bg-[#ffff00] border-[#00a2ff] ring-2 [@media(min-height:580px)]:ring-4 ring-emerald-400'
                      : isHovered
                      ? 'bg-yellow-100 border-[#00a2ff] ring-2 [@media(min-height:580px)]:ring-4 ring-sky-300 scale-105'
                      : selectedNum !== null
                      ? 'bg-white border-black ring-2 ring-yellow-300 cursor-pointer'
                      : 'bg-white border-black'
                  }`}
                  style={{
                    boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
                  }}
                >
                  {isSolved ? (
                    <motion.div
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex items-center justify-center w-full h-full relative"
                    >
                      <span className="font-black text-lg [@media(min-height:390px)]:text-xl [@media(min-height:450px)]:text-2xl [@media(min-height:580px)]:text-4xl [@media(min-height:740px)]:text-5xl text-[#ff0000] leading-none">
                        {solvedVal}
                      </span>
                      <div className="absolute -top-1 -right-1 [@media(min-height:580px)]:-top-1.5 [@media(min-height:580px)]:-right-1.5 bg-emerald-500 text-white rounded-full p-0.5 border border-white shadow">
                        <Check className="w-2.5 h-2.5 [@media(min-height:580px)]:w-3.5 [@media(min-height:580px)]:h-3.5 stroke-[3]" />
                      </div>
                    </motion.div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SKY-BLUE HORIZONTAL DIVIDER LINE */}
      <div className="relative z-20 w-full px-1 [@media(min-height:580px)]:px-2 shrink-0">
        <div className="w-full h-[2px] [@media(min-height:580px)]:h-1 bg-[#00a2ff] shadow-sm" />
      </div>

      {/* LOWER SECTION: ONLY THIS YOGFALL TRAY SCROLLS HORIZONTALLY (1 TO 20) */}
      <div
        id="math-addition-bottom-tray"
        className="relative z-30 w-full max-w-6xl mx-auto pl-1 pr-9 [@media(min-height:580px)]:px-3 pt-1 [@media(min-height:580px)]:pt-2 pb-0.5 [@media(min-height:580px)]:pb-1 flex flex-col items-center shrink-0"
      >
        <div className="relative w-full flex items-center gap-1 [@media(min-height:580px)]:gap-1.5">
          {/* Left Quick Scroll Button (1–10) */}
          <button
            type="button"
            onClick={() => scrollTrayBy('left')}
            disabled={!canScrollLeft}
            aria-label="Scroll left to 1-10"
            className={`shrink-0 w-6 h-8 [@media(min-height:390px)]:w-7 [@media(min-height:390px)]:h-9 [@media(min-height:450px)]:h-10 [@media(min-height:580px)]:w-9 [@media(min-height:580px)]:h-14 rounded-lg [@media(min-height:580px)]:rounded-xl border-2 flex items-center justify-center shadow-md transition-all cursor-pointer ${
              canScrollLeft
                ? 'bg-black/75 hover:bg-black/90 border-yellow-300 text-yellow-300 active:scale-90'
                : 'bg-black/25 border-white/15 text-white/30 cursor-default'
            }`}
          >
            <ChevronLeft className="w-4 h-4 [@media(min-height:580px)]:w-6 [@media(min-height:580px)]:h-6 stroke-[3]" />
          </button>

          {/* Horizontally Scrollable Yogfall Track (1 to 20) */}
          <div
            ref={trayScrollRef}
            onScroll={updateScrollButtons}
            onWheel={(e) => {
              if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && trayScrollRef.current) {
                trayScrollRef.current.scrollLeft += e.deltaY;
              }
            }}
            className="flex-1 overflow-x-auto scroll-smooth pb-0.5 [scrollbar-width:thin] [scrollbar-color:#ffff00_rgba(0,0,0,0.35)]"
            style={{ touchAction: 'pan-x' }}
          >
            <div className="grid grid-flow-col auto-cols-[minmax(36px,calc((100%-3.375rem)/10))] [@media(min-height:580px)]:auto-cols-[calc((100%-5.625rem)/10)] gap-1.5 [@media(min-height:580px)]:gap-2.5 items-center py-0.5">
              {BOTTOM_NUMBERS.map((num) => {
                const isSelected = selectedNum === num;
                const isBeingDragged = dragGhost?.num === num;

                return (
                  <div
                    key={num}
                    className="flex flex-col items-center w-full"
                    style={{ touchAction: 'pan-x' }}
                  >
                    <div
                      role="button"
                      tabIndex={0}
                      onPointerDown={(e) => handleTilePointerDown(e, num)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          sounds.playSnap(soundEnabled);
                          setSelectedNum(isSelected ? null : num);
                        }
                      }}
                      className={`w-full h-8 [@media(min-height:390px)]:h-9 [@media(min-height:450px)]:h-10 [@media(min-height:580px)]:h-14 [@media(min-height:740px)]:h-16 bg-[#ffff00] border-2 [@media(min-height:580px)]:border-[3px] ${
                        isSelected ? 'border-red-600 ring-2 [@media(min-height:580px)]:ring-3 ring-white scale-105' : 'border-[#00a2ff]'
                      } ${
                        isBeingDragged ? 'opacity-35 scale-95' : 'hover:scale-105'
                      } rounded-md [@media(min-height:450px)]:rounded-lg [@media(min-height:580px)]:rounded-xl flex items-center justify-center cursor-grab active:cursor-grabbing shadow-lg select-none transition-transform`}
                      style={{
                        boxShadow: '0 4px 10px rgba(0,0,0,0.35), inset 0 2px 4px rgba(255,255,255,0.6)',
                        touchAction: 'pan-x',
                      }}
                    >
                      <span className="font-black text-base [@media(min-height:390px)]:text-lg [@media(min-height:450px)]:text-xl [@media(min-height:580px)]:text-3xl [@media(min-height:740px)]:text-4xl text-[#ff0000] leading-none pointer-events-none">
                        {num}
                      </span>
                    </div>

                    {/* RED UPWARD ARROW BELOW EACH BUTTON */}
                    <svg
                      viewBox="0 0 24 28"
                      className="w-3 h-3 [@media(min-height:450px)]:w-4 [@media(min-height:450px)]:h-4 [@media(min-height:580px)]:w-6 [@media(min-height:580px)]:h-7 mt-0.5 pointer-events-none drop-shadow"
                      aria-hidden="true"
                    >
                      <path d="M12 2 L21 13 H15.5 V27 H8.5 V13 H3 Z" fill="#ff0000" />
                    </svg>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Quick Scroll Button (11–20) */}
          <button
            type="button"
            onClick={() => scrollTrayBy('right')}
            disabled={!canScrollRight}
            aria-label="Scroll right to 11-20"
            className={`shrink-0 w-6 h-8 [@media(min-height:390px)]:w-7 [@media(min-height:390px)]:h-9 [@media(min-height:450px)]:h-10 [@media(min-height:580px)]:w-9 [@media(min-height:580px)]:h-14 rounded-lg [@media(min-height:580px)]:rounded-xl border-2 flex items-center justify-center shadow-md transition-all cursor-pointer ${
              canScrollRight
                ? 'bg-black/75 hover:bg-black/90 border-yellow-300 text-yellow-300 active:scale-90 animate-pulse'
                : 'bg-black/25 border-white/15 text-white/30 cursor-default'
            }`}
          >
            <ChevronRight className="w-4 h-4 [@media(min-height:580px)]:w-6 [@media(min-height:580px)]:h-6 stroke-[3]" />
          </button>
        </div>

        {/* HORIZONTAL YELLOW LINE UNDER THE ARROWS */}
        <div className="w-full h-[3px] [@media(min-height:580px)]:h-1.5 bg-[#ffff00] rounded-full shadow-md mt-0.5" />
      </div>

      {/* FIXED FLOATING DRAG GHOST (Never clipped by horizontal scroll tray!) */}
      {dragGhost && (
        <div
          className="fixed pointer-events-none z-[9999] w-10 h-10 [@media(min-height:450px)]:w-12 [@media(min-height:450px)]:h-12 [@media(min-height:580px)]:w-16 [@media(min-height:580px)]:h-16 [@media(min-height:740px)]:w-20 [@media(min-height:740px)]:h-20 bg-[#ffff00] border-2 [@media(min-height:580px)]:border-[3px] border-[#00a2ff] rounded-lg [@media(min-height:580px)]:rounded-xl flex items-center justify-center shadow-2xl"
          style={{
            left: dragGhost.x,
            top: dragGhost.y,
            transform: 'translate(-50%, -50%) scale(1.18)',
            boxShadow: '0 10px 25px rgba(0,0,0,0.45), inset 0 2px 4px rgba(255,255,255,0.65)',
          }}
        >
          <span className="font-black text-xl [@media(min-height:580px)]:text-4xl text-[#ff0000] leading-none">
            {dragGhost.num}
          </span>
        </div>
      )}

      {/* LEVEL VICTORY MODAL */}
      <AnimatePresence>
        {showVictory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-3 [@media(min-height:580px)]:p-4">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-gradient-to-b from-emerald-800 via-blue-900 to-indigo-950 border-4 border-yellow-400 rounded-2xl [@media(min-height:580px)]:rounded-3xl p-4 [@media(min-height:580px)]:p-8 max-w-md w-full max-h-[92dvh] overflow-y-auto text-center shadow-2xl flex flex-col items-center"
            >
              <div className="flex items-center gap-2 mb-1.5 [@media(min-height:580px)]:mb-2">
                <PartyPopper className="w-7 h-7 [@media(min-height:580px)]:w-10 [@media(min-height:580px)]:h-10 text-yellow-300 animate-bounce" />
                <Trophy className="w-8 h-8 [@media(min-height:580px)]:w-12 [@media(min-height:580px)]:h-12 text-yellow-400 drop-shadow-lg" />
                <PartyPopper className="w-7 h-7 [@media(min-height:580px)]:w-10 [@media(min-height:580px)]:h-10 text-yellow-300 animate-bounce" />
              </div>
              <div className="px-3 [@media(min-height:580px)]:px-4 py-0.5 [@media(min-height:580px)]:py-1 rounded-full bg-yellow-400 text-red-950 font-black text-xs [@media(min-height:580px)]:text-base tracking-wider uppercase mb-1.5 [@media(min-height:580px)]:mb-2 shadow border-2 border-white">
                🎉 CONGRATS! बधाई हो!
              </div>
              <h2 className="text-xl [@media(min-height:580px)]:text-3xl font-black text-yellow-300 mb-1">
                बहुत बढ़िया! शाबाश!
              </h2>
              <p className="text-xs [@media(min-height:580px)]:text-sm text-white/95 mb-3 [@media(min-height:580px)]:mb-4 font-bold">
                आपने <strong className="text-yellow-300">{currentLevel.title}</strong> के सभी 9 प्रश्न बिल्कुल सही हल कर लिए हैं!
              </p>

              <div className="flex items-center gap-2.5 [@media(min-height:580px)]:gap-3 w-full">
                <button
                  onClick={() => {
                    sounds.playPop(soundEnabled);
                    resetStage(operation, levelIndex);
                  }}
                  className="flex-1 py-1.5 [@media(min-height:580px)]:py-2 px-3 rounded-xl bg-slate-700 hover:bg-slate-600 border border-white/40 text-white font-bold text-xs [@media(min-height:580px)]:text-sm shadow active:scale-95 cursor-pointer"
                >
                  दोबारा खेलें
                </button>

                <button
                  onClick={() => {
                    sounds.playVictory(soundEnabled);
                    resetStage(operation, (levelIndex + 1) % levels.length);
                  }}
                  className="flex-1 py-1.5 [@media(min-height:580px)]:py-2 px-3 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-red-950 font-black text-xs [@media(min-height:580px)]:text-sm shadow active:scale-95 border-2 border-white flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-red-950" />
                  <span>अगला लेवल</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
