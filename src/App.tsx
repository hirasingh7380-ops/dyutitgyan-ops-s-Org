import React, { useState, useEffect, lazy, Suspense } from 'react';
import { LetterTile, GameMode, AppScreen, HindiGameMode, MathGameMode } from './types';
import { SUFFIX_GROUPS } from './data/wordData';
import { HeaderBar } from './components/HeaderBar';
import { LeftPrefixRows } from './components/LeftPrefixRows';
import { DropBox } from './components/DropBox';
import { RightSuffixColumn } from './components/RightSuffixColumn';
import { VictoryModal } from './components/VictoryModal';
import { WordDestroyModal } from './components/WordDestroyModal';
import { StartScreen } from './components/StartScreen';
import { SubjectSelectScreen } from './components/SubjectSelectScreen';
import { HomeScreen } from './components/HomeScreen';
import { HindiHomeScreen } from './components/HindiHomeScreen';
import { MathHomeScreen } from './components/MathHomeScreen';
import { LandscapeWrapper } from './components/LandscapeWrapper';
import { sounds } from './utils/audio';

const MathClickNumberStage = lazy(() =>
  import('./components/MathClickNumberStage').then((m) => ({ default: m.MathClickNumberStage }))
);
const MathSpellingClickStage = lazy(() =>
  import('./components/MathSpellingClickStage').then((m) => ({ default: m.MathSpellingClickStage }))
);
const MathAdditionStage = lazy(() =>
  import('./components/MathAdditionStage').then((m) => ({ default: m.MathAdditionStage }))
);
const MathFillInBlankStage = lazy(() =>
  import('./components/MathFillInBlankStage').then((m) => ({ default: m.MathFillInBlankStage }))
);
const MathBalloonPopStage = lazy(() =>
  import('./components/MathBalloonPopStage').then((m) => ({ default: m.MathBalloonPopStage }))
);
const MathMatchWordStage = lazy(() =>
  import('./components/MathMatchWordStage').then((m) => ({ default: m.MathMatchWordStage }))
);
const FillInTheBlankStage = lazy(() =>
  import('./components/FillInTheBlankStage').then((m) => ({ default: m.FillInTheBlankStage }))
);
const BalloonPopStage = lazy(() =>
  import('./components/BalloonPopStage').then((m) => ({ default: m.BalloonPopStage }))
);
const ClickLetterStage = lazy(() =>
  import('./components/ClickLetterStage').then((m) => ({ default: m.ClickLetterStage }))
);
const MatchWordStage = lazy(() =>
  import('./components/MatchWordStage').then((m) => ({ default: m.MatchWordStage }))
);
const HindiBalloonPopStage = lazy(() =>
  import('./components/HindiBalloonPopStage').then((m) => ({ default: m.HindiBalloonPopStage }))
);
const HindiMatchWordStage = lazy(() =>
  import('./components/HindiMatchWordStage').then((m) => ({ default: m.HindiMatchWordStage }))
);
const HindiFillInTheBlankStage = lazy(() =>
  import('./components/HindiFillInTheBlankStage').then((m) => ({ default: m.HindiFillInTheBlankStage }))
);
const HindiWordBuilderStage = lazy(() =>
  import('./components/HindiWordBuilderStage').then((m) => ({ default: m.HindiWordBuilderStage }))
);
const DrawingStage = lazy(() =>
  import('./components/DrawingStage').then((m) => ({ default: m.DrawingStage }))
);

