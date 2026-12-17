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
import ballImg from '../assets/images/beach_ball_3d_1785687713302.jpg';
import catImg from '../assets/images/real_cat.jpg';
import dogImg from '../assets/images/cute_golden_puppy_1785687671241.jpg';
import elephantImg from '../assets/images/real_elephant.jpg';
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

interface EnglishClickLetterStageProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBack: () => void;
}

interface LetterInfo {
  letter: string;
  upper: string;
  hindi: string;
  isCapital: boolean;
  color: string;
}

interface PictureWordItem {
  letter: string;
  word: string;
  hindiPron: string;
  hindiMeaning: string;
  img: string;
  mode: 'contain' | 'cover';
  borderColor: string;
}

const HINDI_LETTER_NAMES: Record<string, string> = {
  A: 'ए',
  B: 'बी',
  C: 'सी',
  D: 'डी',
  E: 'ई',
  F: 'एफ़',
  G: 'जी',
  H: 'एच',
  I: 'आई',
  J: 'जे',
  K: 'के',
  L: 'एल',
  M: 'एम',
  N: 'एन',
  O: 'ओ',
  P: 'पी',
  Q: 'क्यू',
  R: 'आर',
  S: 'एस',
  T: 'टी',
  U: 'यू',
  V: 'वी',
  W: 'डब्ल्यू',
  X: 'एक्स',
  Y: 'वाई',
  Z: 'ज़ेड',
};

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

const PICTURE_WORDS: PictureWordItem[] = [
  { letter: 'A', word: 'Apple', hindiPron: 'ए फॉर एप्पल', hindiMeaning: 'सेब', img: appleImg, mode: 'contain', borderColor: 'border-red-400' },
  { letter: 'B', word: 'Ball', hindiPron: 'बी फॉर बॉल', hindiMeaning: 'गेंद', img: ballImg, mode: 'contain', borderColor: 'border-sky-400' },
  { letter: 'C', word: 'Cat', hindiPron: 'सी फॉर कैट', hindiMeaning: 'बिल्ली', img: catImg, mode: 'contain', borderColor: 'border-amber-400' },
  { letter: 'D', word: 'Dog', hindiPron: 'डी फॉर डॉग', hindiMeaning: 'कुत्ता', img: dogImg, mode: 'contain', borderColor: 'border-orange-400' },
  { letter: 'E', word: 'Elephant', hindiPron: 'ई फॉर एलिफेंट', hindiMeaning: 'हाथी', img: elephantImg, mode: 'contain', borderColor: 'border-slate-300' },
  { letter: 'F', word: 'Fish', hindiPron: 'एफ़ फॉर फिश', hindiMeaning: 'मछली', img: fishImg, mode: 'cover', borderColor: 'border-cyan-400' },
  { letter: 'G', word: 'Grapes', hindiPron: 'जी फॉर ग्रेप्स', hindiMeaning: 'अंगूर', img: grapesImg, mode: 'contain', borderColor: 'border-purple-400' },
  { letter: 'H', word: 'Hat', hindiPron: 'एच फॉर हैट', hindiMeaning: 'टोपी', img: hatImg, mode: 'contain', borderColor: 'border-blue-400' },
  { letter: 'I', word: 'Ice Cream', hindiPron: 'आई फॉर आइसक्रीम', hindiMeaning: 'आइसक्रीम', img: icecreamImg, mode: 'contain', borderColor: 'border-pink-400' },
  { letter: 'J', word: 'Jug', hindiPron: 'जे फॉर जग', hindiMeaning: 'जग', img: jugImg, mode: 'contain', borderColor: 'border-teal-400' },
  { letter: 'K', word: 'Kite', hindiPron: 'के फॉर काइट', hindiMeaning: 'पतंग', img: kiteImg, mode: 'cover', borderColor: 'border-rose-400' },
  { letter: 'L', word: 'Lion', hindiPron: 'एल फॉर लायन', hindiMeaning: 'शेर', img: lionImg, mode: 'contain', borderColor: 'border-yellow-400' },
  { letter: 'M', word: 'Mango', hindiPron: 'एम फॉर मैंगो', hindiMeaning: 'आम', img: mangoImg, mode: 'contain', borderColor: 'border-amber-400' },
  { letter: 'N', word: 'Nest', hindiPron: 'एन फॉर नेस्ट', hindiMeaning: 'घोंसला', img: nestImg, mode: 'contain', borderColor: 'border-emerald-400' },
  { letter: 'O', word: 'Orange', hindiPron: 'ओ फॉर ऑरेंज', hindiMeaning: 'संतरा', img: orangeImg, mode: 'contain', borderColor: 'border-orange-400' },
  { letter: 'P', word: 'Parrot', hindiPron: 'पी फॉर पैरट', hindiMeaning: 'तोता', img: parrotImg, mode: 'cover', borderColor: 'border-green-400' },
  { letter: 'Q', word: 'Queen', hindiPron: 'क्यू फॉर क्वीन', hindiMeaning: 'रानी', img: queenImg, mode: 'contain', borderColor: 'border-yellow-300' },
  { letter: 'R', word: 'Rose', hindiPron: 'आर फॉर रोज़', hindiMeaning: 'गुलाब', img: roseImg, mode: 'contain', borderColor: 'border-rose-400' },
  { letter: 'S', word: 'Sun', hindiPron: 'एस फॉर सन', hindiMeaning: 'सूरज', img: sunImg, mode: 'cover', borderColor: 'border-amber-300' },
  { letter: 'T', word: 'Tiger', hindiPron: 'टी फॉर टाइगर', hindiMeaning: 'बाघ', img: tigerImg, mode: 'contain', borderColor: 'border-orange-500' },
  { letter: 'U', word: 'Umbrella', hindiPron: 'यू फॉर अम्ब्रेला', hindiMeaning: 'छाता', img: umbrellaImg, mode: 'contain', borderColor: 'border-violet-400' },
  { letter: 'V', word: 'Van', hindiPron: 'वी फॉर वैन', hindiMeaning: 'गाड़ी', img: vanImg, mode: 'contain', borderColor: 'border-red-400' },
  { letter: 'W', word: 'Watch', hindiPron: 'डब्ल्यू फॉर वॉच', hindiMeaning: 'घड़ी', img: watchImg, mode: 'contain', borderColor: 'border-indigo-400' },
  { letter: 'X', word: 'Xylophone', hindiPron: 'एक्स फॉर ज़ायलोफ़ोन', hindiMeaning: 'जलतरंग', img: xylophoneImg, mode: 'contain', borderColor: 'border-fuchsia-400' },
  { letter: 'Y', word: 'Yak', hindiPron: 'वाई फॉर याक', hindiMeaning: 'पहाड़ी बैल (याक)', img: yakImg, mode: 'cover', borderColor: 'border-cyan-300' },
  { letter: 'Z', word: 'Zebra', hindiPron: 'ज़ेड फॉर ज़ेबरा', hindiMeaning: 'ज़ेबरा', img: zebraImg, mode: 'cover', borderColor: 'border-emerald-400' },
];

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const CAPITAL_LETTERS: LetterInfo[] = ALPHABET.map((ch, idx) => ({
  letter: ch,
  upper: ch,
  hindi: HINDI_LETTER_NAMES[ch] || ch,
  isCapital: true,
  color: CARD_COLORS[idx % CARD_COLORS.length],
}));

