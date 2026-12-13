import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Volume2, VolumeX, Sparkles, Trophy, CheckCircle2, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { sounds } from '../utils/audio';

interface HindiClickLetterStageProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBack: () => void;
}

interface HindiLetterInfo {
  letter: string;
  roman: string;
  category: 'स्वर' | 'व्यंजन';
  color: string;
}

const CARD_COLORS = [
  'from-rose-500 to-red-600 border-red-300',
  'from-amber-500 to-orange-600 border-amber-300',
  'from-yellow-500 to-amber-600 border-yellow-200',
  'from-emerald-500 to-green-600 border-emerald-300',
  'from-teal-500 to-cyan-600 border-teal-300',
  'from-sky-500 to-blue-600 border-sky-300',
  'from-indigo-500 to-blue-700 border-indigo-300',
  'from-purple-500 to-violet-600 border-purple-300',
  'from-fuchsia-500 to-pink-600 border-fuchsia-300',
  'from-pink-500 to-rose-600 border-pink-300',
];

const SWAR_RAW: Array<{ letter: string; roman: string }> = [
  { letter: 'अ', roman: 'a' },
  { letter: 'आ', roman: 'aa' },
  { letter: 'इ', roman: 'i' },
  { letter: 'ई', roman: 'ee' },
  { letter: 'उ', roman: 'u' },
  { letter: 'ऊ', roman: 'oo' },
  { letter: 'ऋ', roman: 'ri' },
  { letter: 'ए', roman: 'e' },
  { letter: 'ऐ', roman: 'ai' },
  { letter: 'ओ', roman: 'o' },
  { letter: 'औ', roman: 'au' },
  { letter: 'अं', roman: 'am' },
  { letter: 'अः', roman: 'aha' },
];

const VYANJAN_RAW: Array<{ letter: string; roman: string }> = [
  { letter: 'क', roman: 'ka' },
  { letter: 'ख', roman: 'kha' },
  { letter: 'ग', roman: 'ga' },
  { letter: 'घ', roman: 'gha' },
  { letter: 'ङ', roman: 'nga' },
  { letter: 'च', roman: 'cha' },
  { letter: 'छ', roman: 'chha' },
  { letter: 'ज', roman: 'ja' },
  { letter: 'झ', roman: 'jha' },
  { letter: 'ञ', roman: 'nya' },
  { letter: 'ट', roman: 'ta' },
  { letter: 'ठ', roman: 'tha' },
  { letter: 'ड', roman: 'da' },
  { letter: 'ढ', roman: 'dha' },
  { letter: 'ण', roman: 'na' },
  { letter: 'त', roman: 'ta' },
  { letter: 'थ', roman: 'tha' },
  { letter: 'द', roman: 'da' },
  { letter: 'ध', roman: 'dha' },
  { letter: 'न', roman: 'na' },
  { letter: 'प', roman: 'pa' },
  { letter: 'फ', roman: 'pha' },
  { letter: 'ब', roman: 'ba' },
  { letter: 'भ', roman: 'bha' },
  { letter: 'म', roman: 'ma' },
  { letter: 'य', roman: 'ya' },
  { letter: 'र', roman: 'ra' },
  { letter: 'ल', roman: 'la' },
  { letter: 'व', roman: 'va' },
  { letter: 'श', roman: 'sha' },
  { letter: 'ष', roman: 'shha' },
  { letter: 'स', roman: 'sa' },
  { letter: 'ह', roman: 'ha' },
  { letter: 'क्ष', roman: 'ksha' },
  { letter: 'त्र', roman: 'tra' },
  { letter: 'ज्ञ', roman: 'gya' },
];

const SWAR_LETTERS: HindiLetterInfo[] = SWAR_RAW.map((item, idx) => ({
  ...item,
  category: 'स्वर',
  color: CARD_COLORS[idx % CARD_COLORS.length],
}));

const VYANJAN_LETTERS: HindiLetterInfo[] = VYANJAN_RAW.map((item, idx) => ({
  ...item,
  category: 'व्यंजन',
  color: CARD_COLORS[idx % CARD_COLORS.length],
}));

const TOTAL_HINDI_LETTERS = SWAR_LETTERS.length + VYANJAN_LETTERS.length; // 49

