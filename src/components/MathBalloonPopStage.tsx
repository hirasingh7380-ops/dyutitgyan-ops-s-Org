import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Volume2, VolumeX, Mic } from 'lucide-react';
import { sounds } from '../utils/audio';

interface MathBalloonPopStageProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBack: () => void;
}

interface BalloonItem {
  id: string;
  num: number;
  xBase: number; // percentage horizontally (6 - 84)
  y: number; // percentage from bottom (-25 to 112)
  speed: number;
  phase: number;
  paletteIndex: number;
  size: number;
}

// Realistic 3D glossy latex balloon palettes matching English BalloonPopStage colors
const REALISTIC_BALLOON_THEMES = [
  {
    name: 'Royal Purple',
    bodyGradient: 'radial-gradient(circle at 32% 28%, #d8b4fe 0%, #9333ea 45%, #4c1d95 92%)',
    textColor: 'text-yellow-300',
    knotColor: '#4c1d95',
    shadowColor: 'rgba(76, 29, 149, 0.45)',
  },
  {
    name: 'Amber Gold',
    bodyGradient: 'radial-gradient(circle at 32% 28%, #fef08a 0%, #facc15 45%, #d97706 92%)',
    textColor: 'text-red-700',
    knotColor: '#b45309',
    shadowColor: 'rgba(217, 119, 6, 0.45)',
  },
  {
    name: 'Rose Pink',
    bodyGradient: 'radial-gradient(circle at 32% 28%, #fbcfe8 0%, #ec4899 45%, #9d174d 92%)',
    textColor: 'text-white',
    knotColor: '#9d174d',
    shadowColor: 'rgba(157, 23, 77, 0.45)',
  },
  {
    name: 'Ruby Red',
    bodyGradient: 'radial-gradient(circle at 32% 28%, #fca5a5 0%, #ef4444 45%, #991b1b 92%)',
    textColor: 'text-yellow-300',
    knotColor: '#991b1b',
    shadowColor: 'rgba(153, 27, 27, 0.45)',
  },
  {
    name: 'Sky Blue',
    bodyGradient: 'radial-gradient(circle at 32% 28%, #bae6fd 0%, #0ea5e9 45%, #1d4ed8 92%)',
    textColor: 'text-white',
    knotColor: '#1e40af',
    shadowColor: 'rgba(29, 78, 216, 0.45)',
  },
  {
    name: 'Emerald Green',
    bodyGradient: 'radial-gradient(circle at 32% 28%, #a7f3d0 0%, #10b981 45%, #047857 92%)',
    textColor: 'text-yellow-300',
    knotColor: '#065f46',
    shadowColor: 'rgba(4, 120, 87, 0.45)',
  },
];

const CircularScoreSlider: React.FC<{
  score: number;
  targetNumber: number;
  onReplayVoice: () => void;
}> = ({ score, targetNumber, onReplayVoice }) => {
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const clampedScore = Math.max(0, score);
  const progressPercent = (clampedScore % 100) / 100;
  const strokeDashoffset = circumference - progressPercent * circumference;

  return (
    <button
      type="button"
      onClick={onReplayVoice}
      title="शिक्षिका की आवाज सुनें"
      className="relative flex items-center justify-center w-14 h-14 sm:w-18 sm:h-18 cursor-pointer active:scale-95 transition-transform"
    >
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 80 80">
        <circle
          cx="40"
          cy="40"
          r={radius}
          stroke="rgba(255, 255, 255, 0.35)"
          strokeWidth="7"
          fill="rgba(0, 0, 0, 0.4)"
        />
        <motion.circle
          cx="40"
          cy="40"
          r={radius}
          stroke="#ef4444"
          strokeWidth="7"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          strokeLinecap="round"
          fill="transparent"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-base sm:text-2xl font-black text-yellow-300 leading-none">
          {targetNumber}
        </span>
        <span className="text-[10px] sm:text-xs font-bold text-white leading-tight">
          {score}
        </span>
      </div>
    </button>
  );
};

function getNumbersForRange(mode: 'PART1' | 'PART2' | 'ALL'): number[] {
  if (mode === 'PART1') return Array.from({ length: 25 }, (_, i) => i + 1);
  if (mode === 'PART2') return Array.from({ length: 25 }, (_, i) => i + 26);
  return Array.from({ length: 50 }, (_, i) => i + 1);
}

