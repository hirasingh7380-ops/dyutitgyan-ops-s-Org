import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, RotateCcw, Volume2, VolumeX, Sparkles, Trophy, Check, Play, PartyPopper, Star } from 'lucide-react';
import { sounds } from '../utils/audio';

interface MathAdditionStageProps {
  soundEnabled: boolean;
  onBack: () => void;
  onToggleSound: () => void;
}

type MathOperation = 'ADD' | 'SUB';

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
];

const BOTTOM_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

interface FeedbackBanner {
  id: number;
  type: 'correct' | 'wrong';
  headline: string;
  subtext: string;
}

export const MathAdditionStage: React.FC<MathAdditionStageProps> = ({
  soundEnabled,
  onBack,
  onToggleSound,
}) => {
  const [operation, setOperation] = useState<MathOperation>('ADD');
  const [levelIndex, setLevelIndex] = useState(0);

  const levels = operation === 'ADD' ? ADDITION_LEVELS : SUBTRACTION_LEVELS;
  const currentLevel = levels[levelIndex];
  const opSymbol = operation === 'ADD' ? '+' : '-';

  const [solvedMap, setSolvedMap] = useState<Record<string, number>>({});
  const [wrongSlotId, setWrongSlotId] = useState<string | null>(null);
  const [hoveredSlotId, setHoveredSlotId] = useState<string | null>(null);
  const [selectedNum, setSelectedNum] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<FeedbackBanner | null>(null);
  const [showVictory, setShowVictory] = useState(false);

  const slotRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const feedbackTimerRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  const showTimedFeedback = (banner: Omit<FeedbackBanner, 'id'>) => {
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    const id = Date.now();
    setFeedback({ ...banner, id });
    feedbackTimerRef.current = window.setTimeout(() => {
      setFeedback((prev) => (prev?.id === id ? null : prev));
      feedbackTimerRef.current = null;
    }, 4000);
  };

  const resetStage = (nextOp: MathOperation, nextIdx: number) => {
    setOperation(nextOp);
    setLevelIndex(nextIdx);
    setSolvedMap({});
    setWrongSlotId(null);
    setHoveredSlotId(null);
    setSelectedNum(null);
    setFeedback(null);
    setShowVictory(false);
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = null;
    }
  };

  const evaluateDrop = (eq: MathEquation, droppedNum: number) => {
    if (solvedMap[eq.id] !== undefined) return;
    const sym = eq.op === 'ADD' ? '+' : '-';

    if (droppedNum === eq.answer) {
      const nextSolved = { ...solvedMap, [eq.id]: droppedNum };
      setSolvedMap(nextSolved);
      setSelectedNum(null);
      setScore((s) => s + 10);

      if (eq.op === 'ADD') {
        sounds.speakMathAdditionCorrect(eq.a, eq.b, eq.answer, soundEnabled);
        showTimedFeedback({
          type: 'correct',
          headline: `${eq.a} + ${eq.b} = ${eq.answer}`,
          subtext: `${HINDI_NUM_WORDS[eq.a]} और ${HINDI_NUM_WORDS[eq.b]} = ${HINDI_NUM_WORDS[eq.answer]}! बिल्कुल सही जवाब!`,
        });
      } else {
        sounds.speakMathSubtractionCorrect(eq.a, eq.b, eq.answer, soundEnabled);
        showTimedFeedback({
          type: 'correct',
          headline: `${eq.a} - ${eq.b} = ${eq.answer}`,
          subtext: `${HINDI_NUM_WORDS[eq.a]} में से ${HINDI_NUM_WORDS[eq.b]} घटाएं = ${HINDI_NUM_WORDS[eq.answer]}! बिल्कुल सही जवाब!`,
        });
      }

      if (Object.keys(nextSolved).length === currentLevel.equations.length) {
        setTimeout(() => {
          if (eq.op === 'ADD') {
            sounds.speakMathAdditionVictory(soundEnabled);
          } else {
            sounds.speakMathSubtractionVictory(soundEnabled);
          }
          setShowVictory(true);
        }, 1200);
      }
    } else {
      if (eq.op === 'ADD') {
        sounds.speakMathAdditionWrong(soundEnabled);
      } else {
        sounds.speakMathSubtractionWrong(soundEnabled);
      }
      setWrongSlotId(eq.id);
      setTimeout(() => setWrongSlotId(null), 600);

      showTimedFeedback({
        type: 'wrong',
        headline: `${eq.a} ${sym} ${eq.b} ≠ ${droppedNum}`,
        subtext:
          eq.op === 'ADD'
            ? `ओहो! ${eq.a} + ${eq.b} बराबर ${droppedNum} नहीं होता, फिर से कोशिश करो!`
            : `ओहो! ${eq.a} - ${eq.b} बराबर ${droppedNum} नहीं होता, फिर से कोशिश करो!`,
      });
    }
  };

  const findTargetEquationAtPoint = (pageX: number, pageY: number): MathEquation | null => {
    const vx = pageX - (typeof window !== 'undefined' ? window.scrollX : 0);
    const vy = pageY - (typeof window !== 'undefined' ? window.scrollY : 0);

    let bestEq: MathEquation | null = null;
    let bestDist = Infinity;

    for (const eq of currentLevel.equations) {
      if (solvedMap[eq.id] !== undefined) continue;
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
  };

  const handleDragMove = (pointX: number, pointY: number) => {
    const eq = findTargetEquationAtPoint(pointX, pointY);
    setHoveredSlotId(eq ? eq.id : null);
  };

  const handleDragEnd = (num: number, pointX: number, pointY: number) => {
    setHoveredSlotId(null);
    const eq = findTargetEquationAtPoint(pointX, pointY);
    if (eq) {
      evaluateDrop(eq, num);
    }
  };

  const handleSlotTap = (eq: MathEquation) => {
    if (solvedMap[eq.id] !== undefined || selectedNum === null) return;
    evaluateDrop(eq, selectedNum);
  };

  const solvedCount = Object.keys(solvedMap).length;

  return (
    <div
      id="math-addition-stage"
      className="relative w-full h-full max-h-[100dvh] flex flex-col justify-between overflow-hidden select-none touch-none box-border pb-[max(0.25rem,env(safe-area-inset-bottom,0px))]"
    >
      {/* SLIM TOP CONTROLS BAR */}
      <div
        id="math-addition-top-bar"
        className="relative z-30 w-full max-w-6xl mx-auto px-2 sm:px-4 pt-1 flex items-center justify-between gap-1.5 shrink-0"
      >
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            onClick={() => {
              sounds.playPop(soundEnabled);
              onBack();
            }}
            className="px-2 sm:px-3 py-1 rounded-full bg-black/65 hover:bg-black/85 border border-white/35 text-yellow-300 flex items-center gap-1 text-xs sm:text-sm font-black active:scale-95 transition-all shadow-md cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">वापस</span>
          </button>

          {/* Addition (+) / Subtraction (-) Switcher */}
          <div className="flex items-center gap-0.5 bg-black/65 p-0.5 rounded-full border border-white/30">
            <button
              onClick={() => {
                sounds.playSnap(soundEnabled);
                if (operation !== 'ADD') resetStage('ADD', 0);
              }}
              className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-black transition-all cursor-pointer ${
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
              className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-black transition-all cursor-pointer ${
                operation === 'SUB'
                  ? 'bg-purple-600 text-yellow-300 border border-yellow-300 shadow'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              घटाव (−)
            </button>
          </div>

          {/* Level Pills */}
          <div className="flex items-center gap-0.5 bg-black/55 p-0.5 rounded-full border border-white/25">
            {levels.map((lvl, idx) => (
              <button
                key={lvl.levelNumber}
                onClick={() => {
                  sounds.playSnap(soundEnabled);
                  resetStage(operation, idx);
                }}
                className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-black transition-all cursor-pointer ${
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

        {/* Compact Progress Chip in Top Bar */}
        <div className="hidden md:flex items-center justify-center px-2">
          <div className="bg-black/55 border border-white/30 px-3 py-1 rounded-full text-xs font-black text-yellow-200">
            {currentLevel.title} • {solvedCount}/9 हल
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <div className="flex items-center gap-1 bg-amber-500/95 text-slate-950 font-black px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-xs sm:text-sm shadow border border-yellow-200">
            <Trophy className="w-3.5 h-3.5 fill-slate-950 text-slate-950" />
            <span>{score}</span>
          </div>

          <button
            onClick={() => {
              sounds.playPop(soundEnabled);
              resetStage(operation, levelIndex);
            }}
            className="p-1 sm:p-1.5 rounded-full bg-black/65 hover:bg-black/85 border border-white/35 text-white active:scale-95 transition-transform cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-300" />
          </button>

          <button
            onClick={onToggleSound}
            className="p-1 sm:p-1.5 rounded-full bg-black/65 hover:bg-black/85 border border-white/35 text-white active:scale-95 transition-transform cursor-pointer"
            title="Toggle Sound"
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-300" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-400" />
            )}
          </button>
        </div>
      </div>

      {/* DEDICATED LARGER CELEBRATORY CONGRATS FEEDBACK BANNER */}
      <div
        id="math-addition-feedback-banner"
        className="relative z-20 w-full max-w-4xl mx-auto px-2 sm:px-4 pt-1.5 shrink-0 min-h-[56px] sm:min-h-[78px] flex items-center justify-center"
      >
        <AnimatePresence mode="wait">
          {feedback ? (
            <motion.div
              key={feedback.id}
              initial={{ scale: 0.84, opacity: 0, y: -10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: -6 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className={`relative w-full rounded-2xl border-2 sm:border-[3px] px-3 sm:px-6 py-2 sm:py-3 shadow-2xl overflow-hidden flex items-center justify-between gap-2 sm:gap-4 ${
                feedback.type === 'correct'
                  ? 'bg-gradient-to-r from-emerald-700 via-green-600 to-teal-700 border-yellow-300 text-white'
                  : 'bg-gradient-to-r from-red-700 via-rose-700 to-red-800 border-yellow-300 text-white'
              }`}
            >
              {/* Left Big Equation Pill */}
              <div className="flex items-center gap-2 sm:gap-4 min-w-0">
                <div className="shrink-0 bg-[#ffff00] border-2 border-black rounded-xl px-2.5 sm:px-4 py-1 sm:py-1.5 shadow-lg">
                  <span className="font-black text-base sm:text-2xl md:text-3xl text-[#ff0000] leading-none whitespace-nowrap">
                    {feedback.headline}
                  </span>
                </div>

                {/* Center Big Congrats / Retry Text */}
                <div className="flex flex-col text-left min-w-0">
                  {feedback.type === 'correct' ? (
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <PartyPopper className="w-4 h-4 sm:w-6 sm:h-6 text-yellow-300 animate-bounce shrink-0" />
                      <span className="text-sm sm:text-xl md:text-2xl font-black text-yellow-300 tracking-wide drop-shadow">
                        🎉 CONGRATS! बधाई हो! शाबाश!
                      </span>
                      <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-200 animate-pulse shrink-0 hidden sm:inline" />
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-300 shrink-0" />
                      <span className="text-sm sm:text-lg md:text-xl font-black text-yellow-300">
                        ओहो! थोड़ा ध्यान से सोचो!
                      </span>
                    </div>
                  )}
                  <p className="text-xs sm:text-base font-bold text-white/95 truncate">
                    {feedback.subtext}
                  </p>
                </div>
              </div>

              {/* Right Bonus Badge */}
              {feedback.type === 'correct' && (
                <div className="shrink-0 flex items-center gap-1 bg-yellow-400 text-red-950 font-black px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl border-2 border-white shadow-lg text-xs sm:text-base">
                  <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-red-700 text-red-700" />
                  <span>+10</span>
                </div>
              )}

              {/* 4-second visual countdown bar */}
              <motion.div
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: 4, ease: 'linear' }}
                className="absolute bottom-0 left-0 h-1 sm:h-1.5 bg-gradient-to-r from-yellow-300 via-amber-300 to-white"
              />
            </motion.div>
          ) : (
            <motion.div
              key={`idle-${operation}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-3xl bg-black/55 border-2 border-white/30 px-3 sm:px-5 py-2 sm:py-2.5 rounded-2xl text-center shadow-lg backdrop-blur-xs"
            >
              <p className="text-xs sm:text-base font-black text-yellow-200">
                {operation === 'ADD' ? 'जोड़ (+)' : 'घटाव (−)'}: नीचे 1–10 से सही नंबर खींचकर सफेद बॉक्स में रखें ({solvedCount}/9 हल)
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* UPPER SECTION: 3x3 EQUATIONS GRID (Same-to-same with user screenshot) */}
      <div
        id="math-addition-equations-grid"
        className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-2 sm:px-6 flex items-center justify-center min-h-0 py-1 sm:py-2"
      >
        <div className="grid grid-cols-3 gap-x-2.5 gap-y-2 sm:gap-x-6 sm:gap-y-4 w-full items-center justify-items-center">
          {currentLevel.equations.map((eq) => {
            const solvedVal = solvedMap[eq.id];
            const isSolved = solvedVal !== undefined;
            const isWrong = wrongSlotId === eq.id;
            const isHovered = hoveredSlotId === eq.id;

            return (
              <div
                key={eq.id}
                className="flex items-center justify-center gap-1.5 sm:gap-3 w-full max-w-[330px]"
              >
                {/* RED EQUATION BOX WITH YELLOW TEXT (e.g. 3+2= or 7-2=) */}
                <div
                  className="flex-1 h-11 sm:h-16 md:h-20 bg-[#ff0000] border-2 sm:border-[3px] border-black rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg px-1.5 sm:px-3"
                  style={{
                    boxShadow: '0 4px 10px rgba(0,0,0,0.35), inset 0 2px 4px rgba(255,255,255,0.25)',
                  }}
                >
                  <span
                    className="font-black text-xl sm:text-4xl md:text-5xl text-[#ffff00] tracking-wider leading-none whitespace-nowrap"
                    style={{
                      textShadow:
                        '2px 2px 0px #000, -1.5px -1.5px 0px #000, 1.5px -1.5px 0px #000, -1.5px 1.5px 0px #000',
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
                  className={`relative w-11 h-11 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl sm:rounded-2xl border-2 sm:border-[3px] flex items-center justify-center transition-all duration-150 shrink-0 shadow-lg ${
                    isWrong
                      ? 'animate-shake bg-red-200 border-red-700 ring-4 ring-red-400'
                      : isSolved
                      ? 'bg-[#ffff00] border-[#00a2ff] ring-2 sm:ring-4 ring-emerald-400'
                      : isHovered
                      ? 'bg-yellow-100 border-[#00a2ff] ring-4 ring-sky-300 scale-105'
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
                      <span className="font-black text-2xl sm:text-4xl md:text-5xl text-[#ff0000] leading-none">
                        {solvedVal}
                      </span>
                      <div className="absolute -top-1.5 -right-1.5 bg-emerald-500 text-white rounded-full p-0.5 border border-white shadow">
                        <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />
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
      <div className="relative z-20 w-full px-1 sm:px-2 shrink-0">
        <div className="w-full h-[3px] sm:h-1 bg-[#00a2ff] shadow-sm" />
      </div>

      {/* LOWER SECTION: 1-10 DRAGGABLE YELLOW TILES + RED UP ARROWS + BOTTOM YELLOW LINE */}
      <div
        id="math-addition-bottom-tray"
        className="relative z-30 w-full max-w-6xl mx-auto px-1.5 sm:px-4 pt-1.5 sm:pt-2.5 pb-1 flex flex-col items-center shrink-0 overflow-visible"
      >
        <div className="w-full grid grid-cols-10 gap-1 sm:gap-2.5 items-center justify-items-center overflow-visible">
          {BOTTOM_NUMBERS.map((num) => {
            const isSelected = selectedNum === num;

            return (
              <div key={num} className="flex flex-col items-center w-full overflow-visible">
                <motion.div
                  drag
                  dragSnapToOrigin
                  dragElastic={0}
                  dragMomentum={false}
                  whileDrag={{ scale: 1.25, zIndex: 9999 }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  onDragStart={() => {
                    isDraggingRef.current = true;
                    sounds.playPop(soundEnabled);
                    setSelectedNum(num);
                  }}
                  onDrag={(_e, info) => handleDragMove(info.point.x, info.point.y)}
                  onDragEnd={(_e, info) => {
                    handleDragEnd(num, info.point.x, info.point.y);
                    setTimeout(() => {
                      isDraggingRef.current = false;
                    }, 50);
                  }}
                  onClick={() => {
                    if (isDraggingRef.current) return;
                    sounds.playSnap(soundEnabled);
                    setSelectedNum(isSelected ? null : num);
                  }}
                  className={`w-full max-w-[68px] h-10 sm:h-14 md:h-16 bg-[#ffff00] border-2 sm:border-[3px] ${
                    isSelected ? 'border-red-600 ring-3 ring-white scale-105' : 'border-[#00a2ff]'
                  } rounded-lg sm:rounded-xl flex items-center justify-center cursor-grab active:cursor-grabbing shadow-lg select-none touch-none`}
                  style={{
                    boxShadow: '0 4px 10px rgba(0,0,0,0.35), inset 0 2px 4px rgba(255,255,255,0.6)',
                    touchAction: 'none',
                  }}
                >
                  <span className="font-black text-xl sm:text-3xl md:text-4xl text-[#ff0000] leading-none pointer-events-none">
                    {num}
                  </span>
                </motion.div>

                {/* RED UPWARD ARROW BELOW EACH BUTTON */}
                <svg
                  viewBox="0 0 24 28"
                  className="w-4 h-5 sm:w-6 sm:h-7 mt-0.5 pointer-events-none drop-shadow"
                  aria-hidden="true"
                >
                  <path
                    d="M12 2 L21 13 H15.5 V27 H8.5 V13 H3 Z"
                    fill="#ff0000"
                  />
                </svg>
              </div>
            );
          })}
        </div>

        {/* HORIZONTAL YELLOW LINE UNDER THE ARROWS */}
        <div className="w-full h-1 sm:h-1.5 bg-[#ffff00] rounded-full shadow-md" />
      </div>

      {/* LEVEL VICTORY MODAL */}
      <AnimatePresence>
        {showVictory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-gradient-to-b from-emerald-800 via-blue-900 to-indigo-950 border-4 border-yellow-400 rounded-3xl p-6 sm:p-8 max-w-md w-full text-center shadow-2xl flex flex-col items-center"
            >
              <div className="flex items-center gap-2 mb-2">
                <PartyPopper className="w-10 h-10 text-yellow-300 animate-bounce" />
                <Trophy className="w-12 h-12 text-yellow-400 drop-shadow-lg" />
                <PartyPopper className="w-10 h-10 text-yellow-300 animate-bounce" />
              </div>
              <div className="px-4 py-1 rounded-full bg-yellow-400 text-red-950 font-black text-sm sm:text-base tracking-wider uppercase mb-2 shadow border-2 border-white">
                🎉 CONGRATS! बधाई हो!
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-yellow-300 mb-1">
                बहुत बढ़िया! शाबाश!
              </h2>
              <p className="text-xs sm:text-sm text-white/95 mb-4 font-bold">
                आपने <strong className="text-yellow-300">{currentLevel.title}</strong> के सभी 9 प्रश्न बिल्कुल सही हल कर लिए हैं!
              </p>

              <div className="flex items-center gap-3 w-full">
                <button
                  onClick={() => {
                    sounds.playPop(soundEnabled);
                    resetStage(operation, levelIndex);
                  }}
                  className="flex-1 py-2 px-3 rounded-xl bg-slate-700 hover:bg-slate-600 border border-white/40 text-white font-bold text-xs sm:text-sm shadow active:scale-95 cursor-pointer"
                >
                  दोबारा खेलें
                </button>

                <button
                  onClick={() => {
                    sounds.playVictory(soundEnabled);
                    resetStage(operation, (levelIndex + 1) % levels.length);
                  }}
                  className="flex-1 py-2 px-3 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-red-950 font-black text-xs sm:text-sm shadow active:scale-95 border-2 border-white flex items-center justify-center gap-1 cursor-pointer"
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
