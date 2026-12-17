import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Volume2,
  VolumeX,
  Sparkles,
  Trophy,
  CheckCircle2,
  RotateCcw,
  PartyPopper,
  Star,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { sounds } from '../utils/audio';

import appleImg from '../assets/images/shiny_red_apple_1785687700388.jpg';
import mangoImg from '../assets/images/fresh_mango_3d_1785735420713.jpg';
import grapesImg from '../assets/images/purple_grapes_3d_1785735388218.jpg';
import umbrellaImg from '../assets/images/purple_umbrella_3d_1785735563346.jpg';
import kiteImg from '../assets/images/flying_kite_3d_1785735532364.jpg';
import fishImg from '../assets/images/real_fish.jpg';
import elephantImg from '../assets/images/real_elephant.jpg';
import watchImg from '../assets/images/real_watch.jpg';
import phalImg from '../assets/images/real_phal.jpg';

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
import gyaniImg from '../assets/images/real_gyani.jpg';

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

interface HindiPictureItem {
  key: string;
  letter: string;
  word: string;
  english: string;
  img: string;
  mode: 'contain' | 'cover';
  borderColor: string;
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

// Scene 3: स्वर चित्र (अ - अः)
const SWAR_PICTURES: HindiPictureItem[] = [
  { key: 'anar', letter: 'अ', word: 'अनार', english: 'Pomegranate', img: pomegranateImg, mode: 'cover', borderColor: 'border-red-400' },
  { key: 'aam', letter: 'आ', word: 'आम', english: 'Mango', img: mangoImg, mode: 'contain', borderColor: 'border-amber-400' },
  { key: 'imli', letter: 'इ', word: 'इमली', english: 'Tamarind', img: tamarindImg, mode: 'cover', borderColor: 'border-orange-400' },
  { key: 'eekh', letter: 'ई', word: 'ईख', english: 'Sugarcane', img: sugarcaneImg, mode: 'cover', borderColor: 'border-green-400' },
  { key: 'ullu', letter: 'उ', word: 'उल्लू', english: 'Owl', img: owlImg, mode: 'cover', borderColor: 'border-yellow-400' },
  { key: 'oon', letter: 'ऊ', word: 'ऊन', english: 'Wool', img: oonImg, mode: 'contain', borderColor: 'border-pink-400' },
  { key: 'rishi', letter: 'ऋ', word: 'ऋषि', english: 'Sage', img: rishiMuniImg, mode: 'cover', borderColor: 'border-amber-300' },
  { key: 'edi', letter: 'ए', word: 'एड़ी', english: 'Heel', img: ediImg, mode: 'cover', borderColor: 'border-rose-300' },
  { key: 'ainak', letter: 'ऐ', word: 'ऐनक', english: 'Spectacles', img: ainakImg, mode: 'contain', borderColor: 'border-sky-400' },
  { key: 'okhli', letter: 'ओ', word: 'ओखली', english: 'Mortar', img: okhliImg, mode: 'cover', borderColor: 'border-teal-400' },
  { key: 'aurat', letter: 'औ', word: 'औरत', english: 'Mother / Woman', img: auratMaaImg, mode: 'cover', borderColor: 'border-fuchsia-400' },
  { key: 'angoor', letter: 'अं', word: 'अंगूर', english: 'Grapes', img: grapesImg, mode: 'contain', borderColor: 'border-purple-400' },
  { key: 'pratah', letter: 'अः', word: 'प्रातः', english: 'Morning Sunrise', img: pratahImg, mode: 'cover', borderColor: 'border-yellow-300' },
];

// Scene 4: व्यंजन चित्र (क - ज्ञ)
const VYANJAN_PICTURES: HindiPictureItem[] = [
  { key: 'kabootar', letter: 'क', word: 'कबूतर', english: 'Pigeon', img: pigeonImg, mode: 'cover', borderColor: 'border-sky-400' },
  { key: 'khargosh', letter: 'ख', word: 'खरगोश', english: 'Rabbit', img: rabbitImg, mode: 'cover', borderColor: 'border-pink-300' },
  { key: 'gamla', letter: 'ग', word: 'गमला', english: 'Flowerpot', img: gamlaImg, mode: 'contain', borderColor: 'border-emerald-400' },
  { key: 'ghadi', letter: 'घ', word: 'घड़ी', english: 'Watch', img: watchImg, mode: 'contain', borderColor: 'border-indigo-400' },
  { key: 'chammach', letter: 'च', word: 'चम्मच', english: 'Spoon', img: chammachImg, mode: 'contain', borderColor: 'border-slate-300' },
  { key: 'chhatri', letter: 'छ', word: 'छतरी', english: 'Umbrella', img: umbrellaImg, mode: 'contain', borderColor: 'border-purple-400' },
  { key: 'jahaz', letter: 'ज', word: 'जहाज', english: 'Ship', img: jahazImg, mode: 'cover', borderColor: 'border-blue-400' },
  { key: 'jhanda', letter: 'झ', word: 'झंडा', english: 'Flag', img: jhandaImg, mode: 'cover', borderColor: 'border-orange-400' },
  { key: 'tamatar', letter: 'ट', word: 'टमाटर', english: 'Tomato', img: tomatoImg, mode: 'cover', borderColor: 'border-red-400' },
  { key: 'thatthera', letter: 'ठ', word: 'ठठेरा', english: 'Coppersmith', img: thattheraImg, mode: 'cover', borderColor: 'border-amber-400' },
  { key: 'damru', letter: 'ड', word: 'डमरू', english: 'Damru Drum', img: damruImg, mode: 'contain', borderColor: 'border-yellow-400' },
  { key: 'dhakkan', letter: 'ढ', word: 'ढक्कन', english: 'Lid', img: dhakkanImg, mode: 'contain', borderColor: 'border-teal-400' },
  { key: 'tarbooj', letter: 'त', word: 'तरबूज', english: 'Watermelon', img: tarboojImg, mode: 'contain', borderColor: 'border-green-400' },
  { key: 'thermas', letter: 'थ', word: 'थर्मस', english: 'Thermos', img: thermasImg, mode: 'contain', borderColor: 'border-cyan-400' },
  { key: 'dawat', letter: 'द', word: 'दवात', english: 'Inkpot', img: dawatImg, mode: 'contain', borderColor: 'border-indigo-400' },
  { key: 'dhanush', letter: 'ध', word: 'धनुष', english: 'Bow', img: dhanushImg, mode: 'contain', borderColor: 'border-amber-400' },
  { key: 'nal', letter: 'न', word: 'नल', english: 'Water Tap', img: nalImg, mode: 'contain', borderColor: 'border-sky-400' },
  { key: 'patang', letter: 'प', word: 'पतंग', english: 'Kite', img: kiteImg, mode: 'cover', borderColor: 'border-rose-400' },
  { key: 'phal', letter: 'फ', word: 'फल', english: 'Fruits', img: phalImg, mode: 'contain', borderColor: 'border-lime-400' },
  { key: 'battakh', letter: 'ब', word: 'बत्तख', english: 'Duck', img: battakhImg, mode: 'contain', borderColor: 'border-yellow-400' },
  { key: 'bhalu', letter: 'भ', word: 'भालू', english: 'Bear', img: bhaluImg, mode: 'contain', borderColor: 'border-amber-500' },
  { key: 'machhli', letter: 'म', word: 'मछली', english: 'Fish', img: fishImg, mode: 'cover', borderColor: 'border-cyan-400' },
  { key: 'yagya', letter: 'य', word: 'यज्ञ', english: 'Sacred Fire', img: yagyaImg, mode: 'contain', borderColor: 'border-orange-400' },
  { key: 'rath', letter: 'र', word: 'रथ', english: 'Chariot', img: rathImg, mode: 'contain', borderColor: 'border-yellow-400' },
  { key: 'lattoo', letter: 'ल', word: 'लट्टू', english: 'Spinning Top', img: lattooImg, mode: 'contain', borderColor: 'border-red-400' },
  { key: 'vak', letter: 'व', word: 'वक', english: 'Crane', img: vakImg, mode: 'contain', borderColor: 'border-sky-300' },
  { key: 'shaljam', letter: 'श', word: 'शलजम', english: 'Turnip', img: shaljamImg, mode: 'contain', borderColor: 'border-purple-400' },
  { key: 'shatkon', letter: 'ष', word: 'षट्कोण', english: 'Hexagon', img: shatkonImg, mode: 'cover', borderColor: 'border-fuchsia-400' },
  { key: 'seb', letter: 'स', word: 'सेब', english: 'Apple', img: appleImg, mode: 'contain', borderColor: 'border-red-500' },
  { key: 'haathi', letter: 'ह', word: 'हाथी', english: 'Elephant', img: elephantImg, mode: 'contain', borderColor: 'border-slate-300' },
  { key: 'kshatriya', letter: 'क्ष', word: 'क्षत्रिय', english: 'Warrior', img: kshatriyaImg, mode: 'contain', borderColor: 'border-amber-400' },
  { key: 'trishul', letter: 'त्र', word: 'त्रिशूल', english: 'Trident', img: trishulImg, mode: 'contain', borderColor: 'border-yellow-300' },
  { key: 'gyani', letter: 'ज्ञ', word: 'ज्ञानी', english: 'Scholar / Wise Sage', img: gyaniImg, mode: 'cover', borderColor: 'border-emerald-400' },
];

const TOTAL_HINDI_LETTERS = SWAR_LETTERS.length + VYANJAN_LETTERS.length; // 49
const TOTAL_HINDI_PICTURES = SWAR_PICTURES.length + VYANJAN_PICTURES.length; // 46
const PICTURE_FEEDBACK_MS = 4500;

export const HindiClickLetterStage: React.FC<HindiClickLetterStageProps> = ({
  soundEnabled,
  onToggleSound,
  onBack,
}) => {
  // 0 = स्वर (अ - अः); 1 = व्यंजन (क - ज्ञ); 2 = चित्र: स्वर (अ - अः); 3 = चित्र: व्यंजन (क - ज्ञ)
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [clickedLetters, setClickedLetters] = useState<Set<string>>(new Set());
  const [clickedPictures, setClickedPictures] = useState<Set<string>>(new Set());
  const [score, setScore] = useState<number>(0);
  const [activeLetter, setActiveLetter] = useState<HindiLetterInfo | null>(null);
  const [popParticle, setPopParticle] = useState<{ id: number; letter: string } | null>(null);

  const [pictureModal, setPictureModal] = useState<{
    id: number;
    item: HindiPictureItem;
    isNew: boolean;
  } | null>(null);
  const pictureTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (pictureTimerRef.current !== null) {
        window.clearTimeout(pictureTimerRef.current);
      }
    };
  }, []);

  const displayedLetters = pageIndex === 0 ? SWAR_LETTERS : VYANJAN_LETTERS;
  const displayedPictures = pageIndex === 2 ? SWAR_PICTURES : VYANJAN_PICTURES;
  const isPictureScene = pageIndex === 2 || pageIndex === 3;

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

  const handlePictureClick = (item: HindiPictureItem) => {
    sounds.speakHindiPictureWord(item.key, item.letter, item.word, soundEnabled);

    const isNew = !clickedPictures.has(item.key);
    if (isNew) {
      setClickedPictures((prev) => new Set(prev).add(item.key));
      setScore((s) => s + 10);
    }

    if (pictureTimerRef.current !== null) {
      window.clearTimeout(pictureTimerRef.current);
    }

    setPictureModal({ id: Date.now(), item, isNew });
    pictureTimerRef.current = window.setTimeout(() => {
      setPictureModal(null);
      pictureTimerRef.current = null;
    }, PICTURE_FEEDBACK_MS);
  };

  const closePictureModal = () => {
    if (pictureTimerRef.current !== null) {
      window.clearTimeout(pictureTimerRef.current);
      pictureTimerRef.current = null;
    }
    setPictureModal(null);
  };

  const handleResetProgress = () => {
    sounds.playPop(soundEnabled);
    setClickedLetters(new Set());
    setClickedPictures(new Set());
    setScore(0);
    setActiveLetter(null);
    closePictureModal();
  };

  const letterProgressPercent = Math.round((clickedLetters.size / TOTAL_HINDI_LETTERS) * 100);
  const pictureProgressPercent = Math.round((clickedPictures.size / TOTAL_HINDI_PICTURES) * 100);

  return (
    <div
      id="hindi-click-stage-container"
      className="relative w-full h-full max-h-[100dvh] flex flex-col items-center justify-between p-1.5 sm:p-2.5 text-white select-none overflow-hidden min-h-0"
    >
      {/* Top Header Bar */}
      <div
        id="hindi-click-header"
        className="w-full flex items-center justify-between z-20 max-w-6xl px-1 sm:px-2 shrink-0 gap-1 sm:gap-2 mb-0.5 overflow-x-auto [scrollbar-width:none]"
      >
        {/* Back button */}
        <button
          onClick={() => {
            sounds.playPop(soundEnabled);
            onBack();
          }}
          className="px-2 sm:px-3 py-1 rounded-full bg-black/60 hover:bg-black/80 border border-white/30 text-yellow-300 flex items-center gap-1 text-[11px] sm:text-sm font-black active:scale-95 transition-all shadow-md cursor-pointer shrink-0"
          title="Back to Hindi Menu"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">वापस (Back)</span>
        </button>

        {/* 4 Scene Switcher Tabs */}
        <div className="flex items-center bg-black/70 p-0.5 rounded-full border border-white/30 shrink-0 gap-0.5">
          <button
            onClick={() => {
              sounds.playSnap(soundEnabled);
              closePictureModal();
              setPageIndex(0);
            }}
            className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              pageIndex === 0
                ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-yellow-300 shadow-md ring-2 ring-yellow-400'
                : 'text-white/80 hover:text-white'
            }`}
          >
            स्वर (अ-अः)
          </button>
          <button
            onClick={() => {
              sounds.playSnap(soundEnabled);
              closePictureModal();
              setPageIndex(1);
            }}
            className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              pageIndex === 1
                ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-yellow-300 shadow-md ring-2 ring-yellow-400'
                : 'text-white/80 hover:text-white'
            }`}
          >
            व्यंजन (क-ज्ञ)
          </button>
          <button
            onClick={() => {
              sounds.playSnap(soundEnabled);
              closePictureModal();
              setPageIndex(2);
            }}
            className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              pageIndex === 2
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-yellow-300 shadow-md ring-2 ring-yellow-400'
                : 'text-white/80 hover:text-white'
            }`}
          >
            चित्र (अ-अः)
          </button>
          <button
            onClick={() => {
              sounds.playSnap(soundEnabled);
              closePictureModal();
              setPageIndex(3);
            }}
            className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              pageIndex === 3
                ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-yellow-200 shadow-md ring-2 ring-yellow-300'
                : 'text-white/80 hover:text-white'
            }`}
          >
            चित्र (क-ज्ञ)
          </button>
        </div>

        {/* Score & Sound */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="flex items-center gap-1 bg-amber-500/90 text-slate-950 font-black px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-sm shadow-md border border-yellow-200">
            <Trophy className="w-3.5 h-3.5 fill-slate-950 text-slate-950" />
            <span>{score}</span>
          </div>

          <button
            onClick={onToggleSound}
            className="p-1 sm:p-1.5 rounded-full bg-black/60 hover:bg-black/80 border border-white/30 text-white active:scale-95 transition-transform cursor-pointer"
            title="Toggle Sound"
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-300" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-400" />
            )}
          </button>
        </div>
      </div>

      {/* Sub-Header: Active Letter Card Banner & Stats */}
      <div className="w-full max-w-6xl flex items-center justify-between px-2 py-0.5 z-10 shrink-0 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[11px] sm:text-xs font-bold text-yellow-200 truncate">
            {pageIndex === 0
              ? 'स्वर (अ से अः) दबाएं:'
              : pageIndex === 1
              ? 'व्यंजन (क से ज्ञ) दबाएं:'
              : pageIndex === 2
              ? 'अनार (अ) से प्रातः (अः) तक किसी भी चित्र पर क्लिक करें:'
              : 'कबूतर (क) से ज्ञानी (ज्ञ) तक किसी भी चित्र पर क्लिक करें:'}
          </span>
          <span className="text-[10px] sm:text-[11px] bg-blue-900/60 border border-blue-400/40 text-blue-200 px-2 py-0.5 rounded-full font-semibold shrink-0">
            {isPictureScene
              ? `खोजी गईं: ${clickedPictures.size} / ${TOTAL_HINDI_PICTURES} (${pictureProgressPercent}%)`
              : `खोजी गईं: ${clickedLetters.size} / ${TOTAL_HINDI_LETTERS} (${letterProgressPercent}%)`}
          </span>
        </div>

        {/* Active Letter Spoken Banner (Letter scenes only) */}
        {!isPictureScene && activeLetter && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-1.5 bg-yellow-400 text-blue-950 px-3 py-0.5 rounded-full font-black text-xs sm:text-sm shadow-lg border border-white shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 fill-blue-950" />
            <span>
              {activeLetter.letter} : {activeLetter.category} ({activeLetter.roman})
            </span>
          </motion.div>
        )}
      </div>

      {/* MAIN GRID */}
      {isPictureScene ? (
        /* SCENE 3 (अ - अः) & SCENE 4 (क - ज्ञ): ONLY IMAGES */
        <div
          id="hindi-picture-words-grid"
          className="flex-1 w-full max-w-6xl flex items-center justify-center p-1 z-10 overflow-y-auto min-h-0"
        >
          <div
            className={`grid my-auto w-full ${
              pageIndex === 2
                ? 'grid-cols-5 sm:grid-cols-7 gap-2 [@media(min-height:580px)]:gap-3 max-w-[560px] [@media(min-height:460px)]:max-w-[660px] [@media(min-height:580px)]:max-w-4xl'
                : 'grid-cols-7 sm:grid-cols-11 gap-1.5 [@media(min-height:580px)]:gap-2 max-w-[740px] [@media(min-height:460px)]:max-w-[840px] [@media(min-height:580px)]:max-w-5xl'
            }`}
          >
            {displayedPictures.map((item) => {
              const isClicked = clickedPictures.has(item.key);
              const isCurrent = pictureModal?.item.key === item.key;

              return (
                <motion.button
                  key={item.key}
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => handlePictureClick(item)}
                  aria-label={`${item.letter} से ${item.word}`}
                  className={`group relative aspect-square w-full bg-white rounded-xl sm:rounded-2xl border-2 sm:border-[3px] ${
                    isCurrent
                      ? 'border-yellow-400 ring-4 ring-yellow-300 shadow-xl scale-105'
                      : isClicked
                      ? 'border-emerald-400 ring-2 ring-emerald-300/80 shadow-md'
                      : `${item.borderColor} hover:ring-2 hover:ring-yellow-300 shadow-md`
                  } overflow-hidden flex items-center justify-center cursor-pointer select-none touch-manipulation transition-all`}
                >
                  <img
                    src={item.img}
                    alt={item.word}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full ${
                      item.mode === 'contain' ? 'object-contain p-1' : 'object-cover'
                    } pointer-events-none`}
                  />

                  {isClicked && (
                    <div className="absolute top-1 right-1 bg-emerald-600/95 rounded-full p-0.5 shadow border border-white">
                      <CheckCircle2 className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-yellow-300" />
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      ) : (
        /* SCENE 1 (स्वर) & SCENE 2 (व्यंजन): LETTER TILES */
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
      )}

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

      {/* BIG IMAGE & CONGRATS FEEDBACK POPUP MODAL (for Hindi Picture Word clicks) */}
      <AnimatePresence>
        {pictureModal && (
          <motion.div
            key={pictureModal.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePictureModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-2 sm:p-4"
          >
            <motion.div
              initial={{ scale: 0.72, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: -12 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl max-h-[92dvh] overflow-y-auto rounded-2xl sm:rounded-3xl border-[3px] sm:border-4 border-yellow-300 bg-gradient-to-br from-emerald-800 via-teal-800 to-blue-900 p-3 sm:p-5 shadow-2xl flex flex-col items-center text-center"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closePictureModal}
                aria-label="Close"
                className="absolute top-2 right-2 p-1 rounded-full bg-black/50 hover:bg-black/75 border border-white/30 text-white cursor-pointer active:scale-90"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Top Congrats Banner */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-2 [@media(min-height:580px)]:mb-3 pr-6">
                <div className="flex items-center gap-1.5 bg-yellow-400 text-red-950 px-3 sm:px-4 py-0.5 sm:py-1 rounded-full border-2 border-white shadow-lg font-black text-xs sm:text-base">
                  <PartyPopper className="w-4 h-4 sm:w-5 sm:h-5 text-red-700 animate-bounce" />
                  <span>🎉 CONGRATS! बधाई हो! शाबाश!</span>
                </div>
                {pictureModal.isNew && (
                  <div className="flex items-center gap-1 bg-amber-300 text-red-950 px-2.5 py-0.5 sm:py-1 rounded-full border-2 border-white shadow font-black text-xs sm:text-sm">
                    <Star className="w-3.5 h-3.5 fill-red-700 text-red-700" />
                    <span>+10</span>
                  </div>
                )}
              </div>

              {/* Main Large Image + Phrase Row */}
              <div className="flex flex-row items-center justify-center gap-3 sm:gap-5 w-full">
                {/* BIG IMAGE PREVIEW */}
                <div className="shrink-0 w-28 h-28 [@media(min-height:440px)]:w-32 [@media(min-height:440px)]:h-32 [@media(min-height:580px)]:w-44 [@media(min-height:580px)]:h-44 bg-white rounded-2xl sm:rounded-3xl border-[3px] sm:border-4 border-yellow-300 shadow-2xl overflow-hidden flex items-center justify-center p-1.5">
                  <img
                    src={pictureModal.item.img}
                    alt={pictureModal.item.word}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full ${
                      pictureModal.item.mode === 'contain' ? 'object-contain' : 'object-cover rounded-xl'
                    }`}
                  />
                </div>

                {/* Big Hindi Letter & Meaning Feedback */}
                <div className="flex flex-col items-start text-left min-w-0">
                  <div className="inline-flex items-center gap-2 bg-[#ff0000] border-2 border-yellow-300 rounded-xl sm:rounded-2xl px-3 sm:px-4 py-1 sm:py-1.5 shadow-lg mb-1.5">
                    <span className="font-black text-2xl [@media(min-height:580px)]:text-4xl text-[#ffff00] leading-none">
                      {pictureModal.item.letter} से {pictureModal.item.word}
                    </span>
                  </div>

                  <p className="text-base [@media(min-height:580px)]:text-xl font-black text-yellow-200 drop-shadow">
                    {pictureModal.item.english}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      sounds.speakHindiPictureWord(
                        pictureModal.item.key,
                        pictureModal.item.letter,
                        pictureModal.item.word,
                        soundEnabled
                      )
                    }
                    className="mt-2 inline-flex items-center gap-1.5 bg-black/45 hover:bg-black/65 border border-yellow-300/70 text-yellow-200 px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer active:scale-95"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
                    <span>फिर से सुनें</span>
                  </button>
                </div>
              </div>

              {/* Countdown Progress Bar */}
              <motion.div
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: PICTURE_FEEDBACK_MS / 1000, ease: 'linear' }}
                className="absolute bottom-0 left-0 h-1.5 bg-gradient-to-r from-yellow-300 via-amber-300 to-emerald-400"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Bar: Next/Previous Scene Controls & Reset */}
      <div
        id="hindi-bottom-nav"
        className="w-full max-w-6xl flex items-center justify-between px-2 pt-1 z-20 shrink-0 gap-2"
      >
        <button
          onClick={handleResetProgress}
          className="px-2.5 py-1 rounded-full bg-black/60 hover:bg-black/80 border border-white/20 text-white/80 hover:text-white flex items-center gap-1 text-[11px] font-semibold active:scale-95 transition-all cursor-pointer shrink-0"
          title="Reset Discovered Progress"
        >
          <RotateCcw className="w-3 h-3" />
          <span>रीसेट (Reset)</span>
        </button>

        <div className="flex items-center gap-2 pr-8 sm:pr-10">
          {pageIndex > 0 && (
            <button
              onClick={() => {
                sounds.playSnap(soundEnabled);
                closePictureModal();
                setPageIndex((p) => Math.max(0, p - 1));
              }}
              className="px-3 sm:px-4 py-1 rounded-full bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-500 hover:to-indigo-600 border border-white text-yellow-300 font-black text-[11px] sm:text-sm flex items-center gap-1 shadow-lg active:scale-95 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                {pageIndex === 1
                  ? 'पिछला: स्वर (अ-अः)'
                  : pageIndex === 2
                  ? 'पिछला: व्यंजन (क-ज्ञ)'
                  : 'पिछला: चित्र (अ-अः)'}
              </span>
            </button>
          )}

          {pageIndex < 3 && (
            <button
              onClick={() => {
                sounds.playSnap(soundEnabled);
                closePictureModal();
                setPageIndex((p) => Math.min(3, p + 1));
              }}
              className={`px-3 sm:px-4 py-1 rounded-full border border-white text-yellow-300 font-black text-[11px] sm:text-sm flex items-center gap-1 shadow-lg active:scale-95 transition-all cursor-pointer ${
                pageIndex === 0
                  ? 'bg-gradient-to-r from-purple-600 to-pink-700 hover:from-purple-500 hover:to-pink-600'
                  : pageIndex === 1
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600'
                  : 'bg-gradient-to-r from-amber-600 to-orange-700 hover:from-amber-500 hover:to-orange-600'
              }`}
            >
              <span>
                {pageIndex === 0
                  ? 'अगला: व्यंजन (क-ज्ञ)'
                  : pageIndex === 1
                  ? 'अगला: चित्र (अ-अः)'
                  : 'अगला: चित्र (क-ज्ञ)'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
