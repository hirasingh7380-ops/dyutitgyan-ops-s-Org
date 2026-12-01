export interface HindiMatchItem {
  id: string;
  letter: string;
  wordName: string;
  englishName: string;
  svgType: string;
}

export interface HindiMatchLevel {
  id: string;
  title: string;
  subtitle: string;
  items: HindiMatchItem[];
  defaultBottomOrder: string[];
}

export const HINDI_SWAR = [
  'अ', 'आ', 'इ', 'ई', 'उ', 'ऊ', 'ऋ', 'ए', 'ऐ', 'ओ', 'औ', 'अं', 'अः'
];

export const HINDI_VYANJAN = [
  'क', 'ख', 'ग', 'घ', 'ङ',
  'च', 'छ', 'ज', 'झ', 'ञ',
  'ट', 'ठ', 'ड', 'ढ', 'ण',
  'त', 'थ', 'द', 'ध', 'न',
  'प', 'फ', 'ब', 'भ', 'म',
  'य', 'र', 'ल', 'व',
  'श', 'ष', 'स', 'ह',
  'क्ष', 'त्र', 'ज्ञ'
];

export const HINDI_ALL_LETTERS = [...HINDI_SWAR, ...HINDI_VYANJAN];

// 9 progressive 5-5 levels covering अ to त्र (45 letters, every letter paired with a real object image)
export const HINDI_MATCH_LEVELS: HindiMatchLevel[] = [
  {
    id: 'LEVEL_1',
    title: 'लेवल 1: अ - उ',
    subtitle: 'अ से उ तक 5 अक्षर मिलाओ',
    items: [
      { id: 'अ', letter: 'अ', wordName: 'अनार', englishName: 'Pomegranate', svgType: 'anar' },
      { id: 'आ', letter: 'आ', wordName: 'आम', englishName: 'Mango', svgType: 'aam' },
      { id: 'इ', letter: 'इ', wordName: 'इमली', englishName: 'Tamarind', svgType: 'imli' },
      { id: 'ई', letter: 'ई', wordName: 'ईख', englishName: 'Sugarcane', svgType: 'eekh' },
      { id: 'उ', letter: 'उ', wordName: 'उल्लू', englishName: 'Owl', svgType: 'ullu' },
    ],
    defaultBottomOrder: ['इ', 'उ', 'अ', 'ई', 'आ'],
  },
  {
    id: 'LEVEL_2',
    title: 'लेवल 2: ऊ - ओ',
    subtitle: 'ऊ से ओ तक 5 अक्षर मिलाओ',
    items: [
      { id: 'ऊ', letter: 'ऊ', wordName: 'ऊन', englishName: 'Wool', svgType: 'oon' },
      { id: 'ऋ', letter: 'ऋ', wordName: 'ऋषि', englishName: 'Sage', svgType: 'rishi' },
      { id: 'ए', letter: 'ए', wordName: 'एड़ी', englishName: 'Heel', svgType: 'edi' },
      { id: 'ऐ', letter: 'ऐ', wordName: 'ऐनक', englishName: 'Spectacles', svgType: 'ainak' },
      { id: 'ओ', letter: 'ओ', wordName: 'ओखली', englishName: 'Mortar', svgType: 'okhli' },
    ],
    defaultBottomOrder: ['ए', 'ऊ', 'ओ', 'ऋ', 'ऐ'],
  },
  {
    id: 'LEVEL_3',
    title: 'लेवल 3: औ - ख',
    subtitle: 'औ से ख तक 5 अक्षर मिलाओ',
    items: [
      { id: 'औ', letter: 'औ', wordName: 'औरत', englishName: 'Mother', svgType: 'aurat' },
      { id: 'अं', letter: 'अं', wordName: 'अंगूर', englishName: 'Grapes', svgType: 'angoor' },
      { id: 'अः', letter: 'अः', wordName: 'प्रातः', englishName: 'Morning Sunrise', svgType: 'pratah' },
      { id: 'क', letter: 'क', wordName: 'कबूतर', englishName: 'Pigeon', svgType: 'kabootar' },
      { id: 'ख', letter: 'ख', wordName: 'खरगोश', englishName: 'Rabbit', svgType: 'khargosh' },
    ],
    defaultBottomOrder: ['अः', 'औ', 'ख', 'अं', 'क'],
  },
  {
    id: 'LEVEL_4',
    title: 'लेवल 4: ग - ज',
    subtitle: 'ग से ज तक 5 अक्षर मिलाओ',
    items: [
      { id: 'ग', letter: 'ग', wordName: 'गमला', englishName: 'Flowerpot', svgType: 'gamla' },
      { id: 'घ', letter: 'घ', wordName: 'घड़ी', englishName: 'Watch', svgType: 'ghadi' },
      { id: 'च', letter: 'च', wordName: 'चम्मच', englishName: 'Spoon', svgType: 'chammach' },
      { id: 'छ', letter: 'छ', wordName: 'छतरी', englishName: 'Umbrella', svgType: 'chhatri' },
      { id: 'ज', letter: 'ज', wordName: 'जहाज', englishName: 'Ship', svgType: 'jahaz' },
    ],
    defaultBottomOrder: ['च', 'ग', 'ज', 'घ', 'छ'],
  },
  {
    id: 'LEVEL_5',
    title: 'लेवल 5: झ - ढ',
    subtitle: 'झ से ढ तक 5 अक्षर मिलाओ',
    items: [
      { id: 'झ', letter: 'झ', wordName: 'झंडा', englishName: 'Flag', svgType: 'jhanda' },
      { id: 'ट', letter: 'ट', wordName: 'टमाटर', englishName: 'Tomato', svgType: 'tamatar' },
      { id: 'ठ', letter: 'ठ', wordName: 'ठठेरा', englishName: 'Coppersmith', svgType: 'thatthera' },
      { id: 'ड', letter: 'ड', wordName: 'डमरू', englishName: 'Damru Drum', svgType: 'damru' },
      { id: 'ढ', letter: 'ढ', wordName: 'ढक्कन', englishName: 'Lid', svgType: 'dhakkan' },
    ],
    defaultBottomOrder: ['ठ', 'झ', 'ढ', 'ट', 'ड'],
  },
  {
    id: 'LEVEL_6',
    title: 'लेवल 6: त - न',
    subtitle: 'त से न तक 5 अक्षर मिलाओ',
    items: [
      { id: 'त', letter: 'त', wordName: 'तरबूज', englishName: 'Watermelon', svgType: 'tarbooj' },
      { id: 'थ', letter: 'थ', wordName: 'थर्मस', englishName: 'Thermos', svgType: 'thermas' },
      { id: 'द', letter: 'द', wordName: 'दवात', englishName: 'Inkpot', svgType: 'dawat' },
      { id: 'ध', letter: 'ध', wordName: 'धनुष', englishName: 'Bow', svgType: 'dhanush' },
      { id: 'न', letter: 'न', wordName: 'नल', englishName: 'Water Tap', svgType: 'nal' },
    ],
    defaultBottomOrder: ['द', 'त', 'न', 'थ', 'ध'],
  },
  {
    id: 'LEVEL_7',
    title: 'लेवल 7: प - म',
    subtitle: 'प से म तक 5 अक्षर मिलाओ',
    items: [
      { id: 'प', letter: 'प', wordName: 'पतंग', englishName: 'Kite', svgType: 'patang' },
      { id: 'फ', letter: 'फ', wordName: 'फल', englishName: 'Fruits', svgType: 'phal' },
      { id: 'ब', letter: 'ब', wordName: 'बत्तख', englishName: 'Duck', svgType: 'battakh' },
      { id: 'भ', letter: 'भ', wordName: 'भालू', englishName: 'Bear', svgType: 'bhalu' },
      { id: 'म', letter: 'म', wordName: 'मछली', englishName: 'Fish', svgType: 'machhli' },
    ],
    defaultBottomOrder: ['ब', 'प', 'म', 'फ', 'भ'],
  },
  {
    id: 'LEVEL_8',
    title: 'लेवल 8: य - श',
    subtitle: 'य से श तक 5 अक्षर मिलाओ',
    items: [
      { id: 'य', letter: 'य', wordName: 'यज्ञ', englishName: 'Sacred Fire', svgType: 'yagya' },
      { id: 'र', letter: 'र', wordName: 'रथ', englishName: 'Chariot', svgType: 'rath' },
      { id: 'ल', letter: 'ल', wordName: 'लट्टू', englishName: 'Spinning Top', svgType: 'lattoo' },
      { id: 'व', letter: 'व', wordName: 'वक', englishName: 'Crane', svgType: 'vak' },
      { id: 'श', letter: 'श', wordName: 'शलजम', englishName: 'Turnip', svgType: 'shaljam' },
    ],
    defaultBottomOrder: ['ल', 'य', 'श', 'र', 'व'],
  },
  {
    id: 'LEVEL_9',
    title: 'लेवल 9: ष - त्र',
    subtitle: 'ष से त्र तक 5 अक्षर मिलाओ',
    items: [
      { id: 'ष', letter: 'ष', wordName: 'षट्कोण', englishName: 'Hexagon', svgType: 'shatkon' },
      { id: 'स', letter: 'स', wordName: 'सेब', englishName: 'Apple', svgType: 'seb' },
      { id: 'ह', letter: 'ह', wordName: 'हाथी', englishName: 'Elephant', svgType: 'haathi' },
      { id: 'क्ष', letter: 'क्ष', wordName: 'क्षत्रिय', englishName: 'Warrior', svgType: 'kshatriya' },
      { id: 'त्र', letter: 'त्र', wordName: 'त्रिशूल', englishName: 'Trident', svgType: 'trishul' },
    ],
    defaultBottomOrder: ['ह', 'ष', 'त्र', 'स', 'क्ष'],
  },
];

