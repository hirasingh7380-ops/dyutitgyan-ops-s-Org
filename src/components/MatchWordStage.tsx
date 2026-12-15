import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Check } from 'lucide-react';
import { sounds } from '../utils/audio';

import dogImg from '../assets/images/cute_golden_puppy_1785687671241.jpg';
import elephantImg from '../assets/images/real_elephant.jpg';
import appleImg from '../assets/images/shiny_red_apple_1785687700388.jpg';
import ballImg from '../assets/images/beach_ball_3d_1785687713302.jpg';
import catImg from '../assets/images/real_cat.jpg';

import fishImg from '../assets/images/real_fish.jpg';
import grapesImg from '../assets/images/purple_grapes_3d_1785735388218.jpg';
import hatImg from '../assets/images/real_hat.jpg';
import icecreamImg from '../assets/images/ice_cream_cone_3d_1785735399773.jpg';
import jugImg from '../assets/images/real_jug.jpg';

import kiteImg from '../assets/images/flying_kite_3d_1785735532364.jpg';
import lionImg from '../assets/images/real_lion.jpg';
import mangoImg from '../assets/images/fresh_mango_3d_1785735420713.jpg';
import nestImg from '../assets/images/bird_nest_3d_1785735542169.jpg';
import orangeImg from '../assets/images/fresh_orange_3d_1785735432711.jpg';

import parrotImg from '../assets/images/real_parrot.jpg';
import queenImg from '../assets/images/golden_crown_3d_1785735553541.jpg';
import roseImg from '../assets/images/real_rose.jpg';
import sunImg from '../assets/images/real_sun.jpg';
import tigerImg from '../assets/images/real_tiger.jpg';

import umbrellaImg from '../assets/images/purple_umbrella_3d_1785735563346.jpg';
import vanImg from '../assets/images/real_van.jpg';
import watchImg from '../assets/images/real_watch.jpg';
import xylophoneImg from '../assets/images/real_xylophone.jpg';
import yakImg from '../assets/images/real_yak.jpg';
import zebraImg from '../assets/images/real_zebra.jpg';

interface MatchWordStageProps {
  soundEnabled: boolean;
  onHome: () => void;
  onToggleSound: () => void;
}

interface MatchItem {
  id: string; // e.g. 'A'
  letter: string; // 'A'
  wordName: string; // 'Apple'
  svgType: string;
}

// Data sets for sets of 5 letters each
const MATCH_SETS: { title: string; items: MatchItem[]; defaultBottomOrder?: string[] }[] = [
  {
    title: 'Level 1: A - E',
    items: [
      { id: 'A', letter: 'A', wordName: 'Apple', svgType: 'apple' },
      { id: 'B', letter: 'B', wordName: 'Ball', svgType: 'ball' },
      { id: 'C', letter: 'C', wordName: 'Cat', svgType: 'cat' },
      { id: 'D', letter: 'D', wordName: 'Dog', svgType: 'dog' },
      { id: 'E', letter: 'E', wordName: 'Elephant', svgType: 'elephant' },
    ],
    defaultBottomOrder: ['D', 'E', 'A', 'B', 'C'],
  },
  {
    title: 'Level 2: F - J',
    items: [
      { id: 'F', letter: 'F', wordName: 'Fish', svgType: 'fish' },
      { id: 'G', letter: 'G', wordName: 'Grapes', svgType: 'grapes' },
      { id: 'H', letter: 'H', wordName: 'Hat', svgType: 'hat' },
      { id: 'I', letter: 'I', wordName: 'Ice cream', svgType: 'icecream' },
      { id: 'J', letter: 'J', wordName: 'Jug', svgType: 'jug' },
    ],
    defaultBottomOrder: ['H', 'J', 'F', 'I', 'G'],
  },
  {
    title: 'Level 3: K - O',
    items: [
      { id: 'K', letter: 'K', wordName: 'Kite', svgType: 'kite' },
      { id: 'L', letter: 'L', wordName: 'Lion', svgType: 'lion' },
      { id: 'M', letter: 'M', wordName: 'Mango', svgType: 'mango' },
      { id: 'N', letter: 'N', wordName: 'Nest', svgType: 'nest' },
      { id: 'O', letter: 'O', wordName: 'Orange', svgType: 'orange' },
    ],
    defaultBottomOrder: ['M', 'O', 'K', 'N', 'L'],
  },
  {
    title: 'Level 4: P - T',
    items: [
      { id: 'P', letter: 'P', wordName: 'Parrot', svgType: 'parrot' },
      { id: 'Q', letter: 'Q', wordName: 'Queen', svgType: 'queen' },
      { id: 'R', letter: 'R', wordName: 'Rose', svgType: 'rose' },
      { id: 'S', letter: 'S', wordName: 'Sun', svgType: 'sun' },
      { id: 'T', letter: 'T', wordName: 'Tiger', svgType: 'tiger' },
    ],
    defaultBottomOrder: ['S', 'P', 'T', 'Q', 'R'],
  },
  {
    title: 'Level 5: U - Z',
    items: [
      { id: 'U', letter: 'U', wordName: 'Umbrella', svgType: 'umbrella' },
      { id: 'V', letter: 'V', wordName: 'Van', svgType: 'van' },
      { id: 'W', letter: 'W', wordName: 'Watch', svgType: 'watch' },
      { id: 'X', letter: 'X', wordName: 'Xylophone', svgType: 'xylophone' },
      { id: 'Y', letter: 'Y', wordName: 'Yak', svgType: 'yak' },
      { id: 'Z', letter: 'Z', wordName: 'Zebra', svgType: 'zebra' },
    ],
    defaultBottomOrder: ['W', 'Z', 'U', 'X', 'Y', 'V'],
  },
];

