import React from 'react';
import { Play, Volume2, VolumeX, BookOpen, Mic, Trophy, Edit3, Sparkles, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { sounds } from '../utils/audio';
import { GameMode } from '../types';

interface HomeScreenProps {
  onStartGame: (mode: GameMode) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBack?: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onStartGame,
  soundEnabled,
  onToggleSound,
  onBack,
}) => {
  const [isPlayingTest, setIsPlayingTest] = React.useState(false);

  const handleSelectMode = (mode: GameMode) => {
    sounds.playVictory(soundEnabled);
    onStartGame(mode);
  };

  const handleTestVoice = () => {
    if (!soundEnabled) {
      onToggleSound();
    }
    setIsPlayingTest(true);
    sounds.speakTestGreeting(true);
    setTimeout(() => {
      setIsPlayingTest(false);
    }, 3000);
  };

  return (
    <div
      id="home-screen-container"
      className="relative w-full h-full flex flex-col items-center justify-between p-2 sm:p-4 text-white select-none overflow-y-auto overflow-x-hidden min-h-0"
    >
      {/* Top Bar with Sound Toggle & Voice Badge */}
      <div id="home-top-bar" className="w-full flex items-center justify-between z-20 max-w-5xl px-1 sm:px-2 shrink-0 mb-1">
        <div className="flex items-center gap-1.5 sm:gap-2">
          {onBack && (
            <button
              onClick={() => {
                sounds.playPop(soundEnabled);
                onBack();
              }}
              className="px-2.5 sm:px-3 py-1 rounded-full bg-black/60 hover:bg-black/80 border border-white/30 text-yellow-300 flex items-center gap-1 text-xs sm:text-sm font-black active:scale-95 transition-all shadow-md cursor-pointer"
              title="Back to Subjects"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>विषय (Subjects)</span>
            </button>
          )}

          <div className="flex items-center gap-1 bg-black/60 px-2.5 sm:px-3 py-1 rounded-full border border-white/20">
            <Trophy className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-300" />
            <span className="text-[11px] sm:text-sm font-bold text-yellow-300">English: 5 Games</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 bg-emerald-950/70 px-2.5 py-1 rounded-full border border-emerald-400/50 text-emerald-200 text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            <span>शिक्षिका आवाज Active</span>
          </div>
        </div>

        <button
          onClick={onToggleSound}
          className="px-2.5 sm:px-3 py-1 rounded-full bg-black/60 hover:bg-black/80 border border-white/30 text-white flex items-center gap-1 text-xs font-semibold active:scale-95 transition-transform"
        >
          {soundEnabled ? (
            <>
              <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-300" />
              <span>Sound: ON</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-400" />
              <span>Sound: OFF</span>
            </>
          )}
        </button>
      </div>

      {/* Main Home Screen Hero Content */}
      <div id="home-hero-content" className="my-auto flex flex-col items-center text-center z-20 max-w-5xl w-full px-1 sm:px-2 py-1">
        {/* Main Logo Blocks */}
        <div className="flex items-center gap-1 sm:gap-2 mb-0.5 sm:mb-1">
          <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-xl bg-red-600 border-2 border-white flex items-center justify-center font-black text-yellow-300 text-base sm:text-2xl shadow-md">
            W
          </div>
          <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-xl bg-amber-500 border-2 border-white flex items-center justify-center font-black text-white text-base sm:text-2xl shadow-md">
            O
          </div>
          <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-xl bg-red-600 border-2 border-white flex items-center justify-center font-black text-yellow-300 text-base sm:text-2xl shadow-md">
            R
          </div>
          <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-xl bg-blue-600 border-2 border-white flex items-center justify-center font-black text-white text-base sm:text-2xl shadow-md">
            D
          </div>
        </div>

        <h1 className="text-lg sm:text-2xl md:text-3xl font-black text-yellow-300 tracking-normal uppercase">
          WORD & ALPHABET GAME
        </h1>

        <p className="text-[10px] sm:text-xs font-semibold text-white/90 bg-black/60 border border-white/20 px-2.5 py-0.5 rounded-full mt-0.5 sm:mt-1">
          Kids Learning Game with Audio
        </p>

        {/* Game Mode Selection Cards */}
        <div className="grid grid-cols-2 landscape:grid-cols-5 sm:grid-cols-5 gap-2 w-full max-w-5xl mt-2 sm:mt-3">
          {/* Mode 1: Word Builder */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelectMode('WORD_BUILDER')}
            className="bg-red-600 active:bg-red-700 border-2 border-white rounded-2xl p-2 text-center flex flex-col items-center justify-between gap-1 shadow-md cursor-pointer h-28 sm:h-32"
          >
            <div className="flex items-center gap-1 text-yellow-300 font-bold text-[11px] sm:text-xs">
              <BookOpen className="w-3.5 h-3.5" />
              <span>BUILDER</span>
            </div>
            <p className="text-[10px] sm:text-xs font-medium text-white leading-tight">
              C + AT = CAT
            </p>
            <div className="w-full bg-yellow-300 text-red-900 border border-white py-1 rounded-lg font-bold text-[10px] sm:text-xs flex items-center justify-center gap-1">
              <Play className="w-3 h-3 fill-red-900" />
              <span>PLAY</span>
            </div>
          </motion.button>

          {/* Mode 2: Fill in the Blank */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelectMode('FILL_BLANK')}
            className="bg-sky-500 active:bg-sky-600 border-2 border-white rounded-2xl p-2 text-center flex flex-col items-center justify-between gap-1 shadow-md cursor-pointer h-28 sm:h-32"
          >
            <div className="flex items-center gap-1 text-yellow-300 font-bold text-[11px] sm:text-xs">
              <Edit3 className="w-3.5 h-3.5" />
              <span>BLANK</span>
            </div>
            <p className="text-[10px] sm:text-xs font-medium text-white leading-tight">
              A _ C _ E
            </p>
            <div className="w-full bg-yellow-300 text-sky-900 border border-white py-1 rounded-lg font-bold text-[10px] sm:text-xs flex items-center justify-center gap-1">
              <Play className="w-3 h-3 fill-sky-900" />
              <span>PLAY</span>
            </div>
          </motion.button>

          {/* Mode 3: Balloon Pop */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelectMode('BALLOON_POP')}
            className="bg-emerald-600 active:bg-emerald-700 border-2 border-white rounded-2xl p-2 text-center flex flex-col items-center justify-between gap-1 shadow-md cursor-pointer h-28 sm:h-32"
          >
            <div className="flex items-center gap-1 text-yellow-300 font-bold text-[11px] sm:text-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>BALLOON</span>
            </div>
            <p className="text-[10px] sm:text-xs font-medium text-white leading-tight">
              Pop Letters
            </p>
            <div className="w-full bg-yellow-300 text-emerald-900 border border-white py-1 rounded-lg font-bold text-[10px] sm:text-xs flex items-center justify-center gap-1">
              <Play className="w-3 h-3 fill-emerald-900" />
              <span>PLAY</span>
            </div>
          </motion.button>

          {/* Mode 4: Click The Letter */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelectMode('CLICK_LETTER')}
            className="bg-purple-600 active:bg-purple-700 border-2 border-white rounded-2xl p-2 text-center flex flex-col items-center justify-between gap-1 shadow-md cursor-pointer h-28 sm:h-32"
          >
            <div className="flex items-center gap-1 text-yellow-300 font-bold text-[11px] sm:text-xs">
              <Trophy className="w-3.5 h-3.5" />
              <span>LETTERS</span>
            </div>
            <p className="text-[10px] sm:text-xs font-medium text-white leading-tight">
              A-Z / a-z / चित्र
            </p>
            <div className="w-full bg-yellow-300 text-purple-900 border border-white py-1 rounded-lg font-bold text-[10px] sm:text-xs flex items-center justify-center gap-1">
              <Play className="w-3 h-3 fill-purple-900" />
              <span>PLAY</span>
            </div>
          </motion.button>

          {/* Mode 5: Match The Word */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelectMode('MATCH_WORD')}
            className="bg-amber-600 active:bg-amber-700 border-2 border-white rounded-2xl p-2 text-center flex flex-col items-center justify-between gap-1 shadow-md cursor-pointer h-28 sm:h-32"
          >
            <div className="flex items-center gap-1 text-yellow-300 font-bold text-[11px] sm:text-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>MATCH</span>
            </div>
            <p className="text-[10px] sm:text-xs font-medium text-white leading-tight">
              A ➔ Apple
            </p>
            <div className="w-full bg-yellow-300 text-amber-950 border border-white py-1 rounded-lg font-bold text-[10px] sm:text-xs flex items-center justify-center gap-1">
              <Play className="w-3 h-3 fill-amber-950" />
              <span>PLAY</span>
            </div>
          </motion.button>
        </div>

        {/* Interactive Teacher Voice Test & Primer Button */}
        <button
          onClick={handleTestVoice}
          className={`mt-2.5 sm:mt-3 flex items-center gap-2 text-xs sm:text-sm px-4 py-1.5 rounded-full border-2 shadow-lg transition-all cursor-pointer ${
            isPlayingTest
              ? 'bg-yellow-400 text-purple-950 border-white scale-105 font-black ring-4 ring-yellow-300/50'
              : 'bg-emerald-800 hover:bg-emerald-700 text-yellow-300 font-bold border-yellow-300 active:scale-95'
          }`}
          title="Click to test young teacher voice"
        >
          <Volume2 className={`w-4 h-4 ${isPlayingTest ? 'text-purple-950 animate-bounce' : 'text-yellow-300 animate-pulse'}`} />
          <span>
            {isPlayingTest
              ? '🔊 बोल रही हैं: "नमस्ते बच्चों!"'
              : '🔊 शिक्षिका आवाज (सुनें / Tap to Test Voice)'}
          </span>
        </button>
      </div>

      {/* Footer info */}
      <div id="home-footer-info" className="z-20 text-[10px] sm:text-xs text-white/80 font-medium bg-black/50 px-3 py-0.5 rounded-full border border-white/20">
        Android Landscape Game
      </div>
    </div>
  );
};