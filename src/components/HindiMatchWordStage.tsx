import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Check, Play } from 'lucide-react';
import { sounds } from '../utils/audio';
import { HINDI_MATCH_LEVELS, HindiMatchItem } from '../data/hindiWordData';

import appleImg from '../assets/images/shiny_red_apple_1785687700388.jpg';
import mangoImg from '../assets/images/fresh_mango_3d_1785735420713.jpg';
import grapesImg from '../assets/images/purple_grapes_3d_1785735388218.jpg';
import umbrellaImg from '../assets/images/purple_umbrella_3d_1785735563346.jpg';
import kiteImg from '../assets/images/flying_kite_3d_1785735532364.jpg';
import fishImg from '../assets/images/cute_fish_3d_1785735375470.jpg';
import elephantImg from '../assets/images/cute_baby_elephant_1785687685978.jpg';
import watchImg from '../assets/images/wrist_watch_3d_1785735498414.jpg';
import orangeImg from '../assets/images/fresh_orange_3d_1785735432711.jpg';

import pomegranateImg from '../assets/images/realistic_pomegranate_1789054374654.jpg';
import tamarindImg from '../assets/images/realistic_tamarind_1789054397397.jpg';
import sugarcaneImg from '../assets/images/realistic_sugarcane_1789054411266.jpg';
import owlImg from '../assets/images/realistic_owl_1789054429817.jpg';
import pigeonImg from '../assets/images/realistic_pigeon_1789054446463.jpg';
import rabbitImg from '../assets/images/realistic_rabbit_1789054461510.jpg';
import tomatoImg from '../assets/images/realistic_tomato_1789054476656.jpg';

import rishiMuniImg from '../assets/images/rishi_muni_real_1789055215136.jpg';
import okhliImg from '../assets/images/okhli_real_1789055232844.jpg';
import ediImg from '../assets/images/edi_heel_real_1789055248369.jpg';
import auratMaaImg from '../assets/images/aurat_maa_real_1789055263893.jpg';
import shatkonImg from '../assets/images/shatkon_hexagon_1789055297870.jpg';

import oonImg from '../assets/images/real_oon.jpg';
import ainakImg from '../assets/images/real_ainak.jpg';
import pratahImg from '../assets/images/real_pratah.jpg';
import gamlaImg from '../assets/images/real_gamla.jpg';
import chammachImg from '../assets/images/real_chammach.jpg';
import jahazImg from '../assets/images/real_jahaz.jpg';
import jhandaImg from '../assets/images/real_jhanda.jpg';
import thattheraImg from '../assets/images/real_thatthera.jpg';
import damruImg from '../assets/images/real_damru.jpg';
import dhakkanImg from '../assets/images/real_dhakkan.jpg';
import tarboojImg from '../assets/images/real_tarbooj.jpg';
import thermasImg from '../assets/images/real_thermas.jpg';
import dawatImg from '../assets/images/real_dawat.jpg';
import dhanushImg from '../assets/images/real_dhanush.jpg';
import nalImg from '../assets/images/real_nal.jpg';
import battakhImg from '../assets/images/real_battakh.jpg';
import bhaluImg from '../assets/images/real_bhalu.jpg';
import yagyaImg from '../assets/images/real_yagya.jpg';
import rathImg from '../assets/images/real_rath.jpg';
import lattooImg from '../assets/images/real_lattoo.jpg';
import vakImg from '../assets/images/real_vak.jpg';
import shaljamImg from '../assets/images/real_shaljam.jpg';
import kshatriyaImg from '../assets/images/real_kshatriya.jpg';
import trishulImg from '../assets/images/real_trishul.jpg';

interface HindiMatchWordStageProps {
  soundEnabled: boolean;
  onHome: () => void;
  onToggleSound: () => void;
}