// Realistic studio & wildlife photo renderer for object cards
const MatchSvgIllustration: React.FC<{ type: string }> = ({ type }) => {
  const imgMap: { [key: string]: { src: string; alt: string; mode: 'cover' | 'contain' } } = {
    dog: { src: dogImg, alt: 'Dog', mode: 'contain' },
    elephant: { src: elephantImg, alt: 'Elephant', mode: 'contain' },
    apple: { src: appleImg, alt: 'Apple', mode: 'contain' },
    ball: { src: ballImg, alt: 'Ball', mode: 'contain' },
    cat: { src: catImg, alt: 'Cat', mode: 'contain' },
    fish: { src: fishImg, alt: 'Fish', mode: 'cover' },
    grapes: { src: grapesImg, alt: 'Grapes', mode: 'contain' },
    hat: { src: hatImg, alt: 'Hat', mode: 'contain' },
    icecream: { src: icecreamImg, alt: 'Ice Cream', mode: 'contain' },
    jug: { src: jugImg, alt: 'Jug', mode: 'contain' },
    kite: { src: kiteImg, alt: 'Kite', mode: 'cover' },
    lion: { src: lionImg, alt: 'Lion', mode: 'contain' },
    mango: { src: mangoImg, alt: 'Mango', mode: 'contain' },
    nest: { src: nestImg, alt: 'Nest', mode: 'contain' },
    orange: { src: orangeImg, alt: 'Orange', mode: 'contain' },
    parrot: { src: parrotImg, alt: 'Parrot', mode: 'cover' },
    queen: { src: queenImg, alt: 'Queen Crown', mode: 'contain' },
    rose: { src: roseImg, alt: 'Rose', mode: 'contain' },
    sun: { src: sunImg, alt: 'Sun', mode: 'cover' },
    tiger: { src: tigerImg, alt: 'Tiger', mode: 'contain' },
    umbrella: { src: umbrellaImg, alt: 'Umbrella', mode: 'contain' },
    van: { src: vanImg, alt: 'Van', mode: 'contain' },
    watch: { src: watchImg, alt: 'Watch', mode: 'contain' },
    xylophone: { src: xylophoneImg, alt: 'Xylophone', mode: 'contain' },
    yak: { src: yakImg, alt: 'Yak', mode: 'cover' },
    zebra: { src: zebraImg, alt: 'Zebra', mode: 'cover' },
  };

  const item = imgMap[type];
  if (item) {
    return (
      <img
        src={item.src}
        alt={item.alt}
        referrerPolicy="no-referrer"
        className={`w-full h-full ${
          item.mode === 'contain' ? 'object-contain bg-white p-0.5' : 'object-cover'
        } rounded-lg sm:rounded-xl pointer-events-none drop-shadow-sm`}
      />
    );
  }

  return (
    <svg viewBox="0 0 100 100" className="w-16 h-16 sm:w-24 sm:h-24 drop-shadow-xl">
      <circle cx="50" cy="50" r="35" fill="#f59e0b" />
      <text x="50" y="60" fontSize="30" textAnchor="middle" fill="#fff" fontWeight="bold">?</text>
    </svg>
  );
};