const SMALL_LETTERS: LetterInfo[] = ALPHABET.map((ch, idx) => ({
  letter: ch.toLowerCase(),
  upper: ch,
  hindi: HINDI_LETTER_NAMES[ch] || ch,
  isCapital: false,
  color: CARD_COLORS[idx % CARD_COLORS.length],
}));

const PICTURE_FEEDBACK_MS = 4500;

export const EnglishClickLetterStage: React.FC<EnglishClickLetterStageProps> = ({
  soundEnabled,
  onToggleSound,
  onBack,
}) => {
  // Page 0 = Capital Letters (A - Z); Page 1 = Small Letters (a - z); Page 2 = A - Z Word Pictures (Apple - Zebra)
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [clickedLetters, setClickedLetters] = useState<Set<string>>(new Set());
  const [clickedPictures, setClickedPictures] = useState<Set<string>>(new Set());
  const [score, setScore] = useState<number>(0);
  const [activeLetter, setActiveLetter] = useState<LetterInfo | null>(null);
  const [popParticle, setPopParticle] = useState<{ id: number; letter: string } | null>(null);

  const [pictureModal, setPictureModal] = useState<{
    id: number;
    item: PictureWordItem;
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

  const displayedLetters = pageIndex === 0 ? CAPITAL_LETTERS : SMALL_LETTERS;

  const handleTileClick = (item: LetterInfo) => {
    sounds.speakClickLetter(item.letter, soundEnabled);
    setActiveLetter(item);

    if (!clickedLetters.has(item.letter)) {
      setClickedLetters((prev) => new Set(prev).add(item.letter));
      setScore((s) => s + 10);
      setPopParticle({ id: Date.now(), letter: item.letter });
      setTimeout(() => setPopParticle(null), 1200);
    }
  };

  const handlePictureClick = (item: PictureWordItem) => {
    sounds.speakAlphabetWordPicture(item.letter, soundEnabled);

    const isNew = !clickedPictures.has(item.letter);
    if (isNew) {
      setClickedPictures((prev) => new Set(prev).add(item.letter));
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

  const letterProgressPercent = Math.round((clickedLetters.size / 52) * 100);
  const pictureProgressPercent = Math.round((clickedPictures.size / 26) * 100);

  return (
    <div
      id="english-click-stage-container"
      className="relative w-full h-full max-h-[100dvh] flex flex-col items-center justify-between p-1.5 sm:p-2.5 text-white select-none overflow-hidden min-h-0"
    >
      {/* Top Header Bar */}
      <div
        id="english-click-header"
        className="w-full flex items-center justify-between z-20 max-w-6xl px-1 sm:px-2 shrink-0 gap-1 sm:gap-2 mb-0.5 overflow-x-auto [scrollbar-width:none]"
      >
        {/* Back button */}
        <button
          onClick={() => {
            sounds.playPop(soundEnabled);
            onBack();
          }}
          className="px-2 sm:px-3 py-1 rounded-full bg-black/60 hover:bg-black/80 border border-white/30 text-yellow-300 flex items-center gap-1 text-[11px] sm:text-sm font-black active:scale-95 transition-all shadow-md cursor-pointer shrink-0"
          title="Back to English Menu"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">वापस (Back)</span>
        </button>

        {/* Scene Switcher Tabs: Capital (A-Z), Small (a-z), & Pictures (Apple-Zebra) */}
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
            Capital (A - Z)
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
            Small (a - z)
          </button>
          <button
            onClick={() => {
              sounds.playSnap(soundEnabled);
              setPageIndex(2);
            }}
            className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              pageIndex === 2
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-yellow-300 shadow-md ring-2 ring-yellow-400'
                : 'text-white/80 hover:text-white'
            }`}
          >
            चित्र (A - Z)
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

      {/* Sub-Header: Active Banner & Stats */}
      <div className="w-full max-w-6xl flex items-center justify-between px-2 py-0.5 z-10 shrink-0 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[11px] sm:text-xs font-bold text-yellow-200 truncate">
            {pageIndex === 0
              ? 'बड़े अक्षर (A से Z) दबाएं:'
              : pageIndex === 1
              ? 'छोटे अक्षर (a से z) दबाएं:'
              : 'Apple से Zebra तक किसी भी चित्र पर क्लिक करें:'}
          </span>
          <span className="text-[10px] sm:text-[11px] bg-blue-900/60 border border-blue-400/40 text-blue-200 px-2 py-0.5 rounded-full font-semibold shrink-0">
            {pageIndex === 2
              ? `खोजी गईं: ${clickedPictures.size} / 26 (${pictureProgressPercent}%)`
              : `खोजी गईं: ${clickedLetters.size} / 52 (${letterProgressPercent}%)`}
          </span>
        </div>

        {/* Active Letter Spoken Banner (only in Letter scenes) */}
        {pageIndex !== 2 && activeLetter && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-1.5 bg-yellow-400 text-blue-950 px-3 py-0.5 rounded-full font-black text-xs sm:text-sm shadow-lg border border-white shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 fill-blue-950" />
            <span>
              {activeLetter.letter} : {activeLetter.isCapital ? 'Capital' : 'Small'} {activeLetter.upper} ({activeLetter.hindi})
            </span>
          </motion.div>
        )}
      </div>

      {/* MAIN STAGE BODY */}
      {pageIndex === 2 ? (
        /* SCENE 3: ONLY IMAGES (A-Z: APPLE TO ZEBRA) */
        <div
          id="english-picture-words-grid"
          className="flex-1 w-full max-w-6xl flex items-center justify-center p-1 z-10 overflow-y-auto min-h-0"
        >
          <div className="grid grid-cols-6 sm:grid-cols-9 gap-1.5 [@media(min-height:580px)]:gap-2.5 w-full max-w-[660px] [@media(min-height:460px)]:max-w-[780px] [@media(min-height:580px)]:max-w-5xl my-auto">
            {PICTURE_WORDS.map((item) => {
              const isClicked = clickedPictures.has(item.letter);
              const isCurrent = pictureModal?.item.letter === item.letter;

              return (
                <motion.button
                  key={item.letter}
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => handlePictureClick(item)}
                  aria-label={`${item.letter} for ${item.word}`}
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
                      <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-yellow-300" />
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      ) : (
        /* SCENE 1 & 2: 26 LETTER TILES (CAPITAL OR SMALL) */
        <div
          id="english-letter-tiles-grid"
          className="flex-1 w-full max-w-5xl flex items-center justify-center p-1 z-10 overflow-y-auto min-h-0"
        >
          <div className="grid grid-cols-6 sm:grid-cols-7 gap-1.5 sm:gap-2.5 w-full max-w-4xl h-full max-h-[70vh] my-auto">
            {displayedLetters.map((item) => {
              const isClicked = clickedLetters.has(item.letter);
              const isSelected = activeLetter?.letter === item.letter;

              return (
                <motion.button
                  key={item.letter}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => handleTileClick(item)}
                  className={`group relative rounded-xl sm:rounded-2xl border-2 sm:border-3 transition-all flex flex-col items-center justify-center cursor-pointer shadow-md select-none touch-manipulation min-h-[44px] sm:min-h-[56px] ${
                    item.color
                  } bg-gradient-to-br ${
                    isSelected
                      ? 'ring-4 ring-yellow-300 scale-105 shadow-yellow-400/50 shadow-lg'
                      : isClicked
                      ? 'ring-2 ring-emerald-300/80 shadow-sm'
                      : 'hover:brightness-110'
                  }`}
                >
                  {/* Letter Character */}
                  <span className="text-xl sm:text-2xl md:text-3xl font-black text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] leading-none">
                    {item.letter}
                  </span>

                  {/* Subtitle: Hindi & Case Label */}
                  <div className="flex items-center gap-1 text-[9px] sm:text-[11px] font-extrabold text-yellow-200 mt-0.5 leading-tight px-1 text-center truncate max-w-full">
                    <span>{item.hindi}</span>
                    <span className="opacity-75 hidden sm:inline">
                      ({item.isCapital ? 'Cap' : 'Small'})
                    </span>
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

      {/* BIG IMAGE & CONGRATS FEEDBACK POPUP MODAL (for Picture Word clicks) */}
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

                {/* Big Letter & Meaning Feedback */}
                <div className="flex flex-col items-start text-left min-w-0">
                  <div className="inline-flex items-center gap-2 bg-[#ff0000] border-2 border-yellow-300 rounded-xl sm:rounded-2xl px-3 sm:px-4 py-1 sm:py-1.5 shadow-lg mb-1.5">
                    <span className="font-black text-xl [@media(min-height:580px)]:text-3xl text-[#ffff00] leading-none">
                      {pictureModal.item.letter} for {pictureModal.item.word}
                    </span>
                  </div>

                  <p className="text-base [@media(min-height:580px)]:text-2xl font-black text-yellow-300 drop-shadow">
                    {pictureModal.item.hindiPron}
                  </p>
                  <p className="text-lg [@media(min-height:580px)]:text-3xl font-black text-white mt-0.5 drop-shadow">
                    माने <span className="text-yellow-300 underline decoration-wavy decoration-amber-300">{pictureModal.item.hindiMeaning}</span>!
                  </p>

                  <button
                    type="button"
                    onClick={() => sounds.speakAlphabetWordPicture(pictureModal.item.letter, soundEnabled)}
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

      {/* Bottom Bar: Scene Navigation Controls & Reset */}
      <div
        id="english-bottom-nav"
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
              <span>{pageIndex === 1 ? 'पिछला: Capital (A - Z)' : 'पिछला: Small (a - z)'}</span>
            </button>
          )}

          {pageIndex < 2 && (
            <button
              onClick={() => {
                sounds.playSnap(soundEnabled);
                setPageIndex((p) => Math.min(2, p + 1));
              }}
              className={`px-3 sm:px-4 py-1 rounded-full border border-white text-yellow-300 font-black text-[11px] sm:text-sm flex items-center gap-1 shadow-lg active:scale-95 transition-all cursor-pointer ${
                pageIndex === 0
                  ? 'bg-gradient-to-r from-purple-600 to-pink-700 hover:from-purple-500 hover:to-pink-600'
                  : 'bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600'
              }`}
            >
              <span>{pageIndex === 0 ? 'अगला: Small (a - z)' : 'अगला: चित्र (A - Z)'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