export default function App() {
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

  // Evaluate word when prefix is placed or changed
  useEffect(() => {
    if (gameMode !== 'WORD_BUILDER' || !currentPrefix || !activeSuffix || isDestroying) return;

    const group = SUFFIX_GROUPS.find((g) => g.id === activeSuffix);
    if (!group) return;

    const formedWord = `${currentPrefix.letter}${activeSuffix}`;

    if (group.validWords.includes(formedWord)) {
      // Valid word formed!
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

  // Handlers
  const handleSelectSuffix = (suffixId: string) => {
    if (activeSuffix === suffixId) return;
    setActiveSuffix(suffixId);
    setCurrentPrefix(null);
    sounds.playSnap(soundEnabled);
  };

  const handleSelectPrefixTile = (tile: LetterTile) => {
    if (destroyedTiles.has(tile.id)) return;

    // If prefix tile belongs to another group, change active suffix automatically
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
        <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-yellow-300 font-bold text-lg">Loading...</div>}>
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
        <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-yellow-300 font-bold text-lg">Loading...</div>}>
          {mathGameMode === 'MATH_BALLOON_POP' ? (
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
          )}
        </Suspense>
      ) : currentScreen === 'HINDI_GAME_PLAY' ? (
        <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-yellow-300 font-bold text-lg">Loading...</div>}>
          {hindiGameMode === 'HINDI_WORD_BUILDER' ? (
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
            <ClickLetterStage
              soundEnabled={soundEnabled}
              onHome={() => setCurrentScreen('HINDI_MENU')}
              onToggleSound={() => setSoundEnabled((prev) => !prev)}
              initialPageIndex={0}
              defaultLanguage="HINDI"
            />
          )}
        </Suspense>
      ) : gameMode === 'FILL_BLANK' ? (
        <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-yellow-300 font-bold text-lg">Loading...</div>}>
          <FillInTheBlankStage
            soundEnabled={soundEnabled}
            onHome={() => setCurrentScreen('ENGLISH_MENU')}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
          />
        </Suspense>
      ) : gameMode === 'BALLOON_POP' ? (
        <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-yellow-300 font-bold text-lg">Loading...</div>}>
          <BalloonPopStage
            soundEnabled={soundEnabled}
            onHome={() => setCurrentScreen('ENGLISH_MENU')}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
          />
        </Suspense>
      ) : gameMode === 'CLICK_LETTER' ? (
        <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-yellow-300 font-bold text-lg">Loading...</div>}>
          <ClickLetterStage
            soundEnabled={soundEnabled}
            onHome={() => setCurrentScreen('ENGLISH_MENU')}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
            initialPageIndex={2}
            defaultLanguage="ENGLISH"
          />
        </Suspense>
      ) : gameMode === 'MATCH_WORD' ? (
        <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-yellow-300 font-bold text-lg">Loading...</div>}>
          <MatchWordStage
            soundEnabled={soundEnabled}
            onHome={() => setCurrentScreen('ENGLISH_MENU')}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
          />
        </Suspense>
      ) : (
        <>
          {/* Game Header */}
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

          {/* Main Game Stage - Landscape Layout */}
          <main id="main-landscape-game-stage" className="flex-1 flex flex-row items-center justify-between w-full h-[calc(100vh-56px)] overflow-hidden px-4 sm:px-8">
            {/* LEFT COLUMN: 4 Prefix Rows (C B R H | F M V C | M C T L | B H W T) */}
            <LeftPrefixRows
              activeSuffix={activeSuffix}
              destroyedTiles={destroyedTiles}
              soundEnabled={soundEnabled}
              onSelectTile={handleSelectPrefixTile}
              onActivateSuffix={handleSelectSuffix}
            />

            {/* CENTER COLUMN: Drop Box & Construction Area */}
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

            {/* RIGHT COLUMN: 4 Suffix Tiles (AT | AN | AP | ALL) */}
            <RightSuffixColumn
              activeSuffix={activeSuffix}
              destroyedTiles={destroyedTiles}
              soundEnabled={soundEnabled}
              onSelectSuffix={handleSelectSuffix}
            />
          </main>

          {/* Word Destroy Explosion Modal - Rendered at top level with z-[99999] so it shows in front of all words */}
          <WordDestroyModal
            isDestroying={isDestroying}
            destroyingWord={destroyingWord}
            soundEnabled={soundEnabled}
          />

          {/* Victory Celebration Modal when all 16 words are destroyed */}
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
  );
}

