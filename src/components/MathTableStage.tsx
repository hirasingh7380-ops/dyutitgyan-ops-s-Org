import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  Volume2,
  VolumeX,
  Sparkles,
  Trophy,
  CheckCircle2,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { sounds } from '../utils/audio';

interface MathTableStageProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBack: () => void;
  onOpenSpelling?: () => void;
}

interface TableFeedback {
  a: number;
  b: number;
  product: number;
  spokenEnglish: string;
  hindiMeaning: string;
}

const ENGLISH_ONES: Record<number, string> = {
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
};

const ENGLISH_TENS: Record<number, string> = {
  2: 'Twenty',
  3: 'Thirty',
  4: 'Forty',
  5: 'Fifty',
  6: 'Sixty',
  7: 'Seventy',
  8: 'Eighty',
  9: 'Ninety',
};

const MULTIPLIER_ZAA_WORDS: Record<number, string> = {
  1: 'one-zaa',
  2: 'two-zaa',
  3: 'three-zaa',
  4: 'four-zaa',
  5: 'five-zaa',
  6: 'six-zaa',
  7: 'seven-zaa',
  8: 'eight-zaa',
  9: 'nine-zaa',
  10: 'ten-zaa',
};

const HINDI_MULTIPLIER_SUFFIX: Record<number, string> = {
  1: 'एकम',
  2: 'दूनी',
  3: 'तिया',
  4: 'चौके',
  5: 'पंचे',
  6: 'छक्के',
  7: 'सत्ते',
  8: 'अट्ठे',
  9: 'नवा',
  10: 'दहाई',
};

const HINDI_NUM_WORDS: Record<number, string> = {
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
};

function numberToEnglishWords(n: number): string {
  if (n < 20) return ENGLISH_ONES[n] || String(n);
  if (n === 100) return 'One Hundred';
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return ones === 0 ? ENGLISH_TENS[tens] : `${ENGLISH_TENS[tens]} ${ENGLISH_ONES[ones]}`;
}

const COLUMN_THEMES: Record<number, { header: string; button: string }> = {
  1: {
    header: 'bg-rose-600 border-rose-200 text-yellow-200',
    button: 'from-rose-500 to-red-600 border-rose-300',
  },
  2: {
    header: 'bg-amber-600 border-amber-200 text-yellow-100',
    button: 'from-amber-500 to-orange-600 border-amber-300',
  },
  3: {
    header: 'bg-emerald-600 border-emerald-200 text-yellow-200',
    button: 'from-emerald-500 to-green-600 border-emerald-300',
  },
  4: {
    header: 'bg-sky-600 border-sky-200 text-yellow-200',
    button: 'from-sky-500 to-blue-600 border-sky-300',
  },
  5: {
    header: 'bg-purple-600 border-purple-200 text-yellow-200',
    button: 'from-purple-500 to-violet-600 border-purple-300',
  },
  6: {
    header: 'bg-pink-600 border-pink-200 text-yellow-100',
    button: 'from-pink-500 to-rose-600 border-pink-300',
  },
  7: {
    header: 'bg-teal-600 border-teal-200 text-yellow-200',
    button: 'from-teal-500 to-cyan-600 border-teal-300',
  },
  8: {
    header: 'bg-indigo-600 border-indigo-200 text-yellow-200',
    button: 'from-indigo-500 to-blue-700 border-indigo-300',
  },
  9: {
    header: 'bg-fuchsia-600 border-fuchsia-200 text-yellow-200',
    button: 'from-fuchsia-500 to-pink-700 border-fuchsia-300',
  },
  10: {
    header: 'bg-red-600 border-yellow-200 text-yellow-300',
    button: 'from-orange-500 to-red-600 border-yellow-300',
  },
};