export const MathBalloonPopStage: React.FC<MathBalloonPopStageProps> = ({
  soundEnabled,
  onToggleSound,
  onBack,
}) => {
  const [rangeMode, setRangeMode] = useState<'PART1' | 'PART2' | 'ALL'>('PART1');
  const activeNumbers = getNumbersForRange(rangeMode);

  const [targetNumber, setTargetNumber] = useState<number>(() => {
    const initialPool = getNumbersForRange('PART1');
    return initialPool[Math.floor(Math.random() * initialPool.length)];
  });

  const [score, setScore] = useState(0);
  const [balloons, setBalloons] = useState<BalloonItem[]>([]);
  const [popEffects, setPopEffects] = useState<
    { id: string; x: number; y: number; text: string; isCorrect: boolean }[]
  >([]);

  const poppedIdsRef = useRef<Set<string>>(new Set());

  function createRandomBalloon(
    seedKey: number | string,
    currentTarget: number,
    pool: number[],
    startY = -25
  ): BalloonItem {
    const isTarget = Math.random() < 0.48;
    let chosenNum = currentTarget;

    if (!isTarget) {
      const otherNumbers = pool.filter((n) => n !== currentTarget);
      chosenNum = otherNumbers[Math.floor(Math.random() * otherNumbers.length)] || currentTarget;
    }

    const paletteIdx = Math.floor(Math.random() * REALISTIC_BALLOON_THEMES.length);
    const randomXBase = 6 + Math.floor(Math.random() * 80);

    return {
      id: `m-balloon-${seedKey}-${Math.random()}`,
      num: chosenNum,
      xBase: randomXBase,
      y: startY,
      speed: 0.38 + Math.random() * 0.32,
      phase: Math.random() * Math.PI * 2,
      paletteIndex: paletteIdx,
      size: 80 + Math.floor(Math.random() * 26),
    };
  }

  // Speak target number immediately and repeat every 10s
  useEffect(() => {
    sounds.speakMathTargetNumber(targetNumber, soundEnabled);

    const timer = setInterval(() => {
      sounds.speakMathTargetNumber(targetNumber, soundEnabled);
    }, 10000);

    return () => clearInterval(timer);
  }, [targetNumber, soundEnabled]);

  // Initial balloon setup whenever target or range changes
  useEffect(() => {
    poppedIdsRef.current.clear();
    const pool = getNumbersForRange(rangeMode);
    const initialList: BalloonItem[] = [];
    for (let i = 0; i < 7; i++) {
      initialList.push(createRandomBalloon(i, targetNumber, pool, i * -18));
    }
    setBalloons(initialList);
  }, [targetNumber, rangeMode]);

  // Floating upward loop matching English BalloonPopStage
  useEffect(() => {
    const pool = getNumbersForRange(rangeMode);
    const interval = setInterval(() => {
      setBalloons((prev) => {
        const updated = prev.map((b) => ({
          ...b,
          y: b.y + b.speed,
        }));

        const remaining = updated.filter((b) => b.y < 112);

        while (remaining.length < 7) {
          remaining.push(
            createRandomBalloon(Date.now() + Math.random(), targetNumber, pool, -25 - Math.random() * 20)
          );
        }

        return remaining;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [targetNumber, rangeMode]);

  const handlePopBalloon = (balloon: BalloonItem, e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (poppedIdsRef.current.has(balloon.id)) return;
    poppedIdsRef.current.add(balloon.id);

    const isCorrect = balloon.num === targetNumber;
    sounds.speakMathBalloonPop(balloon.num, isCorrect, targetNumber, soundEnabled);

    const currentX = balloon.xBase + Math.sin(balloon.y * 0.08 + balloon.phase) * 3.5;

    if (isCorrect) {
      setScore((prev) => prev + 10);
      setTimeout(() => {
        const nextCandidates = activeNumbers.filter((n) => n !== targetNumber);
        const nextTarget =
          nextCandidates[Math.floor(Math.random() * nextCandidates.length)] || activeNumbers[0];
        setTargetNumber(nextTarget);
      }, 900);
    } else {
      setScore((prev) => Math.max(0, prev - 20));
    }

    const effectId = `pop-${Date.now()}-${Math.random()}`;
    setPopEffects((prev) => [
      ...prev,
      {
        id: effectId,
        x: currentX,
        y: balloon.y,
        text: isCorrect ? '+10' : '-20',
        isCorrect,
      },
    ]);

    setTimeout(() => {
      setPopEffects((prev) => prev.filter((item) => item.id !== effectId));
    }, 800);

    setBalloons((prev) => {
      const filtered = prev.filter((b) => b.id !== balloon.id);
      filtered.push(
        createRandomBalloon(Date.now(), targetNumber, activeNumbers, -25 - Math.random() * 15)
      );
      return filtered;
    });
  };

  const handleNextNumber = () => {
    sounds.playVictory(soundEnabled);
    const nextCandidates = activeNumbers.filter((n) => n !== targetNumber);
    const nextTarget =
      nextCandidates[Math.floor(Math.random() * nextCandidates.length)] || activeNumbers[0];
    setTargetNumber(nextTarget);
  };

  const handleRangeChange = (mode: 'PART1' | 'PART2' | 'ALL') => {
    sounds.playSnap(soundEnabled);
    setRangeMode(mode);
    const newNumbers = getNumbersForRange(mode);
    setTargetNumber(newNumbers[Math.floor(Math.random() * newNumbers.length)]);
  };

  const handleRepeatVoice = () => {
    sounds.speakMathTargetNumber(targetNumber, soundEnabled);
  };

  return (
    <div
      id="math-balloon-stage-container"
      className="relative w-full h-full max-h-[100dvh] overflow-hidden select-none flex flex-col justify-between min-h-0"
      style={{
        backgroundImage: 'radial-gradient(circle at 50% 30%, #87ceeb 0%, #a8e063 50%, #56ab2f 100%)',
      }}
    >
      {/* Sunny Park Scenery Background Layers (Matching English BalloonPopStage) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Soft Sunny Clouds */}
        <div className="absolute top-12 left-[12%] w-32 sm:w-44 h-12 sm:h-16 bg-white/45 rounded-full blur-[2px]" />
        <div className="absolute top-20 right-[15%] w-40 sm:w-56 h-14 sm:h-20 bg-white/40 rounded-full blur-[2px]" />
        <div className="absolute top-36 left-[42%] w-48 sm:w-64 h-14 sm:h-20 bg-white/30 rounded-full blur-sm" />
        {/* Left & Right Tree Trunks */}
        <div className="absolute bottom-0 left-[2%] w-10 sm:w-16 h-3/4 bg-amber-900/60 rounded-t-full" />
        <div className="absolute bottom-0 right-[2%] w-10 sm:w-16 h-3/4 bg-amber-900/60 rounded-t-full" />
        {/* Lush Green Grass Horizon */}
        <div className="absolute bottom-0 w-full h-16 sm:h-20 bg-gradient-to-t from-emerald-800 via-green-600 to-transparent" />
      </div>

      {/* TOP EMERALD HEADER BAR (Same style as English BalloonPopStage) */}
      <div
        id="math-balloon-header"
        className="relative z-20 w-full px-2 sm:px-5 py-1.5 sm:py-2 flex items-center justify-between max-w-6xl mx-auto bg-emerald-600/95 border-b-2 border-emerald-300 shadow-lg rounded-b-2xl gap-1.5 shrink-0"
      >
        {/* Left: Home button + Range Switcher */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              sounds.playPop(soundEnabled);
              onBack();
            }}
            className="bg-sky-400 border-2 border-white text-yellow-300 font-bold text-xs sm:text-lg px-2.5 sm:px-5 py-1 rounded-xl shadow cursor-pointer"
          >
            Home
          </motion.button>

          <div className="flex items-center bg-black/45 p-0.5 rounded-xl border border-white/25">
            <button
              onClick={() => handleRangeChange('PART1')}
              className={`px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg text-[10px] sm:text-xs font-black transition-all cursor-pointer ${
                rangeMode === 'PART1'
                  ? 'bg-yellow-400 text-red-950 shadow'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              1–25
            </button>
            <button
              onClick={() => handleRangeChange('PART2')}
              className={`px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg text-[10px] sm:text-xs font-black transition-all cursor-pointer ${
                rangeMode === 'PART2'
                  ? 'bg-yellow-400 text-red-950 shadow'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              26–50
            </button>
            <button
              onClick={() => handleRangeChange('ALL')}
              className={`px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg text-[10px] sm:text-xs font-black transition-all cursor-pointer ${
                rangeMode === 'ALL'
                  ? 'bg-yellow-400 text-red-950 shadow'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              1–50
            </button>
          </div>
        </div>

        {/* Center: Target Number + CircularScoreSlider */}
        <div id="math-target-number-banner" className="flex items-center gap-2 sm:gap-4 shrink-0">
          <span className="text-2xl sm:text-4xl font-black text-red-600 drop-shadow-[0_1px_1px_rgba(255,255,255,0.6)]">
            {targetNumber}
          </span>
          <CircularScoreSlider
            score={score}
            targetNumber={targetNumber}
            onReplayVoice={handleRepeatVoice}
          />
          <span className="text-2xl sm:text-4xl font-black text-red-600 drop-shadow-[0_1px_1px_rgba(255,255,255,0.6)]">
            {targetNumber}
          </span>
        </div>

        {/* Right: Voice Mic + Score + Sound + Next */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={handleRepeatVoice}
            className="p-1.5 sm:px-2.5 sm:py-1 rounded-xl bg-yellow-400 hover:bg-yellow-300 border-2 border-white text-red-950 font-black text-xs flex items-center gap-1 shadow cursor-pointer"
            title="शिक्षिका की आवाज दोबारा सुनें"
          >
            <Mic className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden md:inline">सुनें</span>
          </motion.button>

          <div className="flex flex-col items-center leading-tight">
            <span className="text-[10px] sm:text-xs font-bold text-yellow-300 uppercase">Score</span>
            <span className="text-sm sm:text-xl font-black text-white">{score}</span>
          </div>

          <button
            onClick={onToggleSound}
            className="p-1.5 rounded-xl bg-black/40 hover:bg-black/60 border border-white/40 text-white active:scale-95 transition-transform cursor-pointer"
            title="Toggle Sound"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-yellow-300" />
            ) : (
              <VolumeX className="w-4 h-4 text-red-400" />
            )}
          </button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleNextNumber}
            className="bg-sky-400 border-2 border-white text-yellow-300 font-bold text-xs sm:text-lg px-2.5 sm:px-5 py-1 rounded-xl shadow cursor-pointer"
          >
            Next
          </motion.button>
        </div>
      </div>

      {/* FLOATING REALISTIC 3D BALLOONS PLAYFIELD */}
      <div
        id="math-balloons-stage-area"
        className="relative flex-1 w-full z-10 overflow-hidden min-h-0"
      >
        {balloons.map((balloon) => {
          const xSway = balloon.xBase + Math.sin(balloon.y * 0.08 + balloon.phase) * 3.5;
          const theme =
            REALISTIC_BALLOON_THEMES[balloon.paletteIndex % REALISTIC_BALLOON_THEMES.length];
          const balloonWidth = balloon.size;
          const balloonHeight = balloon.size * 1.2;

          return (
            <div
              key={balloon.id}
              onPointerDown={(e) => handlePopBalloon(balloon, e)}
              className="absolute cursor-pointer select-none touch-manipulation transition-transform active:scale-90"
              style={{
                left: `${xSway}%`,
                bottom: `${balloon.y}%`,
                transform: `rotate(${Math.sin(balloon.phase + balloon.y * 0.05) * 4}deg)`,
              }}
            >
              <div className="relative flex flex-col items-center">
                {/* Realistic 3D Glossy Latex Balloon Body */}
                <div
                  className="rounded-[50%_50%_50%_50%/40%_40%_60%_60%] border-2 border-white/45 flex items-center justify-center relative overflow-hidden"
                  style={{
                    width: `${balloonWidth}px`,
                    height: `${balloonHeight}px`,
                    background: theme.bodyGradient,
                    boxShadow: `inset -8px -10px 18px rgba(0,0,0,0.4), inset 6px 8px 14px rgba(255,255,255,0.45), 0 10px 20px ${theme.shadowColor}`,
                  }}
                >
                  {/* Primary Specular Highlight (Glossy reflection like real latex) */}
                  <div className="absolute top-2.5 left-3 w-3.5 h-7 bg-white/55 rounded-full rotate-[-30deg] pointer-events-none blur-[0.5px]" />
                  {/* Soft Rim Highlight */}
                  <div className="absolute bottom-3 right-3 w-2.5 h-4 bg-white/25 rounded-full rotate-[35deg] pointer-events-none" />

                  <span
                    className={`font-black text-3xl sm:text-5xl ${theme.textColor} pointer-events-none leading-none`}
                    style={{
                      textShadow: '0 2px 6px rgba(0,0,0,0.55)',
                    }}
                  >
                    {balloon.num}
                  </span>
                </div>

                {/* Realistic Knot */}
                <div
                  className="w-3.5 h-2.5 rounded-b-md -mt-0.5 border border-black/20 shadow-sm"
                  style={{ backgroundColor: theme.knotColor }}
                />

                {/* Wavy Dangling String */}
                <svg className="w-4 h-10 -mt-0.5 overflow-visible pointer-events-none">
                  <path
                    d="M 8 0 Q 14 15 4 25 T 8 40"
                    fill="none"
                    stroke="rgba(0,0,0,0.4)"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          );
        })}

        {/* Floating Sparkles + Score Pop Burst */}
        <AnimatePresence>
          {popEffects.map((eff) => (
            <motion.div
              key={eff.id}
              initial={{ scale: 0.5, opacity: 1, y: 0 }}
              animate={{ scale: 1.5, opacity: 0, y: -30 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute z-30 pointer-events-none flex items-center gap-1"
              style={{
                left: `${eff.x}%`,
                bottom: `${eff.y}%`,
              }}
            >
              <Sparkles
                className={`w-6 h-6 ${eff.isCorrect ? 'text-yellow-300' : 'text-red-600'}`}
              />
              <span
                className={`text-2xl sm:text-3xl font-black drop-shadow-[0_2px_4px_rgba(0,0,0,0.75)] ${
                  eff.isCorrect ? 'text-yellow-300' : 'text-red-600'
                }`}
              >
                {eff.text}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