export const MatchWordStage: React.FC<MatchWordStageProps> = ({
  soundEnabled,
  onHome,
}) => {
  const [levelIndex, setLevelIndex] = useState(0);
  const currentSet = MATCH_SETS[levelIndex];

  // Top letter items (A, B, C, D, E)
  const [letterItems, setLetterItems] = useState<MatchItem[]>(currentSet.items);
  // Bottom object cards
  const [objectItems, setObjectItems] = useState<MatchItem[]>([]);

  // State for matched pairs (store set of matched item IDs, e.g. 'A')
  const [matchedIds, setMatchedIds] = useState<Set<string>>(new Set());
  // Currently selected top letter ID
  const [selectedLetterId, setSelectedLetterId] = useState<string | null>(null);

  // Score
  const [score, setScore] = useState(0);

  // Container ref for measuring precise SVG line coordinates
  const containerRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const objectRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Line coordinates state: { id: string, x1: number, y1: number, x2: number, y2: number }
  const [lines, setLines] = useState<{ id: string; x1: number; y1: number; x2: number; y2: number }[]>([]);

  // Live Line Drag state
  const [draggingFrom, setDraggingFrom] = useState<string | null>(null);
  const [dragLine, setDragLine] = useState<{ x1: number; y1: number; x2: number; y2: number } | null>(null);

  // Error shake animation state
  const [errorId, setErrorId] = useState<string | null>(null);

  // Initialize level items and set bottom object cards order
  useEffect(() => {
    const items = MATCH_SETS[levelIndex].items;
    setLetterItems(items);

    if (MATCH_SETS[levelIndex].defaultBottomOrder) {
      const orderMap = MATCH_SETS[levelIndex].defaultBottomOrder!;
      const ordered = orderMap
        .map((id) => items.find((it) => it.id === id))
        .filter((it): it is MatchItem => it !== undefined);
      setObjectItems(ordered);
    } else {
      setObjectItems([...items]);
    }

    setMatchedIds(new Set());
    setSelectedLetterId(null);
    setDraggingFrom(null);
    setDragLine(null);
    setLines([]);
  }, [levelIndex]);

  // Recalculate locked line coordinates when matches change or on window resize
  const updateLineCoordinates = () => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();

    const newLines: { id: string; x1: number; y1: number; x2: number; y2: number }[] = [];

    matchedIds.forEach((id) => {
      const lEl = letterRefs.current[id];
      const oEl = objectRefs.current[id];

      if (lEl && oEl) {
        const lRect = lEl.getBoundingClientRect();
        const oRect = oEl.getBoundingClientRect();

        const x1 = lRect.left + lRect.width / 2 - containerRect.left;
        const y1 = lRect.bottom - containerRect.top - 8;

        const x2 = oRect.left + oRect.width / 2 - containerRect.left;
        const y2 = oRect.top - containerRect.top + 8;

        newLines.push({ id, x1, y1, x2, y2 });
      }
    });

    setLines(newLines);
  };

  useEffect(() => {
    updateLineCoordinates();
    window.addEventListener('resize', updateLineCoordinates);
    return () => window.removeEventListener('resize', updateLineCoordinates);
  }, [matchedIds, levelIndex, objectItems]);

  // Handle pointer down on letter tile -> Start interactive line drawing
  const handleLetterPointerDown = (item: MatchItem, e: React.PointerEvent) => {
    if (matchedIds.has(item.id)) return;

    sounds.playSnap(soundEnabled);
    setSelectedLetterId(item.id);
    setDraggingFrom(item.id);

    try {
      if (containerRef.current) {
        containerRef.current.setPointerCapture(e.pointerId);
      }
    } catch {
      // Ignore if pointer capture is not supported
    }

    const lEl = letterRefs.current[item.id];
    if (lEl && containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const lRect = lEl.getBoundingClientRect();
      const startX = lRect.left + lRect.width / 2 - containerRect.left;
      const startY = lRect.bottom - containerRect.top - 8;

      const currentX = e.clientX - containerRect.left;
      const currentY = e.clientY - containerRect.top;

      setDragLine({ x1: startX, y1: startY, x2: currentX, y2: currentY });
    }
  };

  // Global Pointer Move -> Update live line endpoint
  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingFrom || !dragLine || !containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const currentX = e.clientX - containerRect.left;
    const currentY = e.clientY - containerRect.top;

    setDragLine((prev) => (prev ? { ...prev, x2: currentX, y2: currentY } : null));
  };

  // Check and register a match attempt between letter ID and target object item
  const processMatchAttempt = (letterId: string, targetObjItem: MatchItem) => {
    if (matchedIds.has(targetObjItem.id)) return;

    if (letterId === targetObjItem.id) {
      // SUCCESSFUL MATCH!
      const newMatched = new Set(matchedIds).add(targetObjItem.id);
      setMatchedIds(newMatched);
      setSelectedLetterId(null);
      setScore((prev) => prev + 10);

      // Play victory audio and speak e.g. "A for Apple"
      sounds.speakMatchWord(targetObjItem.letter, targetObjItem.wordName, soundEnabled);
    } else {
      // INCORRECT MATCH!
      sounds.speakMatchWrong(soundEnabled);
      setErrorId(targetObjItem.id);
      setTimeout(() => setErrorId(null), 500);
    }
  };

  // Global Pointer Up -> Complete line drag & drop match evaluation
  const handlePointerUp = (e: React.PointerEvent) => {
    if (!draggingFrom) return;

    const activeLetterId = draggingFrom;
    setDraggingFrom(null);
    setDragLine(null);

    let targetItem: MatchItem | null = null;

    // 1. Evaluate target element directly under drop coordinates
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    if (targetElement) {
      const cardElement = targetElement.closest('[data-object-id]');
      if (cardElement) {
        const targetId = cardElement.getAttribute('data-object-id');
        targetItem = objectItems.find((it) => it.id === targetId) || null;
      }
    }

    // 2. Mobile touch tolerance fallback: distance check to object card rects
    if (!targetItem) {
      for (const it of objectItems) {
        const el = objectRefs.current[it.id];
        if (el) {
          const rect = el.getBoundingClientRect();
          if (
            e.clientX >= rect.left - 30 &&
            e.clientX <= rect.right + 30 &&
            e.clientY >= rect.top - 30 &&
            e.clientY <= rect.bottom + 30
          ) {
            targetItem = it;
            break;
          }
        }
      }
    }

    if (targetItem) {
      processMatchAttempt(activeLetterId, targetItem);
    }
  };

  // Handle tap / click on bottom object card
  const handleObjectClick = (item: MatchItem) => {
    if (matchedIds.has(item.id)) return;

    if (!selectedLetterId) {
      sounds.playSnap(soundEnabled);
      return;
    }

    processMatchAttempt(selectedLetterId, item);
  };

  // Advance level on "Next" button click
  const handleNext = () => {
    sounds.playVictory(soundEnabled);
    setLevelIndex((prev) => (prev + 1) % MATCH_SETS.length);
  };

  return (
    <div
      id="match-word-stage"
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative w-full h-full max-h-[100dvh] overflow-hidden select-none flex flex-col justify-between touch-none box-border"
      style={{
        backgroundImage: 'radial-gradient(circle at 50% 30%, #a2e8dd 0%, #a8e063 45%, #56ab2f 100%)',
      }}
    >
      {/* Cartoon Forest Background Scene */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Left Big Tree */}
        <div className="absolute -top-10 -left-12 w-48 sm:w-80 h-full bg-amber-900/40 rounded-r-full" />
        <div className="absolute -top-16 -left-20 w-64 sm:w-96 h-80 sm:h-[450px] bg-green-600/90 rounded-full border-b-8 border-green-400 shadow-2xl" />

        {/* Right Big Tree */}
        <div className="absolute -top-10 -right-12 w-48 sm:w-80 h-full bg-amber-900/40 rounded-l-full" />
        <div className="absolute -top-16 -right-20 w-64 sm:w-96 h-80 sm:h-[450px] bg-green-600/90 rounded-full border-b-8 border-green-400 shadow-2xl" />

        {/* Distant Hills */}
        <div className="absolute bottom-0 inset-x-0 h-40 sm:h-56 bg-gradient-to-t from-emerald-800 via-green-600 to-transparent" />
      </div>

      {/* TOP HEADER BAR */}
      <div id="match-top-header" className="relative z-30 w-full px-2 sm:px-6 pt-1 sm:pt-2 pb-0.5 flex items-center justify-between max-w-7xl mx-auto shrink-0">
        {/* LEFT: Home Button */}
        <motion.button
          id="btn-match-home"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          onClick={onHome}
          className="bg-sky-400 border-2 sm:border-3 border-red-600 text-yellow-300 font-black text-sm sm:text-2xl px-4 sm:px-8 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl shadow-xl cursor-pointer flex items-center justify-center"
          style={{
            textShadow: '1px 1px 0px #000, -1px -1px 0px #000',
            boxShadow: '0 6px 12px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.6)',
          }}
        >
          Home
        </motion.button>

        {/* CENTER TITLE: "Match the word" */}
        <div className="flex flex-col items-center justify-center">
          <h1
            className="text-xl sm:text-3xl md:text-4xl font-black text-red-600 tracking-wide uppercase drop-shadow-lg"
            style={{
              textShadow: '2px 2px 0px #fef08a, -2px -2px 0px #fef08a, 2px -2px 0px #fef08a, -2px 2px 0px #fef08a, 0 3px 6px rgba(0,0,0,0.3)',
              fontFamily: 'sans-serif',
            }}
          >
            Match the word
          </h1>
        </div>

        {/* RIGHT: Next Button */}
        <motion.button
          id="btn-match-next"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          onClick={handleNext}
          className="bg-sky-400 border-2 sm:border-3 border-red-600 text-yellow-300 font-black text-sm sm:text-2xl px-4 sm:px-8 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl shadow-xl cursor-pointer flex items-center justify-center"
          style={{
            textShadow: '1px 1px 0px #000, -1px -1px 0px #000',
            boxShadow: '0 6px 12px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.6)',
          }}
        >
          Next
        </motion.button>
      </div>

      {/* SVG CONNECTING LINES OVERLAY LAYER */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-20">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Render active dragging live line */}
        {dragLine && (
          <g id="drag-line-active">
            <line
              x1={dragLine.x1}
              y1={dragLine.y1}
              x2={dragLine.x2}
              y2={dragLine.y2}
              stroke="#ef4444"
              strokeWidth="10"
              strokeLinecap="round"
              opacity="0.9"
              filter="url(#glow)"
            />
            <line
              x1={dragLine.x1}
              y1={dragLine.y1}
              x2={dragLine.x2}
              y2={dragLine.y2}
              stroke="#facc15"
              strokeWidth="5"
              strokeDasharray="8 6"
              strokeLinecap="round"
            />
            <circle cx={dragLine.x1} cy={dragLine.y1} r="9" fill="#facc15" />
            <circle cx={dragLine.x2} cy={dragLine.y2} r="9" fill="#ef4444" />
          </g>
        )}

        {/* Render locked matched lines */}
        {lines.map((line) => (
          <g key={line.id}>
            {/* Outer Glow Line */}
            <line
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke="#22c55e"
              strokeWidth="12"
              strokeLinecap="round"
              opacity="0.8"
              filter="url(#glow)"
            />
            {/* Inner Core Line */}
            <line
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke="#fef08a"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Start and end node dots */}
            <circle cx={line.x1} cy={line.y1} r="8" fill="#22c55e" />
            <circle cx={line.x2} cy={line.y2} r="8" fill="#22c55e" />
          </g>
        ))}
      </svg>

      {/* PLAYING CANVAS CONTENT (Spaced out top and bottom rows with maximum vertical separation) */}
      <div className="relative z-30 flex-1 flex flex-col justify-between w-full max-w-7xl mx-auto py-0.5 sm:py-2 px-2 sm:px-6">
        {/* TOP ROW: LETTER TILES (Anchored directly at the top) */}
        <div id="match-letters-row" className="w-full max-w-5xl mx-auto px-2 flex items-center justify-around sm:justify-center sm:gap-8 pt-0.5">
          {letterItems.map((item) => {
            const isMatched = matchedIds.has(item.id);
            const isSelected = selectedLetterId === item.id;

            return (
              <motion.div
                key={item.id}
                ref={(el) => { letterRefs.current[item.id] = el; }}
                onPointerDown={(e) => handleLetterPointerDown(item, e)}
                whileHover={!isMatched ? { scale: 1.08 } : {}}
                whileTap={!isMatched ? { scale: 0.92 } : {}}
                animate={isSelected ? { scale: [1, 1.1, 1], transition: { repeat: Infinity, duration: 0.8 } } : {}}
                className={`relative w-11 h-11 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl sm:rounded-2xl border-3 sm:border-4 md:border-5 flex items-center justify-center cursor-grab active:cursor-grabbing transition-all duration-200 shadow-xl ${
                  isMatched
                    ? 'bg-emerald-600 border-yellow-300 ring-4 ring-emerald-300/80 shadow-emerald-950/70'
                    : isSelected
                    ? 'bg-red-600 border-yellow-300 ring-4 ring-yellow-300/90 shadow-red-950/80'
                    : 'bg-red-600 border-yellow-400 shadow-red-950/80 hover:bg-red-500'
                }`}
                style={{
                  boxShadow: 'inset 0 3px 6px rgba(255,255,255,0.5), 0 6px 14px rgba(0,0,0,0.4)',
                }}
              >
                {/* BIG BOLD YELLOW LETTER TEXT */}
                <span
                  className="font-black text-xl sm:text-4xl md:text-5xl text-yellow-300 pointer-events-none leading-none"
                  style={{
                    textShadow: '2px 2px 0px #991b1b, -1px -1px 0px #991b1b, 1px -1px 0px #991b1b, -1px 1px 0px #991b1b',
                  }}
                >
                  {item.letter}
                </span>

                {/* Checkmark when matched */}
                {isMatched && (
                  <div className="absolute -top-1.5 -right-1.5 bg-yellow-300 text-emerald-900 rounded-full p-0.5 sm:p-1 border-2 border-white shadow-lg pointer-events-none">
                    <Check className="w-3.5 h-3.5 sm:w-5 sm:h-5 stroke-[3]" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* MIDDLE LINE-DRAWING EXPANSION & CLEARANCE ZONE */}
        <div className="w-full flex-1 min-h-[36px] sm:min-h-[70px] pointer-events-none flex items-center justify-center opacity-35">
          <span className="text-[10px] sm:text-xs font-bold text-white tracking-widest uppercase bg-black/20 px-3 py-0.5 rounded-full backdrop-blur-xs">
            ⬇ Drag line from letter to matching picture ⬇
          </span>
        </div>

        {/* BOTTOM ROW: OBJECT CARDS (Anchored directly at the bottom) */}
        <div id="match-objects-row" className="w-full max-w-5xl mx-auto px-1 sm:px-2 flex items-center justify-around sm:justify-center sm:gap-6 pb-0.5">
          {objectItems.map((item) => {
            const isMatched = matchedIds.has(item.id);
            const isError = errorId === item.id;

            return (
              <motion.div
                key={item.id}
                data-object-id={item.id}
                ref={(el) => { objectRefs.current[item.id] = el; }}
                whileHover={!isMatched ? { scale: 1.06 } : {}}
                whileTap={!isMatched ? { scale: 0.94 } : {}}
                animate={isError ? { x: [-10, 10, -10, 10, 0] } : {}}
                onClick={() => handleObjectClick(item)}
                className={`relative w-14 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-xl sm:rounded-2xl border-3 sm:border-4 flex flex-col items-center justify-center cursor-pointer transition-all duration-200 shadow-xl p-1 ${
                  isMatched
                    ? 'bg-emerald-50 border-emerald-500 ring-4 ring-emerald-300/80'
                    : 'bg-white border-[#00a2ff] hover:border-sky-300 shadow-sky-950/40'
                }`}
                style={{
                  boxShadow: 'inset 0 3px 6px rgba(255,255,255,0.9), 0 6px 16px rgba(0,0,0,0.3)',
                }}
              >
                {/* Realistic Photo inside clean frame */}
                <div className="w-full flex-1 flex items-center justify-center overflow-hidden rounded-lg sm:rounded-xl bg-white">
                  <MatchSvgIllustration type={item.svgType} />
                </div>

                {/* Item Label text when matched */}
                {isMatched && (
                  <span className="font-black text-[8px] sm:text-[10px] text-emerald-800 uppercase tracking-wider pointer-events-none mt-0.5 leading-none shrink-0">
                    {item.wordName}
                  </span>
                )}

                {/* Sparkles on matched card */}
                {isMatched && (
                  <Sparkles className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 sm:w-5 sm:h-5 text-yellow-400 animate-spin pointer-events-none" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* FOOTER SCORE BAR */}
      <div id="match-footer" className="relative z-30 w-full px-4 sm:px-6 py-1 bg-black/40 backdrop-blur-xs flex items-center justify-between shrink-0">
        <div className="text-yellow-300 font-bold text-[10px] sm:text-xs">
          {currentSet.title} • अक्षर से रेखा खींचकर चित्र पर मिलाएं!
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-yellow-300 font-black text-xs sm:text-sm">SCORE:</span>
          <span className="text-white font-black text-sm sm:text-lg">{score}</span>
        </div>
      </div>
    </div>
  );
};