const FEEDBACK_DURATION_MS = 5000;
const SCENE_1_TABLES = [1, 2, 3, 4, 5];
const SCENE_2_TABLES = [5, 6, 7, 8, 9, 10];
const MULTIPLIERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export const MathTableStage: React.FC<MathTableStageProps> = ({
  soundEnabled,
  onToggleSound,
  onBack,
  onOpenSpelling,
}) => {
  const [scene, setScene] = useState<'SCENE_1_5' | 'SCENE_5_10'>('SCENE_1_5');
  const [clickedKeys, setClickedKeys] = useState<Set<string>>(new Set());
  const [score, setScore] = useState<number>(0);
  const [feedback, setFeedback] = useState<TableFeedback | null>(null);
  const [feedbackKey, setFeedbackKey] = useState<number>(0);
  const feedbackTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (feedbackTimeoutRef.current !== null) {
        window.clearTimeout(feedbackTimeoutRef.current);
      }
    };
  }, []);

  const activeTables = scene === 'SCENE_1_5' ? SCENE_1_TABLES : SCENE_2_TABLES;

  const handleRowClick = (a: number, b: number) => {
    sounds.speakMathTableRow(a, b, soundEnabled);

    const product = a * b;
    const spokenEnglish = `${ENGLISH_ONES[a]} ${MULTIPLIER_ZAA_WORDS[b]} ${numberToEnglishWords(product)}`;
    const hindiMeaning = `${HINDI_NUM_WORDS[a]} ${HINDI_MULTIPLIER_SUFFIX[b]} ${product}`;

    if (feedbackTimeoutRef.current !== null) {
      window.clearTimeout(feedbackTimeoutRef.current);
    }

    setFeedback({ a, b, product, spokenEnglish, hindiMeaning });
    setFeedbackKey(Date.now());

    feedbackTimeoutRef.current = window.setTimeout(() => {
      setFeedback(null);
      feedbackTimeoutRef.current = null;
    }, FEEDBACK_DURATION_MS);

    const key = `${a}x${b}`;
    if (!clickedKeys.has(key)) {
      setClickedKeys((prev) => new Set(prev).add(key));
      setScore((s) => s + 10);
    }
  };

  const handleReset = () => {
    sounds.playPop(soundEnabled);
    if (feedbackTimeoutRef.current !== null) {
      window.clearTimeout(feedbackTimeoutRef.current);
      feedbackTimeoutRef.current = null;
    }
    setClickedKeys(new Set());
    setScore(0);
    setFeedback(null);
  };

  return (
    <div
      id="math-table-stage"
      className="relative w-full h-full max-h-[100dvh] flex flex-col items-center justify-between p-1.5 sm:p-2.5 text-white select-none overflow-hidden min-h-0"
    >
      {/* Top Header Bar */}
      <div
        id="math-table-header"
        className="w-full flex items-center justify-between z-20 max-w-6xl px-1 sm:px-2 shrink-0 gap-1.5 mb-1"
      >
        <button
          onClick={() => {
            sounds.playPop(soundEnabled);
            onBack();
          }}
          className="px-2 sm:px-3 py-1 rounded-full bg-black/65 hover:bg-black/85 border border-white/35 text-yellow-300 flex items-center gap-1 text-xs sm:text-sm font-black active:scale-95 transition-all shadow-md cursor-pointer shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">वापस (Back)</span>
        </button>

        {/* Scene 1 (1–5) & Scene 2 (5–10) Switcher Tabs */}
        <div className="flex items-center gap-1 bg-black/70 p-0.5 rounded-full border border-white/30 shrink-0">
          <button
            onClick={() => {
              sounds.playSnap(soundEnabled);
              setScene('SCENE_1_5');
            }}
            className={`px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              scene === 'SCENE_1_5'
                ? 'bg-gradient-to-r from-rose-500 to-amber-500 text-white shadow-md ring-2 ring-yellow-300'
                : 'text-white/80 hover:text-white'
            }`}
          >
            1 से 5 पहाड़ा
          </button>
          <button
            onClick={() => {
              sounds.playSnap(soundEnabled);
              setScene('SCENE_5_10');
            }}
            className={`px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              scene === 'SCENE_5_10'
                ? 'bg-gradient-to-r from-purple-500 to-sky-500 text-white shadow-md ring-2 ring-yellow-300'
                : 'text-white/80 hover:text-white'
            }`}
          >
            5 से 10 पहाड़ा
          </button>
          {onOpenSpelling && (
            <button
              onClick={() => {
                sounds.playSnap(soundEnabled);
                onOpenSpelling();
              }}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black bg-white/15 hover:bg-white/25 text-yellow-200 border border-white/25 transition-all cursor-pointer"
            >
              <BookOpen className="w-3 h-3" />
              <span>1–20 Spelling</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <div className="flex items-center gap-1 bg-amber-500/90 text-slate-950 font-black px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-xs sm:text-sm shadow-md border border-yellow-200">
            <Trophy className="w-3.5 h-3.5 fill-slate-950 text-slate-950" />
            <span>{score}</span>
          </div>

          <button
            onClick={onToggleSound}
            className="p-1 sm:p-1.5 rounded-full bg-black/65 hover:bg-black/85 border border-white/35 text-white active:scale-95 transition-transform cursor-pointer"
            title="Toggle Sound"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-yellow-300" />
            ) : (
              <VolumeX className="w-4 h-4 text-red-400" />
            )}
          </button>
        </div>
      </div>

      {/* 5-SECOND TEACHER FEEDBACK BANNER */}
      <div className="w-full max-w-5xl px-1 sm:px-2 z-20 shrink-0 min-h-[48px] sm:min-h-[60px] flex items-center justify-center mb-1">
        <AnimatePresence mode="wait">
          {feedback ? (
            <motion.div
              key={feedbackKey}
              initial={{ scale: 0.9, opacity: 0, y: -8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-3xl bg-gradient-to-r from-indigo-950/95 via-purple-900/95 to-blue-950/95 border-2 sm:border-3 border-yellow-400 rounded-2xl px-3 sm:px-5 py-1.5 sm:py-2 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <div className="px-2.5 sm:px-3.5 py-1 rounded-xl bg-yellow-400 text-red-950 font-black text-base sm:text-xl border-2 border-white shadow-md shrink-0 whitespace-nowrap">
                    {feedback.a} × {feedback.b} = {feedback.product}
                  </div>
                  <div className="flex flex-col text-left min-w-0">
                    <span className="text-sm sm:text-lg font-black text-yellow-300 truncate">
                      {feedback.spokenEnglish}
                    </span>
                    <span className="text-[11px] sm:text-xs font-bold text-white/90 truncate">
                      {feedback.hindiMeaning}!
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 bg-emerald-600/90 border border-emerald-300 text-white px-2 sm:px-2.5 py-1 rounded-xl text-[10px] sm:text-xs font-black shadow shrink-0">
                  <Volume2 className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
                  <span>शाबाश बच्चों!</span>
                </div>
              </div>

              <motion.div
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: FEEDBACK_DURATION_MS / 1000, ease: 'linear' }}
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-yellow-300 via-amber-400 to-emerald-400"
              />
            </motion.div>
          ) : (
            <motion.div
              key={`idle-prompt-${scene}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-3xl bg-black/50 border border-white/25 rounded-2xl px-3 sm:px-4 py-1.5 text-center backdrop-blur-xs"
            >
              <p className="text-[11px] sm:text-sm font-bold text-yellow-200 flex items-center justify-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-yellow-300 shrink-0" />
                <span>
                  {scene === 'SCENE_1_5' ? '1 से 5' : '5 से 10'} के पहाड़े में किसी भी बटन (जैसे 2×1=2) पर क्लिक करें — शिक्षिका &ldquo;Two one-zaa Two&rdquo; बोलेंगी!
                </span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* MAIN TABLES GRID (5 Columns for 1-5, 6 Columns for 5-10) */}
      <div
        id="math-table-grid"
        className="flex-1 w-full max-w-6xl flex items-stretch justify-center px-1 z-10 overflow-y-auto overflow-x-auto min-h-0"
      >
        <div
          className={`grid w-full h-full gap-1 sm:gap-2 my-auto items-stretch ${
            scene === 'SCENE_1_5'
              ? 'grid-cols-5 min-w-[460px] sm:min-w-0'
              : 'grid-cols-6 min-w-[540px] sm:min-w-0'
          }`}
        >
          {activeTables.map((tableNum) => {
            const theme = COLUMN_THEMES[tableNum] || COLUMN_THEMES[1];
            return (
              <div
                key={`table-col-${scene}-${tableNum}`}
                className="flex flex-col gap-0.5 sm:gap-1 bg-black/35 border border-white/20 rounded-xl sm:rounded-2xl p-1 sm:p-1.5 backdrop-blur-xs"
              >
                {/* Column Header */}
                <div
                  className={`w-full py-0.5 sm:py-1 px-1 rounded-lg border text-center font-black text-[10px] sm:text-xs md:text-sm shadow shrink-0 whitespace-nowrap ${theme.header}`}
                >
                  {tableNum} का पहाड़ा
                </div>

                {/* 10 Single-Line Clickable Equation Buttons (e.g. 2×1=2) */}
                <div className="flex-1 flex flex-col justify-between gap-0.5 sm:gap-1 min-h-0">
                  {MULTIPLIERS.map((mult) => {
                    const prod = tableNum * mult;
                    const key = `${tableNum}x${mult}`;
                    const isClicked = clickedKeys.has(key);
                    const isActive = feedback?.a === tableNum && feedback?.b === mult;

                    return (
                      <motion.button
                        key={key}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={() => handleRowClick(tableNum, mult)}
                        className={`relative flex-1 min-h-[24px] sm:min-h-[28px] w-full rounded-lg border bg-gradient-to-r ${theme.button} flex items-center justify-center px-1 cursor-pointer shadow-sm select-none touch-manipulation transition-all ${
                          isActive
                            ? 'ring-2 sm:ring-3 ring-yellow-300 brightness-115 scale-[1.03] z-10'
                            : isClicked
                            ? 'ring-1 ring-emerald-300/80'
                            : 'hover:brightness-110'
                        }`}
                      >
                        <span className="text-[11px] sm:text-sm md:text-base font-black text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)] whitespace-nowrap leading-none tracking-tight">
                          {tableNum}×{mult}={prod}
                        </span>

                        {isClicked && (
                          <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-emerald-600 text-yellow-300 absolute right-0.5 sm:right-1 shrink-0" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        id="math-table-footer"
        className="w-full max-w-6xl flex items-center justify-between px-2 pt-1 z-20 shrink-0 gap-2"
      >
        <button
          onClick={handleReset}
          className="px-2.5 py-1 rounded-full bg-black/60 hover:bg-black/80 border border-white/25 text-white/85 hover:text-white flex items-center gap-1 text-[11px] font-semibold active:scale-95 transition-all cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>रीसेट (Reset)</span>
        </button>

        <div className="text-[11px] sm:text-xs bg-blue-950/75 border border-blue-400/40 text-yellow-200 px-3 py-1 rounded-full font-bold">
          सीखे गए पहाड़े: {clickedKeys.size} / 100
        </div>

        <button
          onClick={() => {
            sounds.playSnap(soundEnabled);
            setScene(scene === 'SCENE_1_5' ? 'SCENE_5_10' : 'SCENE_1_5');
          }}
          className="px-2.5 sm:px-3 py-1 rounded-full bg-yellow-400 hover:bg-yellow-300 border border-white text-red-950 font-black text-[11px] sm:text-xs shadow active:scale-95 transition-all cursor-pointer"
        >
          {scene === 'SCENE_1_5' ? '5 से 10 पहाड़ा →' : '← 1 से 5 पहाड़ा'}
        </button>
      </div>
    </div>
  );
};