const PHOTO_MAP: Record<string, { src: string; mode: 'cover' | 'contain' }> = {
  // स्वर (Swar: अ - अः)
  anar: { src: pomegranateImg, mode: 'cover' },
  aam: { src: mangoImg, mode: 'contain' },
  imli: { src: tamarindImg, mode: 'cover' },
  eekh: { src: sugarcaneImg, mode: 'cover' },
  ullu: { src: owlImg, mode: 'cover' },
  oon: { src: oonImg, mode: 'contain' },
  rishi: { src: rishiMuniImg, mode: 'cover' },
  edi: { src: ediImg, mode: 'cover' },
  ainak: { src: ainakImg, mode: 'contain' },
  okhli: { src: okhliImg, mode: 'cover' },
  aurat: { src: auratMaaImg, mode: 'cover' },
  angoor: { src: grapesImg, mode: 'contain' },
  pratah: { src: pratahImg, mode: 'cover' },

  // व्यंजन (Vyanjan: क - त्र)
  kabootar: { src: pigeonImg, mode: 'cover' },
  khargosh: { src: rabbitImg, mode: 'cover' },
  gamla: { src: gamlaImg, mode: 'contain' },
  ghadi: { src: watchImg, mode: 'contain' },
  chammach: { src: chammachImg, mode: 'contain' },
  chhatri: { src: umbrellaImg, mode: 'contain' },
  jahaz: { src: jahazImg, mode: 'cover' },
  jhanda: { src: jhandaImg, mode: 'cover' },
  tamatar: { src: tomatoImg, mode: 'cover' },
  thatthera: { src: thattheraImg, mode: 'cover' },
  damru: { src: damruImg, mode: 'contain' },
  dhakkan: { src: dhakkanImg, mode: 'contain' },
  tarbooj: { src: tarboojImg, mode: 'contain' },
  thermas: { src: thermasImg, mode: 'contain' },
  dawat: { src: dawatImg, mode: 'contain' },
  dhanush: { src: dhanushImg, mode: 'contain' },
  nal: { src: nalImg, mode: 'contain' },
  patang: { src: kiteImg, mode: 'contain' },
  phal: { src: orangeImg, mode: 'contain' },
  battakh: { src: battakhImg, mode: 'contain' },
  bhalu: { src: bhaluImg, mode: 'contain' },
  machhli: { src: fishImg, mode: 'contain' },
  yagya: { src: yagyaImg, mode: 'contain' },
  rath: { src: rathImg, mode: 'contain' },
  lattoo: { src: lattooImg, mode: 'contain' },
  vak: { src: vakImg, mode: 'contain' },
  shaljam: { src: shaljamImg, mode: 'contain' },
  shatkon: { src: shatkonImg, mode: 'cover' },
  seb: { src: appleImg, mode: 'contain' },
  haathi: { src: elephantImg, mode: 'contain' },
  kshatriya: { src: kshatriyaImg, mode: 'contain' },
  trishul: { src: trishulImg, mode: 'contain' },
};

const HindiRealObjectImage: React.FC<{ type: string; wordName: string }> = ({ type, wordName }) => {
  const entry = PHOTO_MAP[type];
  if (entry) {
    return (
      <img
        src={entry.src}
        alt={wordName}
        referrerPolicy="no-referrer"
        className={`w-full h-full ${
          entry.mode === 'contain' ? 'object-contain bg-white p-0.5' : 'object-cover'
        } rounded-lg sm:rounded-xl pointer-events-none drop-shadow-sm`}
      />
    );
  }

  return (
    <div className="w-12 h-12 rounded-full bg-yellow-400 border-2 border-white flex items-center justify-center font-black text-red-900 text-lg">
      {wordName[0]}
    </div>
  );
};

