import React, { Suspense, lazy, useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { LetterTile, GameMode, AppScreen, HindiGameMode, MathGameMode } from '../types';
import { SUFFIX_GROUPS } from '../data/wordData';
import { HeaderBar } from './HeaderBar';
import { LeftPrefixRows } from './LeftPrefixRows';
import { DropBox } from './DropBox';
import { RightSuffixColumn } from './RightSuffixColumn';
import { VictoryModal } from './VictoryModal';
import { WordDestroyModal } from './WordDestroyModal';
import { StartScreen } from './StartScreen';
import { SubjectSelectScreen } from './SubjectSelectScreen';
import { HomeScreen } from './HomeScreen';
import { HindiHomeScreen } from './HindiHomeScreen';
import { MathHomeScreen } from './MathHomeScreen';
import { LandscapeWrapper } from './LandscapeWrapper';
import { sounds } from '../utils/audio';
import { MathClickNumberStage } from './MathClickNumberStage';
import { MathSpellingClickStage } from './MathSpellingClickStage';
import { MathTableStage } from './MathTableStage';
import { MathAdditionStage } from './MathAdditionStage';
import { MathFillInBlankStage } from './MathFillInBlankStage';
import { MathBalloonPopStage } from './MathBalloonPopStage';
import { MathMatchWordStage } from './MathMatchWordStage';
import { FillInTheBlankStage } from './FillInTheBlankStage';
import { BalloonPopStage } from './BalloonPopStage';
import { HindiClickLetterStage } from './HindiClickLetterStage';
import { EnglishClickLetterStage } from './EnglishClickLetterStage';
import { MatchWordStage } from './MatchWordStage';
import { HindiBalloonPopStage } from './HindiBalloonPopStage';
import { HindiMatchWordStage } from './HindiMatchWordStage';
import { HindiFillInTheBlankStage } from './HindiFillInTheBlankStage';
import { HindiWordBuilderStage } from './HindiWordBuilderStage';

const DrawingStage = lazy(() =>
  import('./DrawingStage').then((m) => ({ default: m.DrawingStage }))
);

interface KidsGameAppProps {
  onExitToAcademy: () => void;
}

export const KidsGameApp: React.FC<KidsGameAppProps> = ({ onExitToAcademy }) => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('START');
  const [gameMode, setGameMode] = useState<GameMode>('WORD_BUILDER');
  const [hindiGameMode, setHindiGameMode] = useState<HindiGameMode>('HINDI_CLICK_LETTER');
  const [mathGameMode, setMathGameMode] = useState<MathGameMode>('MATH_CLICK_NUMBER');
  const [activeSuffix, setActiveSuffix] = useState<string | null>(null);
  const [currentPrefix, setCurrentPrefix] = useState<LetterTile | null>(null);
  const [destroyedTiles, setDestroyedTiles] = useState<Set<string>>(new Set());
  const [completedWords, setCompletedWords] = useState<string[]>([]);
  const [score, setScore] = useState<number>(0);
  const [isDestroying, setIsDestroying] = useState<boolean>(false);
  const [destroyingWord, setDestroyingWord] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const TOTAL_WORDS = 16;

  const handleStartGame = (mode: GameMode) => {
    setGameMode(mode);
    setCurrentScreen('GAME_PLAY');
  };

  const handleStartHindiGame = (mode: HindiGameMode) => {
    setHindiGameMode(mode);
    setCurrentScreen('HINDI_GAME_PLAY');
  };

  const handleStartMathGame = (mode: MathGameMode) => {
    setMathGameMode(mode);
    setCurrentScreen('MATH_GAME_PLAY');
  };

  useEffect(() => {
    if (gameMode !== 'WORD_BUILDER' || !currentPrefix || !activeSuffix || isDestroying) return;

    const group = SUFFIX_GROUPS.find((g) => g.id === activeSuffix);
    if (!group) return;

    const formedWord = `${currentPrefix.letter}${activeSuffix}`;

    if (group.validWords.includes(formedWord)) {
      setIsDestroying(true);
      setDestroyingWord(formedWord);
      sounds.playWordDestroy(soundEnabled);
      sounds.speakHindiWordMeaning(formedWord, soundEnabled);

      const tileId = currentPrefix.id;

      setTimeout(() => {
        setDestroyedTiles((prev) => new Set(prev).add(tileId));
        setCompletedWords((prev) => [...prev, formedWord]);
        setScore((prev) => prev + 100);

        setCurrentPrefix(null);
        setIsDestroying(false);
        setDestroyingWord(null);
      }, 2700);
    }
  }, [currentPrefix, activeSuffix, isDestroying, soundEnabled, gameMode]);

  const handleSelectSuffix = (suffixId: string) => {
    if (activeSuffix === suffixId) return;
    setActiveSuffix(suffixId);
    setCurrentPrefix(null);
    sounds.playSnap(soundEnabled);
  };

  const handleSelectPrefixTile = (tile: LetterTile) => {
    if (destroyedTiles.has(tile.id)) return;
    if (activeSuffix !== tile.groupId) {
      setActiveSuffix(tile.groupId);
    }
    setCurrentPrefix(tile);
    sounds.playSnap(soundEnabled);
  };

  const handleClearPrefix = () => {
    setCurrentPrefix(null);
    sounds.playPop(soundEnabled);
  };

  const handleClearSuffix = () => {
    setActiveSuffix(null);
    setCurrentPrefix(null);
    sounds.playPop(soundEnabled);
  };

  const handleReset = () => {
    setActiveSuffix(null);
    setCurrentPrefix(null);
    setDestroyedTiles(new Set());
    setCompletedWords([]);
    setScore(0);
    setIsDestroying(false);
    setDestroyingWord(null);
    sounds.playPop(soundEnabled);
  };

  const isGameWon = destroyedTiles.size === TOTAL_WORDS;

  return (
    <div className="relative w-screen h-[100dvh] overflow-hidden select-none">
      <LandscapeWrapper>
        {currentScreen === 'START' ? (
          <StartScreen
            onOptionClick={() => setCurrentScreen('SUBJECT_SELECT')}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
          />
        ) : currentScreen === 'SUBJECT_SELECT' ? (
          <SubjectSelectScreen
            onSelectSubject={(subject) => {
              if (subject === 'ENGLISH') {
                setCurrentScreen('ENGLISH_MENU');
              } else if (subject === 'HINDI') {
                setCurrentScreen('HINDI_MENU');
              } else if (subject === 'MATH') {
                setCurrentScreen('MATH_MENU');
              } else if (subject === 'ARTS') {
                setCurrentScreen('ARTS_GAME_PLAY');
              }
            }}
            onBack={() => setCurrentScreen('START')}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
          />
        ) : currentScreen === 'ARTS_GAME_PLAY' ? (
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center text-white font-bold text-lg bg-slate-900/60">
                Loading Drawing Canvas...
              </div>
            }
          >
            <DrawingStage
              onHome={() => setCurrentScreen('SUBJECT_SELECT')}
              soundEnabled={soundEnabled}
            />
          </Suspense>
        ) : currentScreen === 'ENGLISH_MENU' ? (
          <HomeScreen
            onStartGame={handleStartGame}
            onBack={() => setCurrentScreen('SUBJECT_SELECT')}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
          />
        ) : currentScreen === 'HINDI_MENU' ? (
          <HindiHomeScreen
            onStartGame={handleStartHindiGame}
            onBack={() => setCurrentScreen('SUBJECT_SELECT')}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
          />
        ) : currentScreen === 'MATH_MENU' ? (
          <MathHomeScreen
            onStartGame={handleStartMathGame}
            onBack={() => setCurrentScreen('SUBJECT_SELECT')}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
          />
        ) : currentScreen === 'MATH_GAME_PLAY' ? (
          mathGameMode === 'MATH_BALLOON_POP' ? (
            <MathBalloonPopStage
              soundEnabled={soundEnabled}
              onToggleSound={() => setSoundEnabled((prev) => !prev)}
              onBack={() => setCurrentScreen('MATH_MENU')}
            />
          ) : mathGameMode === 'MATH_FILL_BLANK' ? (
            <MathFillInBlankStage
              soundEnabled={soundEnabled}
              onToggleSound={() => setSoundEnabled((prev) => !prev)}
              onBack={() => setCurrentScreen('MATH_MENU')}
            />
          ) : mathGameMode === 'MATH_MATCH_WORD' ? (
            <MathMatchWordStage
              soundEnabled={soundEnabled}
              onToggleSound={() => setSoundEnabled((prev) => !prev)}
              onHome={() => setCurrentScreen('MATH_MENU')}
            />
          ) : mathGameMode === 'MATH_SPELLING_CLICK' ? (
            <MathSpellingClickStage
              soundEnabled={soundEnabled}
              onToggleSound={() => setSoundEnabled((prev) => !prev)}
              onBack={() => setCurrentScreen('MATH_MENU')}
              onOpenTables={() => setMathGameMode('MATH_TABLE')}
            />
          ) : mathGameMode === 'MATH_TABLE' ? (
            <MathTableStage
              soundEnabled={soundEnabled}
              onToggleSound={() => setSoundEnabled((prev) => !prev)}
              onBack={() => setCurrentScreen('MATH_MENU')}
              onOpenSpelling={() => setMathGameMode('MATH_SPELLING_CLICK')}
            />
          ) : mathGameMode === 'MATH_ADDITION' ? (
            <MathAdditionStage
              soundEnabled={soundEnabled}
              onToggleSound={() => setSoundEnabled((prev) => !prev)}
              onBack={() => setCurrentScreen('MATH_MENU')}
            />
          ) : (
            <MathClickNumberStage
              soundEnabled={soundEnabled}
              onToggleSound={() => setSoundEnabled((prev) => !prev)}
              onBack={() => setCurrentScreen('MATH_MENU')}
              onOpenSpelling={() => setMathGameMode('MATH_SPELLING_CLICK')}
            />
          )
        ) : currentScreen === 'HINDI_GAME_PLAY' ? (
          hindiGameMode === 'HINDI_WORD_BUILDER' ? (
            <HindiWordBuilderStage
              soundEnabled={soundEnabled}
              onHome={() => setCurrentScreen('HINDI_MENU')}
              onToggleSound={() => setSoundEnabled((prev) => !prev)}
            />
          ) : hindiGameMode === 'HINDI_BALLOON_POP' ? (
            <HindiBalloonPopStage
              soundEnabled={soundEnabled}
              onHome={() => setCurrentScreen('HINDI_MENU')}
              onToggleSound={() => setSoundEnabled((prev) => !prev)}
            />
          ) : hindiGameMode === 'HINDI_MATCH_WORD' ? (
            <HindiMatchWordStage
              soundEnabled={soundEnabled}
              onHome={() => setCurrentScreen('HINDI_MENU')}
              onToggleSound={() => setSoundEnabled((prev) => !prev)}
            />
          ) : hindiGameMode === 'HINDI_FILL_BLANK' ? (
            <HindiFillInTheBlankStage
              soundEnabled={soundEnabled}
              onHome={() => setCurrentScreen('HINDI_MENU')}
              onToggleSound={() => setSoundEnabled((prev) => !prev)}
            />
          ) : (
            <HindiClickLetterStage
              soundEnabled={soundEnabled}
              onBack={() => setCurrentScreen('HINDI_MENU')}
              onToggleSound={() => setSoundEnabled((prev) => !prev)}
            />
          )
        ) : gameMode === 'FILL_BLANK' ? (
          <FillInTheBlankStage
            soundEnabled={soundEnabled}
            onHome={() => setCurrentScreen('ENGLISH_MENU')}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
          />
        ) : gameMode === 'BALLOON_POP' ? (
          <BalloonPopStage
            soundEnabled={soundEnabled}
            onHome={() => setCurrentScreen('ENGLISH_MENU')}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
          />
        ) : gameMode === 'CLICK_LETTER' ? (
          <EnglishClickLetterStage
            soundEnabled={soundEnabled}
            onBack={() => setCurrentScreen('ENGLISH_MENU')}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
          />
        ) : gameMode === 'MATCH_WORD' ? (
          <MatchWordStage
            soundEnabled={soundEnabled}
            onHome={() => setCurrentScreen('ENGLISH_MENU')}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
          />
        ) : (
          <>
            <HeaderBar
              score={score}
              completedCount={destroyedTiles.size}
              totalWords={TOTAL_WORDS}
              soundEnabled={soundEnabled}
              activeSuffix={activeSuffix}
              onToggleSound={() => setSoundEnabled((prev) => !prev)}
              onReset={handleReset}
              onHome={() => setCurrentScreen('ENGLISH_MENU')}
            />

            <main id="main-landscape-game-stage" className="flex-1 flex flex-row items-center justify-between w-full h-[calc(100vh-56px)] overflow-hidden px-4 sm:px-8">
              <LeftPrefixRows
                activeSuffix={activeSuffix}
                destroyedTiles={destroyedTiles}
                soundEnabled={soundEnabled}
                onSelectTile={handleSelectPrefixTile}
                onActivateSuffix={handleSelectSuffix}
              />

              <DropBox
                activeSuffix={activeSuffix}
                currentPrefix={currentPrefix}
                isDestroying={isDestroying}
                destroyingWord={destroyingWord}
                onDropSuffix={handleSelectSuffix}
                onDropPrefix={handleSelectPrefixTile}
                onClearPrefix={handleClearPrefix}
                onClearSuffix={handleClearSuffix}
              />

              <RightSuffixColumn
                activeSuffix={activeSuffix}
                destroyedTiles={destroyedTiles}
                soundEnabled={soundEnabled}
                onSelectSuffix={handleSelectSuffix}
              />
            </main>

            <WordDestroyModal
              isDestroying={isDestroying}
              destroyingWord={destroyingWord}
              soundEnabled={soundEnabled}
            />

            {isGameWon && (
              <VictoryModal
                score={score}
                completedCount={destroyedTiles.size}
                soundEnabled={soundEnabled}
                onReset={handleReset}
              />
            )}
          </>
        )}
      </LandscapeWrapper>

      {/* Subtle return button to go back to Dyudit Gyan Academy */}
      <button
        type="button"
        id="btn-exit-to-academy"
        onClick={onExitToAcademy}
        className="fixed bottom-2 left-2 z-[60] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2d1b4e]/90 hover:bg-[#2d1b4e] text-white border border-amber-300/60 shadow-lg text-xs font-bold backdrop-blur-xs active:scale-95 transition cursor-pointer"
        title="Return to Dyudit Gyan Academy"
      >
        <ArrowLeft className="w-3.5 h-3.5 text-amber-300" />
        <span>Academy</span>
      </button>
    </div>
  );
};
