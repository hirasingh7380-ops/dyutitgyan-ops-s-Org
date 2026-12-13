import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Volume2, VolumeX, Sparkles, Trophy, CheckCircle2, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { sounds } from '../utils/audio';

interface MathSpellingClickStageProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBack: () => void;
  onOpenTables?: () => void;
}

interface SpellingNumberItem {
  num: number;
  english: string;
  hindi: string;
  color: string;
}

const SPELLING_ITEMS: SpellingNumberItem[] = [
  { num: 1, english: 'One', hindi: 'एक', color: 'from-rose-500 to-red-600 border-red-300' },
  { num: 2, english: 'Two', hindi: 'दो', color: 'from-amber-500 to-orange-600 border-amber-300' },
  { num: 3, english: 'Three', hindi: 'तीन', color: 'from-yellow-500 to-amber-600 border-yellow-200' },
  { num: 4, english: 'Four', hindi: 'चार', color: 'from-emerald-500 to-green-600 border-emerald-300' },
  { num: 5, english: 'Five', hindi: 'पाँच', color: 'from-teal-500 to-cyan-600 border-teal-300' },
  { num: 6, english: 'Six', hindi: 'छह', color: 'from-sky-500 to-blue-600 border-sky-300' },
  { num: 7, english: 'Seven', hindi: 'सात', color: 'from-indigo-500 to-blue-700 border-indigo-300' },
  { num: 8, english: 'Eight', hindi: 'आठ', color: 'from-purple-500 to-violet-600 border-purple-300' },
  { num: 9, english: 'Nine', hindi: 'नौ', color: 'from-fuchsia-500 to-pink-600 border-fuchsia-300' },
  { num: 10, english: 'Ten', hindi: 'दस', color: 'from-pink-500 to-rose-600 border-pink-300' },
  { num: 11, english: 'Eleven', hindi: 'ग्यारह', color: 'from-red-500 to-rose-700 border-rose-300' },
  { num: 12, english: 'Twelve', hindi: 'बारह', color: 'from-orange-500 to-red-600 border-orange-300' },
  { num: 13, english: 'Thirteen', hindi: 'तेरह', color: 'from-amber-600 to-yellow-600 border-yellow-300' },
  { num: 14, english: 'Fourteen', hindi: 'चौदह', color: 'from-green-500 to-emerald-700 border-green-300' },
  { num: 15, english: 'Fifteen', hindi: 'पंद्रह', color: 'from-cyan-500 to-teal-700 border-cyan-300' },
  { num: 16, english: 'Sixteen', hindi: 'सोलह', color: 'from-blue-500 to-indigo-700 border-blue-300' },
  { num: 17, english: 'Seventeen', hindi: 'सत्रह', color: 'from-violet-500 to-purple-700 border-violet-300' },
  { num: 18, english: 'Eighteen', hindi: 'अठारह', color: 'from-purple-600 to-fuchsia-700 border-purple-300' },
  { num: 19, english: 'Nineteen', hindi: 'उन्नीस', color: 'from-pink-600 to-rose-700 border-pink-300' },
  { num: 20, english: 'Twenty', hindi: 'बीस', color: 'from-emerald-600 to-teal-800 border-emerald-300' },
];

const FEEDBACK_DURATION_MS = 5000;

