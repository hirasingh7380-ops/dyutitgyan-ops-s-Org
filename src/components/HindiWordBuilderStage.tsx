import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  Volume2,
  VolumeX,
  RotateCcw,
  Sparkles,
  Trophy,
  Flame,
  Home,
  ArrowRight,
} from 'lucide-react';
import { LetterTile, SuffixGroup } from '../types';
import {
  HINDI_WORD_BUILDER_LEVELS,
  HINDI_WORD_DETAILS,
} from '../data/hindiWordBuilderData';
import { sounds } from '../utils/audio';

interface HindiWordBuilderStageProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onHome: () => void;
  initialLevelIndex?: number;
}

export const HindiWordBuilderStage: React.FC<HindiWordBuilderStageProps> = ({
  soundEnabled,
  onToggleSound,
  onHome,
  initialLevelIndex = 0,
}) => {
  const [levelIndex, setLevelIndex] = useState<number>(initialLevelIndex);
  const [activeSuffixId, setActiveSuffixId] = useState<string | null>(null);
  const [suffixExplicitlyPicked, setSuffixExplicitlyPicked] = useState<boolean>(false);
  const [currentPrefix, setCurrentPrefix] = useState<LetterTile | null>(null);
  const [destroyedTiles, setDestroyedTiles] = useState<Set<string>>(new Set());
  const [score, setScore] = useState<number>(0);
  const [isDestroying, setIsDestroying] = useState<boolean>(false);
  const [destroyingWord, setDestroyingWord] = useState<string | null>(null);
  const [destroyingParts, setDestroyingParts] = useState<[string, string] | null>(null);

  const destroyTimerRef = useRef<number | null>(null);

  const currentLevel = HINDI_WORD_BUILDER_LEVELS[levelIndex] || HINDI_WORD_BUILDER_LEVELS[0];
  const suffixGroups = currentLevel.suffixGroups;
  const gridTiles = currentLevel.gridTiles;
  const activeSuffixGroup = activeSuffixId
    ? suffixGroups.find((g) => g.id === activeSuffixId) || null
    : null;

  const TOTAL_WORDS = 16;
  const isGameWon = destroyedTiles.size === TOTAL_WORDS;
  const hasNextLevel = levelIndex < HINDI_WORD_BUILDER_LEVELS.length - 1;

  // Speak intro when entering the stage
  useEffect(() => {
    const introTimer = window.setTimeout(() => {
      sounds.speakHindiWordBuilderIntro(soundEnabled);
    }, 250);
    return () => {
      window.clearTimeout(introTimer);
      if (destroyTimerRef.current) {
        window.clearTimeout(destroyTimerRef.current);
      }
    };
  }, []);

  // Victory confetti & audio
  useEffect(() => {
    if (!isGameWon) return;

    sounds.speakHindiWordBuilderVictory(soundEnabled);
    const duration = 3000;
    const end = Date.now() + duration;
    let rafId = 0;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
      });
      if (Date.now() < end) {
        rafId = requestAnimationFrame(frame);
      }
    };
    rafId = requestAnimationFrame(frame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isGameWon, soundEnabled]);

  const isPrefixOnRight = Boolean(currentLevel.isPrefixOnRight);

  // Evaluate formed Hindi word when both slots are placed
  useEffect(() => {
    if (!currentPrefix || !activeSuffixGroup || isDestroying) return;

    const formedWord = isPrefixOnRight
      ? `${activeSuffixGroup.text}${currentPrefix.letter}`
      : `${currentPrefix.letter}${activeSuffixGroup.text}`;

    if (activeSuffixGroup.validWords.includes(formedWord)) {
      setIsDestroying(true);
      setDestroyingWord(formedWord);
      setDestroyingParts(
        isPrefixOnRight
          ? [activeSuffixGroup.text, currentPrefix.letter]
          : [currentPrefix.letter, activeSuffixGroup.text]
      );

      const details = HINDI_WORD_DETAILS[formedWord];
      if (details) {
        sounds.speakHindiWordBuilderComplete(
          formedWord,
          details.audioKey,
          details.speech,
          soundEnabled
        );
      } else {
        sounds.playWordDestroy(soundEnabled);
      }

      const targetTileId = `${activeSuffixGroup.id}-${currentPrefix.letter}`;
      const activeGroupSnapshot = activeSuffixGroup;

      if (destroyTimerRef.current) {
        window.clearTimeout(destroyTimerRef.current);
      }

      destroyTimerRef.current = window.setTimeout(() => {
        setDestroyedTiles((prev) => {
          const next = new Set(prev).add(targetTileId);
          if (isPrefixOnRight) {
            const allDoneInGroup = activeGroupSnapshot.prefixes.every((p) =>
              next.has(`${activeGroupSnapshot.id}-${p}`)
            );
            if (allDoneInGroup) {
              setActiveSuffixId(null);
              setSuffixExplicitlyPicked(false);
            }
          }
          return next;
        });
        setScore((prev) => prev + 100);
        setCurrentPrefix(null);
        if (!isPrefixOnRight) {
          setSuffixExplicitlyPicked(false);
        }
        setIsDestroying(false);
        setDestroyingWord(null);
        setDestroyingParts(null);
      }, 2700);
    }
  }, [currentPrefix, activeSuffixGroup, isDestroying, isPrefixOnRight, soundEnabled]);

  const handleSwitchLevel = (newIndex: number) => {
    if (newIndex < 0 || newIndex >= HINDI_WORD_BUILDER_LEVELS.length) return;
    if (destroyTimerRef.current) {
      window.clearTimeout(destroyTimerRef.current);
    }
    const nextLvl = HINDI_WORD_BUILDER_LEVELS[newIndex];
    setLevelIndex(newIndex);
    setActiveSuffixId(null);
    setSuffixExplicitlyPicked(false);
    setCurrentPrefix(null);
    setDestroyedTiles(new Set());
    setIsDestroying(false);
    setDestroyingWord(null);
    setDestroyingParts(null);
    if (nextLvl?.isPrefixOnRight) {
      sounds.speakHindiWordBuilderRightFirstIntro(soundEnabled, nextLvl.level);
    } else {
      sounds.playSnap(soundEnabled);
    }
  };

  const handleSelectSuffix = (suffixId: string) => {
    if (isDestroying) return;
    if (isPrefixOnRight && activeSuffixId && activeSuffixId !== suffixId) {
      // In Level 6, keep the active right box locked until all 4 of its column words finish (or user clears slot)
      const activeDone = activeSuffixGroup?.prefixes.every((p) =>
        destroyedTiles.has(`${activeSuffixGroup.id}-${p}`)
      );
      if (!activeDone) {
        sounds.playFreezeError(soundEnabled);
        return;
      }
    }
    if (activeSuffixId === suffixId && suffixExplicitlyPicked) return;
    setActiveSuffixId(suffixId);
    setSuffixExplicitlyPicked(true);
    setCurrentPrefix(null);
    sounds.playSnap(soundEnabled);
  };

  const handleSelectPrefixTile = (tile: LetterTile) => {
    if (isDestroying || destroyedTiles.has(tile.id)) return;

    if (isPrefixOnRight) {
      // Level 6 rule: right-column tile must be placed first, and ONLY that column's 4 tiles are enabled
      if (!activeSuffixId || tile.groupId !== activeSuffixId) {
        sounds.playFreezeError(soundEnabled);
        return;
      }
      setCurrentPrefix(tile);
      sounds.playSnap(soundEnabled);
      return;
    }

    // If user explicitly picked a suffix from the right column first:
    if (suffixExplicitlyPicked && activeSuffixGroup) {
      // 1) Does the currently selected suffix group accept this prefix?
      const matchingTileId = `${activeSuffixGroup.id}-${tile.letter}`;
      if (
        activeSuffixGroup.prefixes.includes(tile.letter) &&
        !destroyedTiles.has(matchingTileId)
      ) {
        setCurrentPrefix({
          id: matchingTileId,
          letter: tile.letter,
          groupId: activeSuffixGroup.id,
          isCompleted: false,
        });
        sounds.playSnap(soundEnabled);
        return;
      }

      // 2) Or does the clicked tile belong to ANOTHER suffix group that has the SAME display letter (e.g. both Col 2 and Col 4 end in 'न')?
      const tileGroup = suffixGroups.find((g) => g.id === tile.groupId);
      if (tileGroup && tileGroup.text === activeSuffixGroup.text) {
        setActiveSuffixId(tileGroup.id);
        setCurrentPrefix(tile);
        sounds.playSnap(soundEnabled);
        return;
      }
    }

    // Default behavior (mirrors English Word Builder): align suffix with the clicked tile's group
    if (activeSuffixId !== tile.groupId) {
      setActiveSuffixId(tile.groupId);
    }
    setSuffixExplicitlyPicked(false);
    setCurrentPrefix(tile);
    sounds.playSnap(soundEnabled);
  };

  const handleClearPrefix = () => {
    if (isDestroying || !currentPrefix) return;
    setCurrentPrefix(null);
    sounds.playPop(soundEnabled);
  };

  const handleClearSuffix = () => {
    if (isDestroying || !activeSuffixId) return;
    setActiveSuffixId(null);
    setSuffixExplicitlyPicked(false);
    setCurrentPrefix(null);
    sounds.playPop(soundEnabled);
  };

  const handleReset = () => {
    if (destroyTimerRef.current) {
      window.clearTimeout(destroyTimerRef.current);
    }
    setActiveSuffixId(null);
    setSuffixExplicitlyPicked(false);
    setCurrentPrefix(null);
    setDestroyedTiles(new Set());
    setScore(0);
    setIsDestroying(false);
    setDestroyingWord(null);
    setDestroyingParts(null);
    sounds.playPop(soundEnabled);
  };

  const handlePrefixDragEnd = (tile: LetterTile, dropX: number, dropY: number) => {
    const dropBox = document.getElementById('hindi-dropbox-main-frame');
    if (dropBox) {
      const rect = dropBox.getBoundingClientRect();
      if (
        dropX >= rect.left - 60 &&
        dropX <= rect.right + 60 &&
        dropY >= rect.top - 60 &&
        dropY <= rect.bottom + 60
      ) {
        handleSelectPrefixTile(tile);
      }
    }
  };

  const handleSuffixDragEnd = (suffixId: string, dropX: number, dropY: number) => {
    const dropBox = document.getElementById('hindi-dropbox-main-frame');
    if (dropBox) {
      const rect = dropBox.getBoundingClientRect();
      if (
        dropX >= rect.left - 60 &&
        dropX <= rect.right + 60 &&
        dropY >= rect.top - 60 &&
        dropY <= rect.bottom + 60
      ) {
        handleSelectSuffix(suffixId);
      }
    }
  };

  const handleDropZoneDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const data = e.dataTransfer.getData('text/plain');
    if (!data) return;
    try {
      const parsed = JSON.parse(data);
      if (parsed.type === 'SUFFIX') {
        handleSelectSuffix(parsed.id);
      } else if (parsed.type === 'PREFIX') {
        handleSelectPrefixTile(parsed.tile);
      }
    } catch {
      // Ignore invalid drag payload
    }
  };

  const percentage = Math.round((destroyedTiles.size / TOTAL_WORDS) * 100);
  const wordDetails = destroyingWord ? HINDI_WORD_DETAILS[destroyingWord] : null;
  const isTwoCharPrefix = currentLevel.level === 2 || currentLevel.level === 4;
  const isThreeCharPrefix = isPrefixOnRight;
  const isLongLeftTile = currentLevel.level === 13;
  const nextSuggestedRightGroupId = isPrefixOnRight
    ? suffixGroups.find((g) =>
        g.prefixes.some((p) => !destroyedTiles.has(`${g.id}-${p}`))
      )?.id || null
    : null;

  return (
    <div id="hindi-word-builder-wrapper" className="w-full h-full flex flex-col select-none overflow-hidden">
      {/* Header Bar */}
      <header
        id="hindi-wb-header-bar"
        className="w-full bg-black/60 border-b border-white/20 px-2.5 py-1.5 sm:px-5 sm:py-2 flex items-center justify-between text-white select-none z-20 shrink-0 gap-2"
      >
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-red-600 border border-white flex items-center justify-center font-black text-yellow-300 text-sm sm:text-base shrink-0">
            श
          </div>
          <div className="min-w-0">
            <h1 className="text-xs sm:text-sm font-bold text-yellow-300 leading-tight whitespace-nowrap truncate">
              शब्द जोड़ ({currentLevel.title})
            </h1>
            <p className="text-[10px] text-white/80 font-normal leading-none mt-0.5 hidden md:block truncate">
              {activeSuffixGroup
                ? `लक्ष्य अक्षर: ${activeSuffixGroup.text}`
                : currentLevel.subtitle}
            </p>
          </div>
        </div>

        {/* Level Switcher Buttons */}
        <div className="flex items-center gap-1 bg-black/50 p-0.5 rounded-lg border border-white/25 overflow-x-auto max-w-[44vw] sm:max-w-none shrink-0">
          {HINDI_WORD_BUILDER_LEVELS.map((lvl, idx) => (
            <button
              key={lvl.level}
              type="button"
              onClick={() => handleSwitchLevel(idx)}
              className={`px-2 sm:px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-black transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                levelIndex === idx
                  ? 'bg-red-600 text-yellow-300 border border-white/80 shadow'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              स्तर {lvl.level}
            </button>
          ))}
        </div>

        {/* Score & Progress */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <div className="flex items-center gap-1 bg-black/50 px-2 sm:px-2.5 py-1 rounded-full border border-white/20 text-xs">
            <Trophy className="w-3.5 h-3.5 text-yellow-300" />
            <span className="text-[10px] text-white/70 font-semibold hidden sm:inline">Score:</span>
            <span className="font-bold text-yellow-300 tabular-nums">{score}</span>
          </div>

          <div className="hidden lg:flex flex-col w-24 sm:w-28 gap-0.5">
            <div className="flex justify-between items-center text-[10px] font-semibold text-white/90">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-yellow-300" /> प्रगति
              </span>
              <span className="text-yellow-300 tabular-nums">
                {destroyedTiles.size}/{TOTAL_WORDS}
              </span>
            </div>
            <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden border border-white/20">
              <div
                className="bg-yellow-300 h-full transition-all duration-300 ease-out rounded-full"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-1 bg-black/50 px-2 py-1 rounded-full border border-white/20 text-xs">
            <Flame className="w-3.5 h-3.5 text-red-500" />
            <span className="font-bold text-yellow-300 tabular-nums">
              {destroyedTiles.size}/{TOTAL_WORDS}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            onClick={() => {
              sounds.playPop(soundEnabled);
              onHome();
            }}
            className="p-1.5 rounded-lg bg-black/50 hover:bg-black/70 border border-white/20 text-white active:scale-95 cursor-pointer"
            title="Home"
          >
            <Home className="w-4 h-4 text-yellow-300" />
          </button>

          <button
            onClick={onToggleSound}
            className="p-1.5 rounded-lg bg-black/50 hover:bg-black/70 border border-white/20 text-white active:scale-95 cursor-pointer"
            title="Sound"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-yellow-300" />
            ) : (
              <VolumeX className="w-4 h-4 text-white/50" />
            )}
          </button>

          <button
            onClick={handleReset}
            className="px-2 sm:px-2.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 border border-white text-yellow-300 text-xs font-bold active:scale-95 flex items-center gap-1 cursor-pointer whitespace-nowrap"
            title="Reset"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </header>

      {/* Main Landscape Game Stage */}
      <main
        id="hindi-wb-landscape-stage"
        className="flex-1 flex flex-row items-center justify-between w-full h-[calc(100vh-56px)] overflow-hidden px-3 sm:px-8 gap-2 sm:gap-4"
      >
        {/* LEFT COLUMN: 4x4 Matrix of Hindi Akshar Tiles */}
        <div
          id="hindi-left-prefix-container"
          className="relative z-30 flex flex-col justify-center items-center select-none overflow-visible touch-none"
        >
          <div
            id="hindi-prefix-grid-4x4"
            className="grid grid-cols-4 gap-1.5 sm:gap-3 md:gap-3.5 lg:gap-4 overflow-visible"
          >
            {gridTiles.map((row, rowIndex) =>
              row.map((item, colIndex) => {
                const tileId = `${item.groupId}-${item.letter}`;
                const isDestroyed = destroyedTiles.has(tileId);

                const tile: LetterTile = {
                  id: tileId,
                  letter: item.letter,
                  groupId: item.groupId,
                  isCompleted: isDestroyed,
                };

                const sizeClasses = isLongLeftTile
                  ? 'w-15 h-11 sm:w-19 sm:h-14 md:w-23 md:h-16 lg:w-28 lg:h-19 text-sm sm:text-lg md:text-2xl lg:text-3xl'
                  : isThreeCharPrefix
                  ? 'w-14 h-11 sm:w-18 sm:h-14 md:w-22 md:h-16 lg:w-26 lg:h-19 text-base sm:text-xl md:text-2xl lg:text-3xl'
                  : isTwoCharPrefix
                  ? 'w-14 h-11 sm:w-18 sm:h-14 md:w-22 md:h-16 lg:w-26 lg:h-19 text-lg sm:text-2xl md:text-3xl'
                  : 'w-13 h-11 sm:w-16 sm:h-14 md:w-20 md:h-16 lg:w-24 lg:h-19 text-2xl sm:text-3xl md:text-4xl';

                const isLeftTileEnabled =
                  !isPrefixOnRight || (activeSuffixId !== null && item.groupId === activeSuffixId);

                if (isDestroyed) {
                  return (
                    <div
                      key={`hindi-destroyed-l${currentLevel.level}-${rowIndex}-${colIndex}`}
                      className={`${sizeClasses} rounded-xl sm:rounded-2xl bg-black/30 border-2 border-white/40 backdrop-blur-xs flex items-center justify-center opacity-30 pointer-events-none`}
                    />
                  );
                }

                return (
                  <motion.button
                    type="button"
                    key={`hindi-tile-l${currentLevel.level}-${tileId}-${rowIndex}-${colIndex}`}
                    drag={isLeftTileEnabled}
                    dragSnapToOrigin
                    dragElastic={0}
                    dragMomentum={false}
                    whileDrag={isLeftTileEnabled ? { scale: 1.2, zIndex: 9999 } : undefined}
                    whileHover={isLeftTileEnabled ? { scale: 1.06 } : undefined}
                    whileTap={isLeftTileEnabled ? { scale: 0.95 } : { scale: 0.98 }}
                    onDragStart={() => {
                      if (isLeftTileEnabled) sounds.playPop(soundEnabled);
                    }}
                    onDragEnd={(_e, info) => {
                      if (isLeftTileEnabled) handlePrefixDragEnd(tile, info.point.x, info.point.y);
                    }}
                    onClick={() => handleSelectPrefixTile(tile)}
                    className={`${sizeClasses} rounded-xl sm:rounded-2xl bg-red-600 border-2 sm:border-4 border-white flex items-center justify-center text-yellow-300 font-black shadow-xl select-none touch-none whitespace-nowrap transition-opacity ${
                      !isLeftTileEnabled
                        ? 'opacity-45 grayscale-[30%] cursor-not-allowed'
                        : isPrefixOnRight
                        ? 'ring-2 sm:ring-3 ring-yellow-300 cursor-grab active:cursor-grabbing hover:bg-red-500 shadow-[0_0_16px_rgba(253,224,71,0.5)]'
                        : 'cursor-grab active:cursor-grabbing hover:bg-red-500'
                    }`}
                    style={{
                      boxShadow:
                        'inset 0 3px 6px rgba(255,255,255,0.4), 0 6px 14px rgba(0,0,0,0.3)',
                      touchAction: 'none',
                    }}
                  >
                    {item.letter}
                  </motion.button>
                );
              })
            )}
          </div>
        </div>

        {/* CENTER-UPPER AREA: Yellow Drop Box with Blue Border & 2 Red White-Bordered Slots */}
        <div
          id="hindi-center-dropbox-stage"
          className="flex-1 flex flex-col items-center justify-start self-start mt-4 sm:mt-8 md:mt-10 select-none z-10"
        >
          <div
            id="hindi-dropbox-main-frame"
            onDragOver={(e) => {
              e.preventDefault();
              e.dataTransfer.dropEffect = 'copy';
            }}
            onDrop={handleDropZoneDrop}
            className={`border-4 sm:border-6 md:border-8 border-blue-600 bg-yellow-300 p-2 sm:p-3.5 pr-4 sm:pr-7 rounded-2xl sm:rounded-3xl shadow-2xl flex items-center justify-center gap-2 sm:gap-3.5 transition-all ${
              isDestroying ? 'animate-pulse ring-4 ring-yellow-400' : ''
            }`}
            style={{
              boxShadow:
                '0 12px 28px rgba(0,0,0,0.35), inset 0 3px 6px rgba(255,255,255,0.7)',
            }}
          >
            {/* Left Slot: Shows currentPrefix in levels 1-5, or right-column prefix (पु/दु/गु/कु) in Level 6 */}
            <button
              type="button"
              id="hindi-slot-prefix"
              onClick={isPrefixOnRight ? handleClearSuffix : handleClearPrefix}
              title={
                (isPrefixOnRight ? activeSuffixGroup : currentPrefix)
                  ? 'हटाने के लिए दबाएं'
                  : undefined
              }
              className={`${
                isPrefixOnRight
                  ? 'w-14 h-12 sm:w-20 sm:h-16 md:w-24 md:h-20 lg:w-28 lg:h-22 text-2xl sm:text-4xl md:text-5xl'
                  : isLongLeftTile
                  ? 'w-18 h-12 sm:w-24 sm:h-16 md:w-30 md:h-20 lg:w-34 lg:h-22 text-base sm:text-2xl md:text-3xl lg:text-4xl'
                  : isTwoCharPrefix
                  ? 'w-16 h-12 sm:w-22 sm:h-16 md:w-28 md:h-20 lg:w-32 lg:h-22 text-xl sm:text-3xl md:text-4xl'
                  : 'w-14 h-12 sm:w-20 sm:h-16 md:w-24 md:h-20 lg:w-28 lg:h-22 text-2xl sm:text-4xl md:text-5xl'
              } rounded-xl sm:rounded-2xl bg-red-600 border-2 sm:border-4 border-white flex items-center justify-center text-yellow-300 font-black shadow-lg transition-all whitespace-nowrap ${
                (isPrefixOnRight ? activeSuffixGroup : currentPrefix)
                  ? 'cursor-pointer hover:bg-red-500'
                  : 'cursor-default'
              }`}
              style={{
                boxShadow:
                  'inset 0 3px 6px rgba(255,255,255,0.4), 0 4px 10px rgba(0,0,0,0.3)',
              }}
            >
              {isPrefixOnRight
                ? activeSuffixGroup
                  ? activeSuffixGroup.text
                  : ''
                : currentPrefix
                ? currentPrefix.letter
                : ''}
            </button>

            {/* Right Slot: Shows activeSuffixGroup in levels 1-5, or left-column word part in Level 6 */}
            <button
              type="button"
              id="hindi-slot-suffix"
              onClick={isPrefixOnRight ? handleClearPrefix : handleClearSuffix}
              title={
                (isPrefixOnRight ? currentPrefix : activeSuffixGroup)
                  ? 'हटाने के लिए दबाएं'
                  : undefined
              }
              className={`${
                isPrefixOnRight
                  ? 'w-18 h-12 sm:w-24 sm:h-16 md:w-30 md:h-20 lg:w-34 lg:h-22 text-lg sm:text-2xl md:text-4xl'
                  : 'w-14 h-12 sm:w-20 sm:h-16 md:w-24 md:h-20 lg:w-28 lg:h-22 text-2xl sm:text-4xl md:text-5xl'
              } rounded-xl sm:rounded-2xl bg-red-600 border-2 sm:border-4 border-white flex items-center justify-center text-yellow-300 font-black shadow-lg transition-all whitespace-nowrap ${
                (isPrefixOnRight ? currentPrefix : activeSuffixGroup)
                  ? 'cursor-pointer hover:bg-red-500'
                  : 'cursor-default'
              }`}
              style={{
                boxShadow:
                  'inset 0 3px 6px rgba(255,255,255,0.4), 0 4px 10px rgba(0,0,0,0.3)',
              }}
            >
              {isPrefixOnRight
                ? currentPrefix
                  ? currentPrefix.letter
                  : ''
                : activeSuffixGroup
                ? activeSuffixGroup.text
                : ''}
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: 4 Suffix/Prefix Tiles */}
        <div
          id="hindi-right-suffix-container"
          className="relative z-30 flex flex-col justify-center items-center select-none overflow-visible touch-none"
        >
          <div
            id="hindi-suffix-column-list"
            className="flex flex-col gap-2.5 sm:gap-3.5 md:gap-4 overflow-visible"
          >
            {suffixGroups.map((group: SuffixGroup) => {
              const isActive = activeSuffixId === group.id;
              const groupTileIds = group.prefixes.map((p) => `${group.id}-${p}`);
              const completedCount = groupTileIds.filter((id) =>
                destroyedTiles.has(id)
              ).length;
              const isGroupAllCompleted = completedCount === group.prefixes.length;
              const isRightTileLocked =
                isPrefixOnRight && activeSuffixId !== null && !isActive && !isGroupAllCompleted;
              const isNextSuggested =
                isPrefixOnRight && activeSuffixId === null && group.id === nextSuggestedRightGroupId;

              return (
                <motion.button
                  type="button"
                  key={`hindi-suffix-${group.id}`}
                  id={`hindi-suffix-btn-${group.id}`}
                  drag={!isGroupAllCompleted && !isRightTileLocked}
                  dragSnapToOrigin
                  dragElastic={0}
                  dragMomentum={false}
                  whileDrag={!isRightTileLocked ? { scale: 1.2, zIndex: 9999 } : undefined}
                  whileHover={!isRightTileLocked ? { scale: 1.06 } : undefined}
                  whileTap={!isRightTileLocked ? { scale: 0.94 } : undefined}
                  onDragStart={() => {
                    if (!isRightTileLocked) sounds.playPop(soundEnabled);
                  }}
                  onDragEnd={(_e, info) => {
                    if (!isRightTileLocked) handleSuffixDragEnd(group.id, info.point.x, info.point.y);
                  }}
                  onClick={() => handleSelectSuffix(group.id)}
                  className={`w-14 h-11 sm:w-20 sm:h-14 md:w-24 md:h-17 lg:w-28 lg:h-19 rounded-xl sm:rounded-2xl border-2 sm:border-4 border-white flex items-center justify-center font-black text-2xl sm:text-3xl md:text-4xl shadow-xl select-none touch-none whitespace-nowrap ${
                    isGroupAllCompleted
                      ? 'bg-red-950/60 text-yellow-300/40 border-white/50 opacity-50 pointer-events-none'
                      : isRightTileLocked
                      ? 'bg-red-600 text-yellow-300 opacity-45 cursor-not-allowed'
                      : isActive
                      ? 'bg-red-600 text-yellow-300 ring-4 ring-yellow-300 scale-105 shadow-yellow-400/50 cursor-grab active:cursor-grabbing'
                      : isNextSuggested
                      ? 'bg-red-600 text-yellow-300 ring-4 ring-yellow-300 animate-pulse cursor-grab active:cursor-grabbing hover:bg-red-500'
                      : 'bg-red-600 text-yellow-300 hover:bg-red-500 cursor-grab active:cursor-grabbing'
                  }`}
                  style={{
                    boxShadow:
                      'inset 0 3px 6px rgba(255,255,255,0.4), 0 6px 14px rgba(0,0,0,0.3)',
                    touchAction: 'none',
                  }}
                >
                  {group.text}
                </motion.button>
              );
            })}
          </div>
        </div>
      </main>

      {/* Word Formed Explosion Modal */}
      <AnimatePresence>
        {isDestroying && destroyingWord && (
          <motion.div
            id="hindi-word-destroy-overlay"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: [1, 1.05, 1], opacity: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-black/85 backdrop-blur-xs p-4 select-none pointer-events-auto"
          >
            <div className="flex flex-col items-center gap-2 bg-red-600 border-4 sm:border-8 border-white px-6 py-4 sm:px-10 sm:py-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] text-center max-w-md w-full relative">
              <div className="flex items-center gap-3">
                <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-300 animate-spin" />
                <span className="text-4xl sm:text-6xl font-black text-yellow-300 tracking-wide drop-shadow-lg">
                  {destroyingWord}
                </span>
                <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-300 animate-spin" />
              </div>

              {destroyingParts && (
                <div className="bg-yellow-300 text-red-900 border-2 border-white px-4 py-1.5 rounded-full font-black text-lg sm:text-2xl shadow-md mt-1">
                  {destroyingParts[0]} + {destroyingParts[1]} = {destroyingWord}
                  {wordDetails?.meaning ? ` (${wordDetails.meaning})` : ''}
                </div>
              )}

              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center gap-1.5 text-yellow-200 text-xs sm:text-sm font-bold bg-black/40 px-3 py-1 rounded-full border border-white/20">
                  <Volume2 className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
                  <span>शिक्षिका आवाज</span>
                </div>
                {wordDetails && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      sounds.speakHindiWordBuilderComplete(
                        destroyingWord,
                        wordDetails.audioKey,
                        wordDetails.speech,
                        soundEnabled
                      );
                    }}
                    className="flex items-center gap-1 text-xs font-bold bg-yellow-400 text-red-950 px-2.5 py-1 rounded-full border border-white active:scale-95 cursor-pointer shadow"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>फिर से सुनें</span>
                  </button>
                )}
              </div>

              <div className="w-full bg-black/40 h-2.5 rounded-full mt-2 overflow-hidden border border-white/40">
                <motion.div
                  initial={{ width: '100%' }}
                  animate={{ width: '0%' }}
                  transition={{ duration: 2.7, ease: 'linear' }}
                  className="bg-yellow-300 h-full rounded-full"
                />
              </div>
            </div>

            <p className="text-lg sm:text-2xl font-black text-yellow-300 tracking-wide mt-3 drop-shadow-md">
              💥 शाबाश! शब्द बन गया! +100 PTS
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Victory Modal when all 16 Hindi words are formed */}
      {isGameWon && (
        <div
          id="hindi-wb-victory-backdrop"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 select-none"
        >
          <motion.div
            id="hindi-wb-victory-card"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md bg-white border-4 border-yellow-400 rounded-3xl p-6 shadow-2xl text-center text-slate-900 flex flex-col items-center gap-4 relative overflow-hidden"
          >
            <div className="w-20 h-20 rounded-3xl bg-yellow-400 border-4 border-white flex items-center justify-center shadow-xl ring-4 ring-yellow-400/40 animate-bounce">
              <Trophy className="w-12 h-12 text-red-600" />
            </div>

            <div className="flex items-center gap-1.5 text-red-700 font-black text-xs uppercase tracking-wider bg-yellow-100 px-4 py-1 rounded-full border-2 border-yellow-300">
              <Sparkles className="w-4 h-4 text-yellow-500" /> {currentLevel.title} पूरा हुआ! <Sparkles className="w-4 h-4 text-yellow-500" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-red-600">
              सभी 16 शब्द बन गए!
            </h2>

            <p className="text-xs text-slate-600 font-bold leading-relaxed">
              बहुत बढ़िया! आपने {currentLevel.subtitle} वाले सभी 16 हिंदी शब्द सफलतापूर्वक जोड़ लिए हैं!
            </p>

            <div className="w-full grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-2xl border-2 border-slate-200 shadow-xs">
              <div className="flex flex-col items-center">
                <span className="text-[10px] text-slate-500 font-bold uppercase">कुल स्कोर</span>
                <span className="text-2xl font-black text-red-600 tabular-nums">{score}</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[10px] text-slate-500 font-bold uppercase">बनाए गए शब्द</span>
                <span className="text-2xl font-black text-emerald-600 flex items-center gap-1 tabular-nums">
                  <Flame className="w-4 h-4 text-red-500" /> {destroyedTiles.size}
                </span>
              </div>
            </div>

            <div className="w-full flex items-center gap-2">
              {hasNextLevel && (
                <button
                  onClick={() => handleSwitchLevel(levelIndex + 1)}
                  className="flex-1 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 font-black text-sm sm:text-base text-white border-3 border-white shadow-xl transition-transform active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <span>स्तर {levelIndex + 2}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}
              <button
                onClick={handleReset}
                className="flex-1 py-3 rounded-2xl bg-red-600 hover:bg-red-500 font-black text-sm sm:text-base text-yellow-300 border-3 border-white shadow-xl transition-transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-5 h-5" />
                फिर से खेलें
              </button>
              <button
                onClick={onHome}
                className="px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 font-black text-sm sm:text-base text-white border-3 border-white shadow-xl transition-transform active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Home className="w-5 h-5 text-yellow-300" />
                मेनू
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};