export const HindiMatchWordStage: React.FC<HindiMatchWordStageProps> = ({
  soundEnabled,
  onHome,
}) => {
  const [levelIndex, setLevelIndex] = useState(0);
  const currentSet = HINDI_MATCH_LEVELS[levelIndex];

  const [letterItems, setLetterItems] = useState<HindiMatchItem[]>(currentSet.items);
  const [objectItems, setObjectItems] = useState<HindiMatchItem[]>([]);
  const [matchedIds, setMatchedIds] = useState<Set<string>>(new Set());
  const [selectedLetterId, setSelectedLetterId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showLevelVictory, setShowLevelVictory] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const objectRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const [lines, setLines] = useState<{ id: string; x1: number; y1: number; x2: number; y2: number }[]>([]);
  const [draggingFrom, setDraggingFrom] = useState<string | null>(null);
  const [dragLine, setDragLine] = useState<{ x1: number; y1: number; x2: number; y2: number } | null>(null);
  const [errorId, setErrorId] = useState<string | null>(null);

  useEffect(() => {
    const items = HINDI_MATCH_LEVELS[levelIndex].items;
    setLetterItems(items);

    if (HINDI_MATCH_LEVELS[levelIndex].defaultBottomOrder) {
      const orderMap = HINDI_MATCH_LEVELS[levelIndex].defaultBottomOrder;
      const ordered = orderMap
        .map((id) => items.find((it) => it.id === id))
        .filter((it): it is HindiMatchItem => it !== undefined);
      setObjectItems(ordered);
    } else {
      setObjectItems([...items]);
    }

    setMatchedIds(new Set());
    setSelectedLetterId(null);
    setDraggingFrom(null);
    setDragLine(null);
    setLines([]);
    setShowLevelVictory(false);
  }, [levelIndex]);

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

  const handleLetterPointerDown = (item: HindiMatchItem, e: React.PointerEvent) => {
    if (matchedIds.has(item.id)) return;

    sounds.playSnap(soundEnabled);
    setSelectedLetterId(item.id);
    setDraggingFrom(item.id);

    try {
      if (containerRef.current) {
        containerRef.current.setPointerCapture(e.pointerId);
      }
    } catch {
      // Ignore if pointer capture is unsupported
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

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingFrom || !dragLine || !containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const currentX = e.clientX - containerRect.left;
    const currentY = e.clientY - containerRect.top;

    setDragLine((prev) => (prev ? { ...prev, x2: currentX, y2: currentY } : null));
  };

  const processMatchAttempt = (letterId: string, targetObjectId: string) => {
    if (matchedIds.has(targetObjectId)) return;
    const item = letterItems.find((it) => it.id === letterId);
    if (!item) return;

    if (letterId === targetObjectId) {
      sounds.speakHindiMatchPair(item.letter, item.wordName, soundEnabled);
      const nextMatched = new Set(matchedIds);
      nextMatched.add(letterId);
      setMatchedIds(nextMatched);
      setScore((prev) => prev + 10);
      setSelectedLetterId(null);

      if (nextMatched.size === letterItems.length) {
        setTimeout(() => {
          sounds.playVictory(soundEnabled);
          setShowLevelVictory(true);
        }, 1200);
      }
    } else {
      sounds.speakMatchWrong(soundEnabled);
      setErrorId(targetObjectId);
      setTimeout(() => setErrorId(null), 500);
      setScore((prev) => Math.max(0, prev - 5));
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!draggingFrom) return;

    const activeLetterId = draggingFrom;
    setDraggingFrom(null);
    setDragLine(null);

    let targetId: string | null = null;
    const elem = document.elementFromPoint(e.clientX, e.clientY);
    const objectCard = elem?.closest('[data-object-id]');
    if (objectCard) {
      targetId = objectCard.getAttribute('data-object-id');
    }

    // Mobile touch tolerance fallback
    if (!targetId) {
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
            targetId = it.id;
            break;
          }
        }
      }
    }

    if (targetId && !matchedIds.has(targetId)) {
      processMatchAttempt(activeLetterId, targetId);
    }
  };

  const handleObjectClick = (item: HindiMatchItem) => {
    if (matchedIds.has(item.id)) return;
    if (!selectedLetterId) {
      sounds.playSnap(soundEnabled);
      return;
    }
    processMatchAttempt(selectedLetterId, item.id);
  };

  const handleNextLevel = () => {
    sounds.playVictory(soundEnabled);
    setLevelIndex((prev) => (prev + 1) % HINDI_MATCH_LEVELS.length);
  };

  const handleSelectLevelTab = (idx: number) => {
    sounds.playSnap(soundEnabled);
    setLevelIndex(idx);
  };

  const handleReplayLevel = () => {
    sounds.playPop(soundEnabled);
    setMatchedIds(new Set());
    setSelectedLetterId(null);
    setDraggingFrom(null);
    setDragLine(null);
    setLines([]);
    setShowLevelVictory(false);
  };

  return (
    <div
      id="hindi-match-word-stage"
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative w-full h-full max-h-[100dvh] overflow-hidden select-none flex flex-col justify-between touch-none box-border"
      style={{
        backgroundImage: 'radial-gradient(circle at 50% 30%, #a2e8dd 0%, #a8e063 45%, #56ab2f 100%)',
      }}
    >
      {/* Cartoon Forest Background Scene (same to same as English MatchWordStage) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-10 -left-12 w-48 sm:w-80 h-full bg-amber-900/40 rounded-r-full" />
        <div className="absolute -top-16 -left-20 w-64 sm:w-96 h-80 sm:h-[450px] bg-green-600/90 rounded-full border-b-8 border-green-400 shadow-2xl" />

        <div className="absolute -top-10 -right-12 w-48 sm:w-80 h-full bg-amber-900/40 rounded-l-full" />
        <div className="absolute -top-16 -right-20 w-64 sm:w-96 h-80 sm:h-[450px] bg-green-600/90 rounded-full border-b-8 border-green-400 shadow-2xl" />

        <div className="absolute bottom-0 inset-x-0 h-40 sm:h-56 bg-gradient-to-t from-emerald-800 via-green-600 to-transparent" />
      </div>

      {/* TOP HEADER BAR (Matching English MatchWordStage) */}
      <div id="hindi-match-top-bar" className="relative z-30 w-full px-2 sm:px-6 pt-1 sm:pt-2 pb-0.5 flex flex-col gap-1 max-w-7xl mx-auto shrink-0">
        <div className="w-full flex items-center justify-between gap-2">
          <motion.button
            id="btn-hindi-match-home"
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

          <div className="flex flex-col items-center justify-center">
            <h1
              className="text-lg sm:text-3xl md:text-4xl font-black text-red-600 tracking-wide uppercase drop-shadow-lg"
              style={{
                textShadow: '2px 2px 0px #fef08a, -2px -2px 0px #fef08a, 2px -2px 0px #fef08a, -2px 2px 0px #fef08a, 0 3px 6px rgba(0,0,0,0.3)',
              }}
            >
              शब्द मिलाओ
            </h1>
          </div>

          <motion.button
            id="btn-hindi-match-next"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={handleNextLevel}
            className="bg-sky-400 border-2 sm:border-3 border-red-600 text-yellow-300 font-black text-sm sm:text-2xl px-4 sm:px-8 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl shadow-xl cursor-pointer flex items-center justify-center"
            style={{
              textShadow: '1px 1px 0px #000, -1px -1px 0px #000',
              boxShadow: '0 6px 12px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.6)',
            }}
          >
            Next
          </motion.button>
        </div>

        {/* Compact 1-9 Level Switcher Strip */}
        <div className="flex items-center justify-center gap-1 sm:gap-1.5">
          <div className="flex items-center gap-1 bg-black/35 px-2 py-0.5 rounded-xl border border-white/25 backdrop-blur-xs">
            {HINDI_MATCH_LEVELS.map((lvl, idx) => (
              <button
                key={lvl.id}
                onClick={() => handleSelectLevelTab(idx)}
                className={`w-6 h-5 sm:w-7 sm:h-6 rounded-md text-[11px] sm:text-xs font-black transition-all cursor-pointer flex items-center justify-center ${
                  levelIndex === idx
                    ? 'bg-yellow-400 text-red-950 scale-110 shadow-md ring-2 ring-white'
                    : 'bg-white/25 text-white hover:bg-white/45'
                }`}
                title={lvl.title}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SVG CONNECTING LINES OVERLAY */}
      <svg
        id="match-connecting-lines-svg"
        className="absolute inset-0 w-full h-full pointer-events-none z-20"
      >
        <defs>
          <filter id="hindi-match-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {dragLine && (
          <g id="hindi-drag-line-active">
            <line
              x1={dragLine.x1}
              y1={dragLine.y1}
              x2={dragLine.x2}
              y2={dragLine.y2}
              stroke="#ef4444"
              strokeWidth="10"
              strokeLinecap="round"
              opacity="0.9"
              filter="url(#hindi-match-glow)"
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
            <circle cx={dragLine.x1} cy={dragLine.y1} r="8" fill="#facc15" />
            <circle cx={dragLine.x2} cy={dragLine.y2} r="8" fill="#ef4444" />
          </g>
        )}

        {lines.map((line) => (
          <g key={line.id}>
            <line
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke="#22c55e"
              strokeWidth="12"
              strokeLinecap="round"
              opacity="0.85"
              filter="url(#hindi-match-glow)"
            />
            <line
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke="#fef08a"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx={line.x1} cy={line.y1} r="8" fill="#22c55e" />
            <circle cx={line.x2} cy={line.y2} r="8" fill="#22c55e" />
          </g>
        ))}
      </svg>

      {/* PLAYING CANVAS */}
      <div className="relative z-30 flex-1 flex flex-col justify-between w-full max-w-7xl mx-auto py-0.5 sm:py-2 px-2 sm:px-6 min-h-0">
        {/* TOP ROW: 5 HINDI LETTER TILES */}
        <div id="match-letters-row" className="w-full max-w-4xl mx-auto px-2 flex items-center justify-around sm:justify-center sm:gap-10 pt-0.5">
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
                <span
                  className="font-black text-xl sm:text-4xl md:text-5xl text-yellow-300 pointer-events-none leading-none"
                  style={{
                    textShadow: '2px 2px 0px #991b1b, -1px -1px 0px #991b1b, 1px -1px 0px #991b1b, -1px 1px 0px #991b1b',
                  }}
                >
                  {item.letter}
                </span>

                {isMatched && (
                  <div className="absolute -top-1.5 -right-1.5 bg-yellow-300 text-emerald-900 rounded-full p-0.5 sm:p-1 border-2 border-white shadow-lg pointer-events-none">
                    <Check className="w-3.5 h-3.5 sm:w-5 sm:h-5 stroke-[3]" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* MIDDLE CLEARANCE ZONE */}
        <div className="w-full flex-1 min-h-[36px] sm:min-h-[68px] pointer-events-none flex items-center justify-center opacity-40">
          <span className="text-[10px] sm:text-xs font-bold text-white tracking-wider bg-black/25 px-3 py-0.5 rounded-full backdrop-blur-xs">
            ⬇ अक्षर से रेखा खींचकर सही चित्र पर मिलाओ ⬇
          </span>
        </div>

        {/* BOTTOM ROW: 5 REAL OBJECT CARDS */}
        <div id="match-objects-row" className="w-full max-w-4xl mx-auto px-1 sm:px-2 flex items-center justify-around sm:justify-center sm:gap-8 pb-0.5">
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
                className={`relative w-16 h-20 sm:w-24 sm:h-28 md:w-28 md:h-32 rounded-xl sm:rounded-2xl border-3 sm:border-4 flex flex-col items-center justify-between cursor-pointer transition-all duration-200 shadow-xl p-1 ${
                  isMatched
                    ? 'bg-emerald-50 border-emerald-500 ring-4 ring-emerald-300/80'
                    : 'bg-white border-[#00a2ff] hover:border-sky-300 shadow-sky-950/40'
                }`}
                style={{
                  boxShadow: 'inset 0 3px 6px rgba(255,255,255,0.9), 0 6px 16px rgba(0,0,0,0.3)',
                }}
              >
                <div className="w-full flex-1 flex items-center justify-center overflow-hidden rounded-lg sm:rounded-xl bg-white">
                  <HindiRealObjectImage type={item.svgType} wordName={item.wordName} />
                </div>

                <div className="w-full bg-slate-900/85 rounded-md sm:rounded-lg py-0.5 px-1 text-center mt-0.5 shrink-0">
                  <span className="text-[10px] sm:text-xs md:text-sm font-black text-yellow-300 leading-tight block truncate">
                    {item.wordName}
                  </span>
                </div>

                {isMatched && (
                  <Sparkles className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 sm:w-5 sm:h-5 text-yellow-400 animate-spin pointer-events-none" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* FOOTER SCORE BAR (Matching English MatchWordStage) */}
      <div id="hindi-match-footer" className="relative z-30 w-full px-4 sm:px-6 py-1 bg-black/40 backdrop-blur-xs flex items-center justify-between shrink-0">
        <div className="text-yellow-300 font-bold text-[10px] sm:text-xs">
          {currentSet.title} • {currentSet.subtitle}
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-yellow-300 font-black text-xs sm:text-sm">SCORE:</span>
          <span className="text-white font-black text-sm sm:text-lg">{score}</span>
        </div>
      </div>

      {/* LEVEL VICTORY MODAL */}
      <AnimatePresence>
        {showLevelVictory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-gradient-to-b from-blue-900 to-indigo-950 border-4 border-yellow-400 rounded-3xl p-6 sm:p-8 max-w-sm w-full text-center shadow-2xl flex flex-col items-center"
            >
              <Sparkles className="w-14 h-14 text-yellow-300 animate-spin mb-2" />
              <h2 className="text-2xl sm:text-3xl font-black text-yellow-300 mb-1">
                बहुत बढ़िया! शाबाश!
              </h2>
              <p className="text-xs sm:text-sm text-white/90 mb-4 font-medium">
                आपने <strong className="text-yellow-300">{currentSet.title}</strong> की सभी 5 जोड़ियाँ सही मिला ली हैं!
              </p>

              <div className="flex items-center gap-3 w-full">
                <button
                  onClick={handleReplayLevel}
                  className="flex-1 py-2 px-3 rounded-xl bg-slate-700 hover:bg-slate-600 border border-white/40 text-white font-bold text-xs sm:text-sm shadow active:scale-95 cursor-pointer"
                >
                  दोबारा खेलें
                </button>

                <button
                  onClick={() => {
                    setShowLevelVictory(false);
                    handleNextLevel();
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