export const MathSpellingClickStage: React.FC<MathSpellingClickStageProps> = ({
  soundEnabled,
  onToggleSound,
  onBack,
  onOpenTables,
}) => {
  const [clickedNumbers, setClickedNumbers] = useState<Set<number>>(new Set());
  const [score, setScore] = useState<number>(0);
  const [feedbackItem, setFeedbackItem] = useState<SpellingNumberItem | null>(null);
  const [feedbackKey, setFeedbackKey] = useState<number>(0);
  const feedbackTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (feedbackTimeoutRef.current !== null) {
        window.clearTimeout(feedbackTimeoutRef.current);
      }
    };
  }, []);

  const handleTileClick = (item: SpellingNumberItem) => {
    sounds.speakMathNumberSpelling(item.num, soundEnabled);

    if (feedbackTimeoutRef.current !== null) {
      window.clearTimeout(feedbackTimeoutRef.current);
    }

    setFeedbackItem(item);
    setFeedbackKey(Date.now());

    feedbackTimeoutRef.current = window.setTimeout(() => {
      setFeedbackItem(null);
      feedbackTimeoutRef.current = null;
    }, FEEDBACK_DURATION_MS);

    if (!clickedNumbers.has(item.num)) {
      setClickedNumbers((prev) => new Set(prev).add(item.num));
      setScore((s) => s + 10);
    }
  };

  const handleReset = () => {
    sounds.playPop(soundEnabled);
    if (feedbackTimeoutRef.current !== null) {
      window.clearTimeout(feedbackTimeoutRef.current);
      feedbackTimeoutRef.current = null;
    }
    setClickedNumbers(new Set());
    setScore(0);
    setFeedbackItem(null);
  };

  const formattedSpelledLetters = (word: string) => word.toUpperCase().split('').join(', ');

  return (
    <div
      id="math-spelling-click-stage"
      className="relative w-full h-full flex flex-col items-center justify-between p-1.5 sm:p-3 text-white select-none overflow-hidden min-h-0"
    >
      {/* Top Header Bar */}
      <div
        id="math-spelling-header"
        className="w-full flex items-center justify-between z-20 max-w-5xl px-1 sm:px-2 shrink-0 gap-2 mb-1"
      >
        <button
          onClick={() => {
            sounds.playPop(soundEnabled);
            onBack();
          }}
          className="px-2.5 sm:px-3.5 py-1 rounded-full bg-black/65 hover:bg-black/85 border border-white/35 text-yellow-300 flex items-center gap-1 text-xs sm:text-sm font-black active:scale-95 transition-all shadow-md cursor-pointer shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>वापस (Back)</span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="flex items-center gap-1.5 bg-black/60 px-3 sm:px-4 py-1 rounded-full border border-yellow-300/60 shadow-md">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-300" />
            <h1 className="text-xs sm:text-base font-black text-yellow-300 tracking-wide">
              1–20 Spelling
            </h1>
          </div>

          {onOpenTables && (
            <button
              onClick={() => {
                sounds.playSnap(soundEnabled);
                onOpenTables();
              }}
              className="px-2.5 sm:px-3.5 py-1 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:brightness-110 border border-yellow-300/80 text-yellow-200 text-xs sm:text-sm font-black shadow-md active:scale-95 transition-all cursor-pointer whitespace-nowrap"
            >
              पहाड़ा (1–10)
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <div className="flex items-center gap-1 bg-amber-500/90 text-slate-950 font-black px-2.5 py-0.5 sm:py-1 rounded-full text-xs sm:text-sm shadow-md border border-yellow-200">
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
      <div className="w-full max-w-5xl px-1 sm:px-2 z-20 shrink-0 min-h-[54px] sm:min-h-[68px] flex items-center justify-center mb-1">
        <AnimatePresence mode="wait">
          {feedbackItem ? (
            <motion.div
              key={feedbackKey}
              initial={{ scale: 0.9, opacity: 0, y: -8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="relative w-full max-w-3xl bg-gradient-to-r from-indigo-950/95 via-purple-900/95 to-blue-950/95 border-2 sm:border-3 border-yellow-400 rounded-2xl px-3 sm:px-5 py-1.5 sm:py-2 shadow-2xl overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-yellow-400 text-red-950 font-black text-xl sm:text-2xl flex items-center justify-center border-2 border-white shadow-md shrink-0">
                    {feedbackItem.num}
                  </div>
                  <div className="flex flex-col text-left">
                    <div className="flex flex-wrap items-center gap-1">
                      {feedbackItem.english.toUpperCase().split('').map((ch, idx) => (
                        <span
                          key={`${feedbackKey}-${idx}`}
                          className="inline-flex items-center justify-center min-w-[20px] sm:min-w-[26px] h-6 sm:h-7 px-1 rounded-md bg-red-600 border border-white text-yellow-300 font-black text-xs sm:text-sm shadow"
                        >
                          {ch}
                        </span>
                      ))}
                    </div>
                    <p className="text-[11px] sm:text-sm font-bold text-yellow-200 mt-0.5">
                      {formattedSpelledLetters(feedbackItem.english)} —{' '}
                      <span className="text-white font-black">{feedbackItem.english}</span>{' '}
                      means{' '}
                      <span className="text-yellow-300 font-black text-sm sm:text-base">{feedbackItem.hindi}</span>!
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 bg-emerald-600/90 border border-emerald-300 text-white px-2.5 py-1 rounded-xl text-[11px] sm:text-xs font-black shadow">
                  <Volume2 className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
                  <span>शाबाश बच्चों!</span>
                </div>
              </div>

              {/* 5-second visual countdown progress bar */}
              <motion.div
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: FEEDBACK_DURATION_MS / 1000, ease: 'linear' }}
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-yellow-300 via-amber-400 to-emerald-400"
              />
            </motion.div>
          ) : (
            <motion.div
              key="idle-prompt"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-2xl bg-black/45 border border-white/25 rounded-2xl px-4 py-2 text-center backdrop-blur-xs"
            >
              <p className="text-xs sm:text-sm font-bold text-yellow-200">
                One से Twenty तक किसी भी शब्द पर क्लिक करें — शिक्षिका स्पेलिंग और मतलब बोलेंगी!
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Main Grid: 20 Clickable Tiles (One to Twenty) */}
      <div
        id="math-spelling-grid"
        className="flex-1 w-full max-w-5xl flex items-center justify-center p-1 z-10 overflow-y-auto min-h-0"
      >
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-1.5 sm:gap-2.5 w-full max-w-4xl h-full max-h-[68vh] my-auto">
          {SPELLING_ITEMS.map((item) => {
            const isClicked = clickedNumbers.has(item.num);
            const isActive = feedbackItem?.num === item.num;

            return (
              <motion.button
                key={item.num}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => handleTileClick(item)}
                className={`group relative rounded-xl sm:rounded-2xl border-2 sm:border-3 transition-all flex items-center justify-center cursor-pointer shadow-md select-none touch-manipulation px-1.5 py-2 min-h-[52px] sm:min-h-[66px] bg-gradient-to-br ${item.color} ${
                  isActive
                    ? 'ring-4 ring-yellow-300 scale-105 shadow-yellow-400/60 shadow-xl'
                    : isClicked
                    ? 'ring-2 ring-emerald-300/80'
                    : 'hover:brightness-110'
                }`}
              >
                <span className="text-sm sm:text-lg md:text-xl lg:text-2xl font-black text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.65)] tracking-wide leading-tight text-center break-words max-w-full">
                  {item.english}
                </span>

                {isClicked && (
                  <div className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5">
                    <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-emerald-600 text-yellow-300" />
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        id="math-spelling-footer"
        className="w-full max-w-5xl flex items-center justify-between px-2 pt-1 z-20 shrink-0 gap-2"
      >
        <button
          onClick={handleReset}
          className="px-2.5 py-1 rounded-full bg-black/60 hover:bg-black/80 border border-white/25 text-white/85 hover:text-white flex items-center gap-1 text-[11px] font-semibold active:scale-95 transition-all cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>रीसेट (Reset)</span>
        </button>

        <div className="text-[11px] sm:text-xs bg-blue-950/75 border border-blue-400/40 text-yellow-200 px-3 py-1 rounded-full font-bold">
          सीखी गई स्पेलिंग: {clickedNumbers.size} / 20
        </div>
      </div>
    </div>
  );
};