export const HindiClickLetterStage: React.FC<HindiClickLetterStageProps> = ({
  soundEnabled,
  onToggleSound,
  onBack,
}) => {
  // Page 0 = स्वर (अ - अः); Page 1 = व्यंजन (क - ज्ञ)
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [clickedLetters, setClickedLetters] = useState<Set<string>>(new Set());
  const [score, setScore] = useState<number>(0);
  const [activeLetter, setActiveLetter] = useState<HindiLetterInfo | null>(null);
  const [popParticle, setPopParticle] = useState<{ id: number; letter: string } | null>(null);

  const displayedLetters = pageIndex === 0 ? SWAR_LETTERS : VYANJAN_LETTERS;

  const handleTileClick = (item: HindiLetterInfo) => {
    sounds.speakHindiLetterClick(item.letter, soundEnabled);
    setActiveLetter(item);

    if (!clickedLetters.has(item.letter)) {
      setClickedLetters((prev) => new Set(prev).add(item.letter));
      setScore((s) => s + 10);
      setPopParticle({ id: Date.now(), letter: item.letter });
      setTimeout(() => setPopParticle(null), 1200);
    }
  };

  const handleResetProgress = () => {
    sounds.playPop(soundEnabled);
    setClickedLetters(new Set());
    setScore(0);
    setActiveLetter(null);
  };

  const progressPercent = Math.round((clickedLetters.size / TOTAL_HINDI_LETTERS) * 100);

  return (
    <div
      id="hindi-click-stage-container"
      className="relative w-full h-full flex flex-col items-center justify-between p-1.5 sm:p-3 text-white select-none overflow-hidden min-h-0"
    >
      {/* Top Header Bar */}
      <div
        id="hindi-click-header"
        className="w-full flex items-center justify-between z-20 max-w-5xl px-1 sm:px-2 shrink-0 gap-1 sm:gap-2 mb-1"
      >
        {/* Back button */}
        <button
          onClick={() => {
            sounds.playPop(soundEnabled);
            onBack();
          }}
          className="px-2.5 sm:px-3 py-1 rounded-full bg-black/60 hover:bg-black/80 border border-white/30 text-yellow-300 flex items-center gap-1 text-xs sm:text-sm font-black active:scale-95 transition-all shadow-md cursor-pointer shrink-0"
          title="Back to Hindi Menu"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>वापस (Back)</span>
        </button>

        {/* Scene Switcher Tabs: स्वर (अ - अः) & व्यंजन (क - ज्ञ) */}
        <div className="flex items-center bg-black/70 p-0.5 rounded-full border border-white/30 shrink-0">
          <button
            onClick={() => {
              sounds.playSnap(soundEnabled);
              setPageIndex(0);
            }}
            className={`px-3 py-1 rounded-full text-xs font-black transition-all cursor-pointer ${
              pageIndex === 0
                ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-yellow-300 shadow-md ring-2 ring-yellow-400'
                : 'text-white/80 hover:text-white'
            }`}
          >
            स्वर (अ - अः)
          </button>
          <button
            onClick={() => {
              sounds.playSnap(soundEnabled);
              setPageIndex(1);
            }}
            className={`px-3 py-1 rounded-full text-xs font-black transition-all cursor-pointer ${
              pageIndex === 1
                ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-yellow-300 shadow-md ring-2 ring-yellow-400'
                : 'text-white/80 hover:text-white'
            }`}
          >
            व्यंजन (क - ज्ञ)
          </button>
        </div>

        {/* Score & Sound */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="flex items-center gap-1 bg-amber-500/90 text-slate-950 font-black px-2.5 py-0.5 sm:py-1 rounded-full text-xs sm:text-sm shadow-md border border-yellow-200">
            <Trophy className="w-3.5 h-3.5 fill-slate-950 text-slate-950" />
            <span>{score}</span>
          </div>

          <button
            onClick={onToggleSound}
            className="p-1 sm:p-1.5 rounded-full bg-black/60 hover:bg-black/80 border border-white/30 text-white active:scale-95 transition-transform cursor-pointer"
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

      {/* Sub-Header: Active Letter Card Banner & Stats */}
      <div className="w-full max-w-5xl flex items-center justify-between px-2 py-0.5 z-10 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-yellow-200">
            {pageIndex === 0 ? 'स्वर (अ से अः) दबाएं:' : 'व्यंजन (क से ज्ञ) दबाएं:'}
          </span>
          <span className="text-[11px] bg-blue-900/60 border border-blue-400/40 text-blue-200 px-2 py-0.5 rounded-full font-semibold">
            खोजी गईं: {clickedLetters.size} / {TOTAL_HINDI_LETTERS} ({progressPercent}%)
          </span>
        </div>

        {/* Active Letter Spoken Banner */}
        {activeLetter && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-1.5 bg-yellow-400 text-blue-950 px-3 py-0.5 rounded-full font-black text-xs sm:text-sm shadow-lg border border-white"
          >
            <Sparkles className="w-3.5 h-3.5 fill-blue-950" />
            <span>
              {activeLetter.letter} : {activeLetter.category} ({activeLetter.roman})
            </span>
          </motion.div>
        )}
      </div>

      {/* Main Grid: Swar (13) or Vyanjan (36) Tiles */}
      <div
        id="hindi-letter-tiles-grid"
        className="flex-1 w-full max-w-5xl flex items-center justify-center p-1 z-10 overflow-y-auto min-h-0"
      >
        <div
          className={`grid w-full h-full max-h-[70vh] my-auto gap-1.5 sm:gap-2.5 ${
            pageIndex === 0
              ? 'grid-cols-5 sm:grid-cols-7 max-w-4xl'
              : 'grid-cols-6 sm:grid-cols-9 max-w-5xl'
          }`}
        >
          {displayedLetters.map((item) => {
            const isClicked = clickedLetters.has(item.letter);
            const isSelected = activeLetter?.letter === item.letter;

            return (
              <motion.button
                key={item.letter}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => handleTileClick(item)}
                className={`group relative rounded-xl sm:rounded-2xl border-2 sm:border-3 transition-all flex flex-col items-center justify-center cursor-pointer shadow-md select-none touch-manipulation ${
                  pageIndex === 0
                    ? 'min-h-[54px] sm:min-h-[68px]'
                    : 'min-h-[42px] sm:min-h-[52px]'
                } ${item.color} bg-gradient-to-br ${
                  isSelected
                    ? 'ring-4 ring-yellow-300 scale-105 shadow-yellow-400/50 shadow-lg'
                    : isClicked
                    ? 'ring-2 ring-emerald-300/80 shadow-sm'
                    : 'hover:brightness-110'
                }`}
              >
                {/* Hindi Letter */}
                <span
                  className={`font-black text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] leading-none ${
                    pageIndex === 0
                      ? 'text-2xl sm:text-3xl md:text-4xl'
                      : 'text-lg sm:text-2xl md:text-3xl'
                  }`}
                >
                  {item.letter}
                </span>

                {/* Subtitle: Category & Roman Pronunciation */}
                <div className="flex items-center gap-1 text-[9px] sm:text-[11px] font-extrabold text-yellow-200 mt-0.5 leading-tight px-1 text-center truncate max-w-full">
                  <span>{item.category}</span>
                  <span className="opacity-75 hidden sm:inline">({item.roman})</span>
                </div>

                {/* Checked Badge */}
                {isClicked && (
                  <div className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 text-yellow-300">
                    <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-emerald-600 text-yellow-300" />
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Floating Star Animation for newly clicked letter */}
      <AnimatePresence>
        {popParticle && (
          <motion.div
            key={popParticle.id}
            initial={{ scale: 0.4, opacity: 1, y: 30 }}
            animate={{ scale: 1.5, opacity: 0, y: -40 }}
            exit={{ opacity: 0 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50 bg-yellow-400 text-blue-950 font-black text-xl sm:text-2xl px-5 py-2 rounded-2xl shadow-2xl border-2 border-white flex items-center gap-2"
          >
            <Sparkles className="w-6 h-6 fill-blue-950 animate-spin" />
            <span>+10 शाबाश! {popParticle.letter}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Bar: Next/Previous Scene Controls & Reset */}
      <div
        id="hindi-bottom-nav"
        className="w-full max-w-5xl flex items-center justify-between px-2 pt-1 z-20 shrink-0 gap-2"
      >
        <button
          onClick={handleResetProgress}
          className="px-2.5 py-1 rounded-full bg-black/60 hover:bg-black/80 border border-white/20 text-white/80 hover:text-white flex items-center gap-1 text-[11px] font-semibold active:scale-95 transition-all cursor-pointer"
          title="Reset Discovered Letters"
        >
          <RotateCcw className="w-3 h-3" />
          <span>रीसेट (Reset)</span>
        </button>

        <div className="flex items-center gap-2">
          {pageIndex === 1 ? (
            <button
              onClick={() => {
                sounds.playSnap(soundEnabled);
                setPageIndex(0);
              }}
              className="px-3.5 sm:px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-500 hover:to-indigo-600 border border-white text-yellow-300 font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-lg active:scale-95 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>पिछला: स्वर (अ - अः)</span>
            </button>
          ) : (
            <button
              onClick={() => {
                sounds.playSnap(soundEnabled);
                setPageIndex(1);
              }}
              className="px-3.5 sm:px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-600 to-pink-700 hover:from-purple-500 hover:to-pink-600 border border-white text-yellow-300 font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-lg active:scale-95 transition-all cursor-pointer"
            >
              <span>अगला: व्यंजन (क - ज्ञ)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
