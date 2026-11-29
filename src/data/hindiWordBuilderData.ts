import { SuffixGroup, LetterTile } from '../types';

export interface HindiWordInfo {
  word: string;
  parts: [string, string];
  meaning: string;
  audioKey: string;
  speech: string;
}

export interface HindiWordBuilderLevel {
  level: number;
  title: string;
  subtitle: string;
  isPrefixOnRight?: boolean;
  suffixGroups: SuffixGroup[];
  gridTiles: { letter: string; groupId: string }[][];
}

// Level 1: 2-letter Hindi words (नल, हल, कल, चल | ठग, जग, खग, पग | धन, मन, जन, तन | नट, खट, तट, वट)
export const HINDI_SUFFIX_GROUPS: SuffixGroup[] = [
  {
    id: 'ल',
    text: 'ल',
    prefixes: ['न', 'ह', 'क', 'च'],
    validWords: ['नल', 'हल', 'कल', 'चल'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ग',
    text: 'ग',
    prefixes: ['ठ', 'ज', 'ख', 'प'],
    validWords: ['ठग', 'जग', 'खग', 'पग'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'न',
    text: 'न',
    prefixes: ['ध', 'म', 'ज', 'त'],
    validWords: ['धन', 'मन', 'जन', 'तन'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ट',
    text: 'ट',
    prefixes: ['न', 'ख', 'त', 'व'],
    validWords: ['नट', 'खट', 'तट', 'वट'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
];

export const HINDI_GRID_TILES: { letter: string; groupId: string }[][] = [
  [
    { letter: 'न', groupId: 'ल' },
    { letter: 'ठ', groupId: 'ग' },
    { letter: 'ध', groupId: 'न' },
    { letter: 'न', groupId: 'ट' },
  ],
  [
    { letter: 'ह', groupId: 'ल' },
    { letter: 'ज', groupId: 'ग' },
    { letter: 'म', groupId: 'न' },
    { letter: 'ख', groupId: 'ट' },
  ],
  [
    { letter: 'क', groupId: 'ल' },
    { letter: 'ख', groupId: 'ग' },
    { letter: 'ज', groupId: 'न' },
    { letter: 'त', groupId: 'ट' },
  ],
  [
    { letter: 'च', groupId: 'ल' },
    { letter: 'प', groupId: 'ग' },
    { letter: 'त', groupId: 'न' },
    { letter: 'व', groupId: 'ट' },
  ],
];

// Level 2: 3-letter Hindi words
// Left 4x4 grid:
// Row 1: शह, भज, पह, मद
// Row 2: नह, वज, टह, बद
// Row 3: लह, सज, मह, सद
// Row 4: पह, गज, दह, दद
// Right 1x4 column: र, न, ल, न
export const HINDI_LEVEL2_SUFFIX_GROUPS: SuffixGroup[] = [
  {
    id: 'ल2-र',
    text: 'र',
    prefixes: ['शह', 'नह', 'लह', 'पह'],
    validWords: ['शहर', 'नहर', 'लहर', 'पहर'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल2-न-1',
    text: 'न',
    prefixes: ['भज', 'वज', 'सज', 'गज'],
    validWords: ['भजन', 'वजन', 'सजन', 'गजन'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल2-ल',
    text: 'ल',
    prefixes: ['पह', 'टह', 'मह', 'दह'],
    validWords: ['पहल', 'टहल', 'महल', 'दहल'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल2-न-2',
    text: 'न',
    prefixes: ['मद', 'बद', 'सद', 'दद'],
    validWords: ['मदन', 'बदन', 'सदन', 'ददन'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
];

export const HINDI_LEVEL2_GRID_TILES: { letter: string; groupId: string }[][] = [
  [
    { letter: 'शह', groupId: 'ल2-र' },
    { letter: 'भज', groupId: 'ल2-न-1' },
    { letter: 'पह', groupId: 'ल2-ल' },
    { letter: 'मद', groupId: 'ल2-न-2' },
  ],
  [
    { letter: 'नह', groupId: 'ल2-र' },
    { letter: 'वज', groupId: 'ल2-न-1' },
    { letter: 'टह', groupId: 'ल2-ल' },
    { letter: 'बद', groupId: 'ल2-न-2' },
  ],
  [
    { letter: 'लह', groupId: 'ल2-र' },
    { letter: 'सज', groupId: 'ल2-न-1' },
    { letter: 'मह', groupId: 'ल2-ल' },
    { letter: 'सद', groupId: 'ल2-न-2' },
  ],
  [
    { letter: 'पह', groupId: 'ल2-र' },
    { letter: 'गज', groupId: 'ल2-न-1' },
    { letter: 'दह', groupId: 'ल2-ल' },
    { letter: 'दद', groupId: 'ल2-न-2' },
  ],
];

// Level 3: आ की मात्रा वाले शब्द
// Left 4x4 grid:
// Row 1: शा, जा, रा, जा
// Row 2: दा, दा, बा, मा
// Row 3: बा, पा, ता, दा
// Row 4: जा, बा, मा, ला
// Right 1x4 column: म, न, जा, ना
export const HINDI_LEVEL3_SUFFIX_GROUPS: SuffixGroup[] = [
  {
    id: 'ल3-म',
    text: 'म',
    prefixes: ['शा', 'दा', 'बा', 'जा'],
    validWords: ['शाम', 'दाम', 'बाम', 'जाम'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल3-न',
    text: 'न',
    prefixes: ['जा', 'दा', 'पा', 'बा'],
    validWords: ['जान', 'दान', 'पान', 'बान'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल3-जा',
    text: 'जा',
    prefixes: ['रा', 'बा', 'ता', 'मा'],
    validWords: ['राजा', 'बाजा', 'ताजा', 'माजा'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल3-ना',
    text: 'ना',
    prefixes: ['जा', 'मा', 'दा', 'ला'],
    validWords: ['जाना', 'माना', 'दाना', 'लाना'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
];

export const HINDI_LEVEL3_GRID_TILES: { letter: string; groupId: string }[][] = [
  [
    { letter: 'शा', groupId: 'ल3-म' },
    { letter: 'जा', groupId: 'ल3-न' },
    { letter: 'रा', groupId: 'ल3-जा' },
    { letter: 'जा', groupId: 'ल3-ना' },
  ],
  [
    { letter: 'दा', groupId: 'ल3-म' },
    { letter: 'दा', groupId: 'ल3-न' },
    { letter: 'बा', groupId: 'ल3-जा' },
    { letter: 'मा', groupId: 'ल3-ना' },
  ],
  [
    { letter: 'बा', groupId: 'ल3-म' },
    { letter: 'पा', groupId: 'ल3-न' },
    { letter: 'ता', groupId: 'ल3-जा' },
    { letter: 'दा', groupId: 'ल3-ना' },
  ],
  [
    { letter: 'जा', groupId: 'ल3-म' },
    { letter: 'बा', groupId: 'ल3-न' },
    { letter: 'मा', groupId: 'ल3-जा' },
    { letter: 'ला', groupId: 'ल3-ना' },
  ],
];

// Level 4: इ की मात्रा वाले शब्द
// Left 4x4 grid:
// Row 1: सि, पि, गि, धनी
// Row 2: नि, जि, सि, बनी
// Row 3: कि, कि, घि, तकि
// Row 4: बि, मि, फ़ि, टिकी
// Right 1x4 column: ल, ला, रा, या
export const HINDI_LEVEL4_SUFFIX_GROUPS: SuffixGroup[] = [
  {
    id: 'ल4-ल',
    text: 'ल',
    prefixes: ['सि', 'नि', 'कि', 'बि'],
    validWords: ['सिल', 'निल', 'किल', 'बिल'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल4-ला',
    text: 'ला',
    prefixes: ['पि', 'जि', 'कि', 'मि'],
    validWords: ['पिला', 'जिला', 'किला', 'मिला'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल4-रा',
    text: 'रा',
    prefixes: ['गि', 'सि', 'घि', 'फ़ि'],
    validWords: ['गिरा', 'सिरा', 'घिरा', 'फ़िरा'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल4-या',
    text: 'या',
    prefixes: ['धनी', 'बनी', 'तकि', 'टिकी'],
    validWords: ['धनीया', 'बनीया', 'तकिया', 'टिकीया'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
];

export const HINDI_LEVEL4_GRID_TILES: { letter: string; groupId: string }[][] = [
  [
    { letter: 'सि', groupId: 'ल4-ल' },
    { letter: 'पि', groupId: 'ल4-ला' },
    { letter: 'गि', groupId: 'ल4-रा' },
    { letter: 'धनी', groupId: 'ल4-या' },
  ],
  [
    { letter: 'नि', groupId: 'ल4-ल' },
    { letter: 'जि', groupId: 'ल4-ला' },
    { letter: 'सि', groupId: 'ल4-रा' },
    { letter: 'बनी', groupId: 'ल4-या' },
  ],
  [
    { letter: 'कि', groupId: 'ल4-ल' },
    { letter: 'कि', groupId: 'ल4-ला' },
    { letter: 'घि', groupId: 'ल4-रा' },
    { letter: 'तकि', groupId: 'ल4-या' },
  ],
  [
    { letter: 'बि', groupId: 'ल4-ल' },
    { letter: 'मि', groupId: 'ल4-ला' },
    { letter: 'फ़ि', groupId: 'ल4-रा' },
    { letter: 'टिकी', groupId: 'ल4-या' },
  ],
];

// Level 5: ई की मात्रा वाले शब्द
// Left 4x4 grid:
// Row 1: सी, मी, डा, शी
// Row 2: री, खी, गा, टी
// Row 3: गी, जी, ना, गी
// Row 4: नी, बी, ता, नी
// Right 1x4 column: ता, रा, ली, ला
export const HINDI_LEVEL5_SUFFIX_GROUPS: SuffixGroup[] = [
  {
    id: 'ल5-ता',
    text: 'ता',
    prefixes: ['सी', 'री', 'गी', 'नी'],
    validWords: ['सीता', 'रीता', 'गीता', 'नीता'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल5-रा',
    text: 'रा',
    prefixes: ['मी', 'खी', 'जी', 'बी'],
    validWords: ['मीरा', 'खीरा', 'जीरा', 'बीरा'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल5-ली',
    text: 'ली',
    prefixes: ['डा', 'गा', 'ना', 'ता'],
    validWords: ['डाली', 'गाली', 'नाली', 'ताली'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल5-ला',
    text: 'ला',
    prefixes: ['शी', 'टी', 'गी', 'नी'],
    validWords: ['शीला', 'टीला', 'गीला', 'नीला'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
];

export const HINDI_LEVEL5_GRID_TILES: { letter: string; groupId: string }[][] = [
  [
    { letter: 'सी', groupId: 'ल5-ता' },
    { letter: 'मी', groupId: 'ल5-रा' },
    { letter: 'डा', groupId: 'ल5-ली' },
    { letter: 'शी', groupId: 'ल5-ला' },
  ],
  [
    { letter: 'री', groupId: 'ल5-ता' },
    { letter: 'खी', groupId: 'ल5-रा' },
    { letter: 'गा', groupId: 'ल5-ली' },
    { letter: 'टी', groupId: 'ल5-ला' },
  ],
  [
    { letter: 'गी', groupId: 'ल5-ता' },
    { letter: 'जी', groupId: 'ल5-रा' },
    { letter: 'ना', groupId: 'ल5-ली' },
    { letter: 'गी', groupId: 'ल5-ला' },
  ],
  [
    { letter: 'नी', groupId: 'ल5-ता' },
    { letter: 'बी', groupId: 'ल5-रा' },
    { letter: 'ता', groupId: 'ल5-ली' },
    { letter: 'नी', groupId: 'ल5-ला' },
  ],
];

// Level 6: उ की मात्रा वाले शब्द (Right-side box first -> Left-side column unlocks!)
// Left 4x4 grid (exact screenshot zaq7_73d58845.PNG):
// Row 1: ल, बला, लाब, रूप
// Row 2: कार, कान, डिया, चाल
// Row 3: रुष, धारू, जारा, पुत्र
// Row 4: नीत, बारा, मान, टील
// Right 1x4 column: पु, दु, गु, कु
export const HINDI_LEVEL6_SUFFIX_GROUPS: SuffixGroup[] = [
  {
    id: 'ल6-पु',
    text: 'पु',
    prefixes: ['ल', 'कार', 'रुष', 'नीत'],
    validWords: ['पुल', 'पुकार', 'पुरुष', 'पुनीत'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल6-दु',
    text: 'दु',
    prefixes: ['बला', 'कान', 'धारू', 'बारा'],
    validWords: ['दुबला', 'दुकान', 'दुधारू', 'दुबारा'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल6-गु',
    text: 'गु',
    prefixes: ['लाब', 'डिया', 'जारा', 'मान'],
    validWords: ['गुलाब', 'गुडिया', 'गुजारा', 'गुमान'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल6-कु',
    text: 'कु',
    prefixes: ['रूप', 'चाल', 'पुत्र', 'टील'],
    validWords: ['कुरूप', 'कुचाल', 'कुपुत्र', 'कुटील'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
];

export const HINDI_LEVEL6_GRID_TILES: { letter: string; groupId: string }[][] = [
  [
    { letter: 'ल', groupId: 'ल6-पु' },
    { letter: 'बला', groupId: 'ल6-दु' },
    { letter: 'लाब', groupId: 'ल6-गु' },
    { letter: 'रूप', groupId: 'ल6-कु' },
  ],
  [
    { letter: 'कार', groupId: 'ल6-पु' },
    { letter: 'कान', groupId: 'ल6-दु' },
    { letter: 'डिया', groupId: 'ल6-गु' },
    { letter: 'चाल', groupId: 'ल6-कु' },
  ],
  [
    { letter: 'रुष', groupId: 'ल6-पु' },
    { letter: 'धारू', groupId: 'ल6-दु' },
    { letter: 'जारा', groupId: 'ल6-गु' },
    { letter: 'पुत्र', groupId: 'ल6-कु' },
  ],
  [
    { letter: 'नीत', groupId: 'ल6-पु' },
    { letter: 'बारा', groupId: 'ल6-दु' },
    { letter: 'मान', groupId: 'ल6-गु' },
    { letter: 'टील', groupId: 'ल6-कु' },
  ],
];

// Level 7: ऊ की मात्रा वाले शब्द (Right-side box first -> Left-side column unlocks!)
// Left 4x4 grid:
// Row 1: रा, जा, खा, रत
// Row 2: झाना, ना, लना, रज
// Row 3: ढ़ापा, रब, तिया, जन
// Row 4: टी, नम, टा, राही
// Right 1x4 column: बू, पू, भू, सू
export const HINDI_LEVEL7_SUFFIX_GROUPS: SuffixGroup[] = [
  {
    id: 'ल7-बू',
    text: 'बू',
    prefixes: ['रा', 'झाना', 'ढ़ापा', 'टी'],
    validWords: ['बूरा', 'बूझाना', 'बूढ़ापा', 'बूटी'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल7-पू',
    text: 'पू',
    prefixes: ['जा', 'ना', 'रब', 'नम'],
    validWords: ['पूजा', 'पूना', 'पूरब', 'पूनम'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल7-भू',
    text: 'भू',
    prefixes: ['खा', 'लना', 'तिया', 'टा'],
    validWords: ['भूखा', 'भूलना', 'भूतिया', 'भूटा'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल7-सू',
    text: 'सू',
    prefixes: ['रत', 'रज', 'जन', 'राही'],
    validWords: ['सूरत', 'सूरज', 'सूजन', 'सूराही'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
];

export const HINDI_LEVEL7_GRID_TILES: { letter: string; groupId: string }[][] = [
  [
    { letter: 'रा', groupId: 'ल7-बू' },
    { letter: 'जा', groupId: 'ल7-पू' },
    { letter: 'खा', groupId: 'ल7-भू' },
    { letter: 'रत', groupId: 'ल7-सू' },
  ],
  [
    { letter: 'झाना', groupId: 'ल7-बू' },
    { letter: 'ना', groupId: 'ल7-पू' },
    { letter: 'लना', groupId: 'ल7-भू' },
    { letter: 'रज', groupId: 'ल7-सू' },
  ],
  [
    { letter: 'ढ़ापा', groupId: 'ल7-बू' },
    { letter: 'रब', groupId: 'ल7-पू' },
    { letter: 'तिया', groupId: 'ल7-भू' },
    { letter: 'जन', groupId: 'ल7-सू' },
  ],
  [
    { letter: 'टी', groupId: 'ल7-बू' },
    { letter: 'नम', groupId: 'ल7-पू' },
    { letter: 'टा', groupId: 'ल7-भू' },
    { letter: 'राही', groupId: 'ल7-सू' },
  ],
];

// Level 8: ए की मात्रा वाले शब्द (Right-side box first -> Left-side column unlocks!)
// Left 4x4 grid:
// Row 1: ब, ला, ब, ला
// Row 2: ल, सर, वा, नका
// Row 3: वर, वट, मी, मना
// Row 4: ठानी, तलि, हत, घ
// Right 1x4 column: जे, के, से, मे
export const HINDI_LEVEL8_SUFFIX_GROUPS: SuffixGroup[] = [
  {
    id: 'ल8-जे',
    text: 'जे',
    prefixes: ['ब', 'ल', 'वर', 'ठानी'],
    validWords: ['जेब', 'जेल', 'जेवर', 'जेठानी'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल8-के',
    text: 'के',
    prefixes: ['ला', 'सर', 'वट', 'तलि'],
    validWords: ['केला', 'केसर', 'केवट', 'केतलि'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल8-से',
    text: 'से',
    prefixes: ['ब', 'वा', 'मी', 'हत'],
    validWords: ['सेब', 'सेवा', 'सेमी', 'सेहत'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल8-मे',
    text: 'मे',
    prefixes: ['ला', 'नका', 'मना', 'घ'],
    validWords: ['मेला', 'मेनका', 'मेमना', 'मेघ'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
];

export const HINDI_LEVEL8_GRID_TILES: { letter: string; groupId: string }[][] = [
  [
    { letter: 'ब', groupId: 'ल8-जे' },
    { letter: 'ला', groupId: 'ल8-के' },
    { letter: 'ब', groupId: 'ल8-से' },
    { letter: 'ला', groupId: 'ल8-मे' },
  ],
  [
    { letter: 'ल', groupId: 'ल8-जे' },
    { letter: 'सर', groupId: 'ल8-के' },
    { letter: 'वा', groupId: 'ल8-से' },
    { letter: 'नका', groupId: 'ल8-मे' },
  ],
  [
    { letter: 'वर', groupId: 'ल8-जे' },
    { letter: 'वट', groupId: 'ल8-के' },
    { letter: 'मी', groupId: 'ल8-से' },
    { letter: 'मना', groupId: 'ल8-मे' },
  ],
  [
    { letter: 'ठानी', groupId: 'ल8-जे' },
    { letter: 'तलि', groupId: 'ल8-के' },
    { letter: 'हत', groupId: 'ल8-से' },
    { letter: 'घ', groupId: 'ल8-मे' },
  ],
];

// Level 9: ऐ की मात्रा वाले शब्द (Right-side box first -> Left-side column unlocks!)
// Left 4x4 grid:
// Row 1: प, ल, र, ना
// Row 2: च, ठक, सा, तुन
// Row 3: ना, टरी, गाम, केट
// Row 4: दा, साखी, तरा, बुन
// Right 1x4 column: मै, बै, पै, जै
export const HINDI_LEVEL9_SUFFIX_GROUPS: SuffixGroup[] = [
  {
    id: 'ल9-मै',
    text: 'मै',
    prefixes: ['प', 'च', 'ना', 'दा'],
    validWords: ['मैप', 'मैच', 'मैना', 'मैदा'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल9-बै',
    text: 'बै',
    prefixes: ['ल', 'ठक', 'टरी', 'साखी'],
    validWords: ['बैल', 'बैठक', 'बैटरी', 'बैसाखी'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल9-पै',
    text: 'पै',
    prefixes: ['र', 'सा', 'गाम', 'तरा'],
    validWords: ['पैर', 'पैसा', 'पैगाम', 'पैतरा'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल9-जै',
    text: 'जै',
    prefixes: ['ना', 'तुन', 'केट', 'बुन'],
    validWords: ['जैना', 'जैतुन', 'जैकेट', 'जैबुन'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
];

export const HINDI_LEVEL9_GRID_TILES: { letter: string; groupId: string }[][] = [
  [
    { letter: 'प', groupId: 'ल9-मै' },
    { letter: 'ल', groupId: 'ल9-बै' },
    { letter: 'र', groupId: 'ल9-पै' },
    { letter: 'ना', groupId: 'ल9-जै' },
  ],
  [
    { letter: 'च', groupId: 'ल9-मै' },
    { letter: 'ठक', groupId: 'ल9-बै' },
    { letter: 'सा', groupId: 'ल9-पै' },
    { letter: 'तुन', groupId: 'ल9-जै' },
  ],
  [
    { letter: 'ना', groupId: 'ल9-मै' },
    { letter: 'टरी', groupId: 'ल9-बै' },
    { letter: 'गाम', groupId: 'ल9-पै' },
    { letter: 'केट', groupId: 'ल9-जै' },
  ],
  [
    { letter: 'दा', groupId: 'ल9-मै' },
    { letter: 'साखी', groupId: 'ल9-बै' },
    { letter: 'तरा', groupId: 'ल9-पै' },
    { letter: 'बुन', groupId: 'ल9-जै' },
  ],
];

// Level 10: ओ की मात्रा वाले शब्द (Right-side box first -> Left-side column unlocks!)
// Left 4x4 grid:
// Row 1: स, ती, डा, खर
// Row 2: ला, नु, कर, षण
// Row 3: ढनि, हन, तना, शाक
// Row 4: खली, दक, खिम, टली
// Right 1x4 column: ओ, मो, जो, पो
export const HINDI_LEVEL10_SUFFIX_GROUPS: SuffixGroup[] = [
  {
    id: 'ल10-ओ',
    text: 'ओ',
    prefixes: ['स', 'ला', 'ढनि', 'खली'],
    validWords: ['ओस', 'ओला', 'ओढनि', 'ओखली'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल10-मो',
    text: 'मो',
    prefixes: ['ती', 'नु', 'हन', 'दक'],
    validWords: ['मोती', 'मोनु', 'मोहन', 'मोदक'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल10-जो',
    text: 'जो',
    prefixes: ['डा', 'कर', 'तना', 'खिम'],
    validWords: ['जोडा', 'जोकर', 'जोतना', 'जोखिम'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल10-पो',
    text: 'पो',
    prefixes: ['खर', 'षण', 'शाक', 'टली'],
    validWords: ['पोखर', 'पोषण', 'पोशाक', 'पोटली'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
];

export const HINDI_LEVEL10_GRID_TILES: { letter: string; groupId: string }[][] = [
  [
    { letter: 'स', groupId: 'ल10-ओ' },
    { letter: 'ती', groupId: 'ल10-मो' },
    { letter: 'डा', groupId: 'ल10-जो' },
    { letter: 'खर', groupId: 'ल10-पो' },
  ],
  [
    { letter: 'ला', groupId: 'ल10-ओ' },
    { letter: 'नु', groupId: 'ल10-मो' },
    { letter: 'कर', groupId: 'ल10-जो' },
    { letter: 'षण', groupId: 'ल10-पो' },
  ],
  [
    { letter: 'ढनि', groupId: 'ल10-ओ' },
    { letter: 'हन', groupId: 'ल10-मो' },
    { letter: 'तना', groupId: 'ल10-जो' },
    { letter: 'शाक', groupId: 'ल10-पो' },
  ],
  [
    { letter: 'खली', groupId: 'ल10-ओ' },
    { letter: 'दक', groupId: 'ल10-मो' },
    { letter: 'खिम', groupId: 'ल10-जो' },
    { letter: 'टली', groupId: 'ल10-पो' },
  ],
];

// Level 11: औ की मात्रा वाले शब्द (Right-side box first -> Left-side column unlocks!)
// Left 4x4 grid:
// Row 1: आ, ना, गात, का
// Row 2: तुक, राहा, पना, लाना
// Row 3: शल, छार, तेला, जूद
// Row 4: मुदी, ध, दा, खिक
// Right 1x4 column: कौ, बौ, सौ, मौ
export const HINDI_LEVEL11_SUFFIX_GROUPS: SuffixGroup[] = [
  {
    id: 'ल11-कौ',
    text: 'कौ',
    prefixes: ['आ', 'तुक', 'शल', 'मुदी'],
    validWords: ['कौआ', 'कौतुक', 'कौशल', 'कौमुदी'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल11-बौ',
    text: 'बौ',
    prefixes: ['ना', 'राहा', 'छार', 'ध'],
    validWords: ['बौना', 'बौराहा', 'बौछार', 'बौध'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल11-सौ',
    text: 'सौ',
    prefixes: ['गात', 'पना', 'तेला', 'दा'],
    validWords: ['सौगात', 'सौपना', 'सौतेला', 'सौदा'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल11-मौ',
    text: 'मौ',
    prefixes: ['का', 'लाना', 'जूद', 'खिक'],
    validWords: ['मौका', 'मौलाना', 'मौजूद', 'मौखिक'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
];

export const HINDI_LEVEL11_GRID_TILES: { letter: string; groupId: string }[][] = [
  [
    { letter: 'आ', groupId: 'ल11-कौ' },
    { letter: 'ना', groupId: 'ल11-बौ' },
    { letter: 'गात', groupId: 'ल11-सौ' },
    { letter: 'का', groupId: 'ल11-मौ' },
  ],
  [
    { letter: 'तुक', groupId: 'ल11-कौ' },
    { letter: 'राहा', groupId: 'ल11-बौ' },
    { letter: 'पना', groupId: 'ल11-सौ' },
    { letter: 'लाना', groupId: 'ल11-मौ' },
  ],
  [
    { letter: 'शल', groupId: 'ल11-कौ' },
    { letter: 'छार', groupId: 'ल11-बौ' },
    { letter: 'तेला', groupId: 'ल11-सौ' },
    { letter: 'जूद', groupId: 'ल11-मौ' },
  ],
  [
    { letter: 'मुदी', groupId: 'ल11-कौ' },
    { letter: 'ध', groupId: 'ल11-बौ' },
    { letter: 'दा', groupId: 'ल11-सौ' },
    { letter: 'खिक', groupId: 'ल11-मौ' },
  ],
];

// Level 12: अं की मात्रा वाले शब्द (Right-side box first -> Left-side column unlocks!)
// Left 4x4 grid:
// Row 1: गुर, गल, छी, क
// Row 2: जीर, दिर, खा, कुर
// Row 3: धेरा, जन, जर, ग
// Row 4: गूठी, जिल, कज, डा
// Right 1x4 column: अं, मं, पं, अं
export const HINDI_LEVEL12_SUFFIX_GROUPS: SuffixGroup[] = [
  {
    id: 'ल12-अं-1',
    text: 'अं',
    prefixes: ['गुर', 'जीर', 'धेरा', 'गूठी'],
    validWords: ['अंगुर', 'अंजीर', 'अंधेरा', 'अंगूठी'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल12-मं',
    text: 'मं',
    prefixes: ['गल', 'दिर', 'जन', 'जिल'],
    validWords: ['मंगल', 'मंदिर', 'मंजन', 'मंजिल'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल12-पं',
    text: 'पं',
    prefixes: ['छी', 'खा', 'जर', 'कज'],
    validWords: ['पंछी', 'पंखा', 'पंजर', 'पंकज'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल12-अं-2',
    text: 'अं',
    prefixes: ['क', 'कुर', 'ग', 'डा'],
    validWords: ['अंक', 'अंकुर', 'अंग', 'अंडा'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
];

export const HINDI_LEVEL12_GRID_TILES: { letter: string; groupId: string }[][] = [
  [
    { letter: 'गुर', groupId: 'ल12-अं-1' },
    { letter: 'गल', groupId: 'ल12-मं' },
    { letter: 'छी', groupId: 'ल12-पं' },
    { letter: 'क', groupId: 'ल12-अं-2' },
  ],
  [
    { letter: 'जीर', groupId: 'ल12-अं-1' },
    { letter: 'दिर', groupId: 'ल12-मं' },
    { letter: 'खा', groupId: 'ल12-पं' },
    { letter: 'कुर', groupId: 'ल12-अं-2' },
  ],
  [
    { letter: 'धेरा', groupId: 'ल12-अं-1' },
    { letter: 'जन', groupId: 'ल12-मं' },
    { letter: 'जर', groupId: 'ल12-पं' },
    { letter: 'ग', groupId: 'ल12-अं-2' },
  ],
  [
    { letter: 'गूठी', groupId: 'ल12-अं-1' },
    { letter: 'जिल', groupId: 'ल12-मं' },
    { letter: 'कज', groupId: 'ल12-पं' },
    { letter: 'डा', groupId: 'ल12-अं-2' },
  ],
];

// Level 13: अः की मात्रा (विसर्ग) वाले शब्द (Level 1 style: left + right!)
// Left 4x4 grid:
// Row 1: अ, फल, न, क्रम
// Row 2: प्रा, मुल, रा, कल
// Row 3: स्व, विशेष, नमा, गणे
// Row 4: अंत, मुख्य, श्या, महे
// Right 1x4 column: तः, तः, मः, शः
export const HINDI_LEVEL13_SUFFIX_GROUPS: SuffixGroup[] = [
  {
    id: 'ल13-तः-1',
    text: 'तः',
    prefixes: ['अ', 'प्रा', 'स्व', 'अंत'],
    validWords: ['अतः', 'प्रातः', 'स्वतः', 'अंततः'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल13-तः-2',
    text: 'तः',
    prefixes: ['फल', 'मुल', 'विशेष', 'मुख्य'],
    validWords: ['फलतः', 'मुलतः', 'विशेषतः', 'मुख्यतः'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल13-मः',
    text: 'मः',
    prefixes: ['न', 'रा', 'नमा', 'श्या'],
    validWords: ['नमः', 'रामः', 'नमामः', 'श्यामः'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
  {
    id: 'ल13-शः',
    text: 'शः',
    prefixes: ['क्रम', 'कल', 'गणे', 'महे'],
    validWords: ['क्रमशः', 'कलशः', 'गणेशः', 'महेशः'],
    color: 'from-red-600 to-red-700',
    borderColor: 'border-white',
    bgGradient: 'bg-gradient-to-br from-red-600 to-red-700',
  },
];

export const HINDI_LEVEL13_GRID_TILES: { letter: string; groupId: string }[][] = [
  [
    { letter: 'अ', groupId: 'ल13-तः-1' },
    { letter: 'फल', groupId: 'ल13-तः-2' },
    { letter: 'न', groupId: 'ल13-मः' },
    { letter: 'क्रम', groupId: 'ल13-शः' },
  ],
  [
    { letter: 'प्रा', groupId: 'ल13-तः-1' },
    { letter: 'मुल', groupId: 'ल13-तः-2' },
    { letter: 'रा', groupId: 'ल13-मः' },
    { letter: 'कल', groupId: 'ल13-शः' },
  ],
  [
    { letter: 'स्व', groupId: 'ल13-तः-1' },
    { letter: 'विशेष', groupId: 'ल13-तः-2' },
    { letter: 'नमा', groupId: 'ल13-मः' },
    { letter: 'गणे', groupId: 'ल13-शः' },
  ],
  [
    { letter: 'अंत', groupId: 'ल13-तः-1' },
    { letter: 'मुख्य', groupId: 'ल13-तः-2' },
    { letter: 'श्या', groupId: 'ल13-मः' },
    { letter: 'महे', groupId: 'ल13-शः' },
  ],
];

export const HINDI_WORD_BUILDER_LEVELS: HindiWordBuilderLevel[] = [
  {
    level: 1,
    title: 'स्तर 1 · दो अक्षर',
    subtitle: 'ल, ग, न, ट वाले दो-अक्षर शब्द',
    suffixGroups: HINDI_SUFFIX_GROUPS,
    gridTiles: HINDI_GRID_TILES,
  },
  {
    level: 2,
    title: 'स्तर 2 · तीन अक्षर',
    subtitle: 'र, न, ल, न वाले तीन-अक्षर शब्द',
    suffixGroups: HINDI_LEVEL2_SUFFIX_GROUPS,
    gridTiles: HINDI_LEVEL2_GRID_TILES,
  },
  {
    level: 3,
    title: 'स्तर 3 · आ की मात्रा',
    subtitle: 'म, न, जा, ना वाले आ की मात्रा के शब्द',
    suffixGroups: HINDI_LEVEL3_SUFFIX_GROUPS,
    gridTiles: HINDI_LEVEL3_GRID_TILES,
  },
  {
    level: 4,
    title: 'स्तर 4 · इ की मात्रा',
    subtitle: 'ल, ला, रा, या वाले इ की मात्रा के शब्द',
    suffixGroups: HINDI_LEVEL4_SUFFIX_GROUPS,
    gridTiles: HINDI_LEVEL4_GRID_TILES,
  },
  {
    level: 5,
    title: 'स्तर 5 · ई की मात्रा',
    subtitle: 'ता, रा, ली, ला वाले ई की मात्रा के शब्द',
    suffixGroups: HINDI_LEVEL5_SUFFIX_GROUPS,
    gridTiles: HINDI_LEVEL5_GRID_TILES,
  },
  {
    level: 6,
    title: 'स्तर 6 · उ की मात्रा',
    subtitle: 'पहले दाईं ओर से पु, दु, गु, कु रखें फिर बाईं लाइन जोड़ें',
    isPrefixOnRight: true,
    suffixGroups: HINDI_LEVEL6_SUFFIX_GROUPS,
    gridTiles: HINDI_LEVEL6_GRID_TILES,
  },
  {
    level: 7,
    title: 'स्तर 7 · ऊ की मात्रा',
    subtitle: 'पहले दाईं ओर से बू, पू, भू, सू रखें फिर बाईं लाइन जोड़ें',
    isPrefixOnRight: true,
    suffixGroups: HINDI_LEVEL7_SUFFIX_GROUPS,
    gridTiles: HINDI_LEVEL7_GRID_TILES,
  },
  {
    level: 8,
    title: 'स्तर 8 · ए की मात्रा',
    subtitle: 'पहले दाईं ओर से जे, के, से, मे रखें फिर बाईं लाइन जोड़ें',
    isPrefixOnRight: true,
    suffixGroups: HINDI_LEVEL8_SUFFIX_GROUPS,
    gridTiles: HINDI_LEVEL8_GRID_TILES,
  },
  {
    level: 9,
    title: 'स्तर 9 · ऐ की मात्रा',
    subtitle: 'पहले दाईं ओर से मै, बै, पै, जै रखें फिर बाईं लाइन जोड़ें',
    isPrefixOnRight: true,
    suffixGroups: HINDI_LEVEL9_SUFFIX_GROUPS,
    gridTiles: HINDI_LEVEL9_GRID_TILES,
  },
  {
    level: 10,
    title: 'स्तर 10 · ओ की मात्रा',
    subtitle: 'पहले दाईं ओर से ओ, मो, जो, पो रखें फिर बाईं लाइन जोड़ें',
    isPrefixOnRight: true,
    suffixGroups: HINDI_LEVEL10_SUFFIX_GROUPS,
    gridTiles: HINDI_LEVEL10_GRID_TILES,
  },
  {
    level: 11,
    title: 'स्तर 11 · औ की मात्रा',
    subtitle: 'पहले दाईं ओर से कौ, बौ, सौ, मौ रखें फिर बाईं लाइन जोड़ें',
    isPrefixOnRight: true,
    suffixGroups: HINDI_LEVEL11_SUFFIX_GROUPS,
    gridTiles: HINDI_LEVEL11_GRID_TILES,
  },
  {
    level: 12,
    title: 'स्तर 12 · अं की मात्रा',
    subtitle: 'पहले दाईं ओर से अं, मं, पं, अं रखें फिर बाईं लाइन जोड़ें',
    isPrefixOnRight: true,
    suffixGroups: HINDI_LEVEL12_SUFFIX_GROUPS,
    gridTiles: HINDI_LEVEL12_GRID_TILES,
  },
  {
    level: 13,
    title: 'स्तर 13 · अः की मात्रा',
    subtitle: 'तः, तः, मः, शः वाले अः (विसर्ग) की मात्रा के शब्द',
    suffixGroups: HINDI_LEVEL13_SUFFIX_GROUPS,
    gridTiles: HINDI_LEVEL13_GRID_TILES,
  },
];

export const HINDI_INITIAL_TILES: LetterTile[] = HINDI_GRID_TILES.flat().map((item) => ({
  id: `${item.groupId}-${item.letter}`,
  letter: item.letter,
  groupId: item.groupId,
  isCompleted: false,
}));

export const HINDI_WORD_DETAILS: Record<string, HindiWordInfo> = {
  // Level 1 (2-letter words)
  नल: {
    word: 'नल',
    parts: ['न', 'ल'],
    meaning: 'पानी का नल',
    audioKey: 'hindi_wb_nal',
    speech: 'न, ल, नल! नल से पानी आता है. शाबाश बच्चों!',
  },
  हल: {
    word: 'हल',
    parts: ['ह', 'ल'],
    meaning: 'खेत जोतने का हल',
    audioKey: 'hindi_wb_hal',
    speech: 'ह, ल, हल! किसान खेत में हल चलाता है. शाबाश बच्चों!',
  },
  कल: {
    word: 'कल',
    parts: ['क', 'ल'],
    meaning: 'आने वाला कल',
    audioKey: 'hindi_wb_kal',
    speech: 'क, ल, कल! शाबाश बच्चों!',
  },
  चल: {
    word: 'चल',
    parts: ['च', 'ल'],
    meaning: 'आगे चलना',
    audioKey: 'hindi_wb_chal',
    speech: 'च, ल, चल! चलो आगे बढ़ें. शाबाश बच्चों!',
  },
  ठग: {
    word: 'ठग',
    parts: ['ठ', 'ग'],
    meaning: 'धोखा देने वाला ठग',
    audioKey: 'hindi_wb_thag',
    speech: 'ठ, ग, ठग! शाबाश बच्चों!',
  },
  जग: {
    word: 'जग',
    parts: ['ज', 'ग'],
    meaning: 'पानी रखने का जग',
    audioKey: 'hindi_wb_jag',
    speech: 'ज, ग, जग! जग में पानी रखते हैं. शाबाश बच्चों!',
  },
  खग: {
    word: 'खग',
    parts: ['ख', 'ग'],
    meaning: 'चिड़िया / पक्षी',
    audioKey: 'hindi_wb_khag',
    speech: 'ख, ग, खग! खग मतलब चिड़िया. शाबाश बच्चों!',
  },
  पग: {
    word: 'पग',
    parts: ['प', 'ग'],
    meaning: 'कदम / पैर',
    audioKey: 'hindi_wb_pag',
    speech: 'प, ग, पग! पग मतलब कदम. शाबाश बच्चों!',
  },
  धन: {
    word: 'धन',
    parts: ['ध', 'न'],
    meaning: 'संपत्ति / दौलत',
    audioKey: 'hindi_wb_dhan',
    speech: 'ध, न, धन! शाबाश बच्चों!',
  },
  मन: {
    word: 'मन',
    parts: ['म', 'न'],
    meaning: 'दिल / मन',
    audioKey: 'hindi_wb_man',
    speech: 'म, न, मन! मन लगाकर पढ़ाई करो. शाबाश बच्चों!',
  },
  जन: {
    word: 'जन',
    parts: ['ज', 'न'],
    meaning: 'लोग / जनता',
    audioKey: 'hindi_wb_jan',
    speech: 'ज, न, जन! जन मतलब लोग. शाबाश बच्चों!',
  },
  तन: {
    word: 'तन',
    parts: ['त', 'न'],
    meaning: 'शरीर',
    audioKey: 'hindi_wb_tan',
    speech: 'त, न, तन! तन मतलब शरीर. शाबाश बच्चों!',
  },
  नट: {
    word: 'नट',
    parts: ['न', 'ट'],
    meaning: 'कलाबाज़ / नट',
    audioKey: 'hindi_wb_nat',
    speech: 'न, ट, नट! शाबाश बच्चों!',
  },
  खट: {
    word: 'खट',
    parts: ['ख', 'ट'],
    meaning: 'खट-खट की आवाज़',
    audioKey: 'hindi_wb_khat',
    speech: 'ख, ट, खट! शाबाश बच्चों!',
  },
  तट: {
    word: 'तट',
    parts: ['त', 'ट'],
    meaning: 'नदी का किनारा',
    audioKey: 'hindi_wb_tat',
    speech: 'त, ट, तट! तट मतलब नदी का किनारा. शाबाश बच्चों!',
  },
  वट: {
    word: 'वट',
    parts: ['व', 'ट'],
    meaning: 'बरगद का पेड़',
    audioKey: 'hindi_wb_vat',
    speech: 'व, ट, वट! वट मतलब बरगद का पेड़. शाबाश बच्चों!',
  },

  // Level 2 (3-letter words)
  शहर: {
    word: 'शहर',
    parts: ['शह', 'र'],
    meaning: 'नगर / बड़ा शहर',
    audioKey: 'hindi_wb_shahar',
    speech: 'शह, र, शहर! शहर में बड़े-बड़े घर और बाज़ार होते हैं. शाबाश बच्चों!',
  },
  नहर: {
    word: 'नहर',
    parts: ['नह', 'र'],
    meaning: 'पानी की नहर',
    audioKey: 'hindi_wb_nahar',
    speech: 'नह, र, नहर! नहर में पानी बहता है. शाबाश बच्चों!',
  },
  लहर: {
    word: 'लहर',
    parts: ['लह', 'र'],
    meaning: 'पानी की लहर',
    audioKey: 'hindi_wb_lahar',
    speech: 'लह, र, लहर! नदी और समुद्र में लहर उठती है. शाबाश बच्चों!',
  },
  पहर: {
    word: 'पहर',
    parts: ['पह', 'र'],
    meaning: 'दिन या रात का समय',
    audioKey: 'hindi_wb_pahar',
    speech: 'पह, र, पहर! शाबाश बच्चों!',
  },
  भजन: {
    word: 'भजन',
    parts: ['भज', 'न'],
    meaning: 'प्रार्थना / भक्ति गीत',
    audioKey: 'hindi_wb_bhajan',
    speech: 'भज, न, भजन! सब मिलकर भजन गाते हैं. शाबाश बच्चों!',
  },
  वजन: {
    word: 'वजन',
    parts: ['वज', 'न'],
    meaning: 'भार / तौल',
    audioKey: 'hindi_wb_wajan',
    speech: 'वज, न, वजन! किसी चीज़ का भार वजन कहलाता है. शाबाश बच्चों!',
  },
  सजन: {
    word: 'सजन',
    parts: ['सज', 'न'],
    meaning: 'भले इंसान / मित्र',
    audioKey: 'hindi_wb_sajan',
    speech: 'सज, न, सजन! शाबाश बच्चों!',
  },
  गजन: {
    word: 'गजन',
    parts: ['गज', 'न'],
    meaning: 'हाथी की गर्जना',
    audioKey: 'hindi_wb_gajan',
    speech: 'गज, न, गजन! शाबाश बच्चों!',
  },
  पहल: {
    word: 'पहल',
    parts: ['पह', 'ल'],
    meaning: 'शुरुआत करना',
    audioKey: 'hindi_wb_pahal',
    speech: 'पह, ल, पहल! अच्छे काम की पहल करनी चाहिए. शाबाश बच्चों!',
  },
  टहल: {
    word: 'टहल',
    parts: ['टह', 'ल'],
    meaning: 'सैर करना / घूमना',
    audioKey: 'hindi_wb_tahal',
    speech: 'टह, ल, टहल! सुबह-सुबह टहलना सेहत के लिए अच्छा है. शाबाश बच्चों!',
  },
  महल: {
    word: 'महल',
    parts: ['मह', 'ल'],
    meaning: 'राजा का बड़ा घर',
    audioKey: 'hindi_wb_mahal',
    speech: 'मह, ल, महल! राजा का सुंदर महल. शाबाश बच्चों!',
  },
  दहल: {
    word: 'दहल',
    parts: ['दह', 'ल'],
    meaning: 'डर जाना / काँपना',
    audioKey: 'hindi_wb_dahal',
    speech: 'दह, ल, दहल! शाबाश बच्चों!',
  },
  मदन: {
    word: 'मदन',
    parts: ['मद', 'न'],
    meaning: 'एक प्यारा नाम',
    audioKey: 'hindi_wb_madan',
    speech: 'मद, न, मदन! शाबाश बच्चों!',
  },
  बदन: {
    word: 'बदन',
    parts: ['बद', 'न'],
    meaning: 'शरीर / तन',
    audioKey: 'hindi_wb_badan',
    speech: 'बद, न, बदन! बदन मतलब हमारा शरीर. शाबाश बच्चों!',
  },
  सदन: {
    word: 'सदन',
    parts: ['सद', 'न'],
    meaning: 'घर / भवन',
    audioKey: 'hindi_wb_sadan',
    speech: 'सद, न, सदन! सदन मतलब घर या भवन. शाबाश बच्चों!',
  },
  ददन: {
    word: 'ददन',
    parts: ['दद', 'न'],
    meaning: 'एक नाम',
    audioKey: 'hindi_wb_dadan',
    speech: 'दद, न, ददन! शाबाश बच्चों!',
  },

  // Level 3 (Aa ki Matra words)
  शाम: {
    word: 'शाम',
    parts: ['शा', 'म'],
    meaning: 'संध्या / शाम',
    audioKey: 'hindi_wb_shaam',
    speech: 'शा, म, शाम! सूरज ढलने के बाद शाम होती है. शाबाश बच्चों!',
  },
  दाम: {
    word: 'दाम',
    parts: ['दा', 'म'],
    meaning: 'कीमत / मूल्य',
    audioKey: 'hindi_wb_daam',
    speech: 'दा, म, दाम! किसी चीज़ की कीमत को दाम कहते हैं. शाबाश बच्चों!',
  },
  बाम: {
    word: 'बाम',
    parts: ['बा', 'म'],
    meaning: 'मरहम / बाम',
    audioKey: 'hindi_wb_baam',
    speech: 'बा, म, बाम! शाबाश बच्चों!',
  },
  जाम: {
    word: 'जाम',
    parts: ['जा', 'म'],
    meaning: 'जाम / मीठा रस',
    audioKey: 'hindi_wb_jaam',
    speech: 'जा, म, जाम! शाबाश बच्चों!',
  },
  जान: {
    word: 'जान',
    parts: ['जा', 'न'],
    meaning: 'प्राण / जीवन',
    audioKey: 'hindi_wb_jaan',
    speech: 'जा, न, जान! शाबाश बच्चों!',
  },
  दान: {
    word: 'दान',
    parts: ['दा', 'न'],
    meaning: 'जरूरतमंद को देना',
    audioKey: 'hindi_wb_daan',
    speech: 'दा, न, दान! ज़रूरतमंदों को दान देना अच्छा होता है. शाबाश बच्चों!',
  },
  पान: {
    word: 'पान',
    parts: ['पा', 'न'],
    meaning: 'पान का पत्ता',
    audioKey: 'hindi_wb_paan',
    speech: 'पा, न, पान! शाबाश बच्चों!',
  },
  बान: {
    word: 'बान',
    parts: ['बा', 'न'],
    meaning: 'आदत / बाण',
    audioKey: 'hindi_wb_baan',
    speech: 'बा, न, बान! शाबाश बच्चों!',
  },
  राजा: {
    word: 'राजा',
    parts: ['रा', 'जा'],
    meaning: 'राजा / नरेश',
    audioKey: 'hindi_wb_raja',
    speech: 'रा, जा, राजा! राजा महल में रहता है. शाबाश बच्चों!',
  },
  बाजा: {
    word: 'बाजा',
    parts: ['बा', 'जा'],
    meaning: 'बजाने वाला बाजा',
    audioKey: 'hindi_wb_baaja',
    speech: 'बा, जा, बाजा! बाजा बजता है तो बहुत मज़ा आता है. शाबाश बच्चों!',
  },
  ताजा: {
    word: 'ताजा',
    parts: ['ता', 'जा'],
    meaning: 'ताज़ा फल व खाना',
    audioKey: 'hindi_wb_taaja',
    speech: 'ता, जा, ताजा! हमें हमेशा ताज़ा खाना खाना चाहिए. शाबाश बच्चों!',
  },
  माजा: {
    word: 'माजा',
    parts: ['मा', 'जा'],
    meaning: 'आम का रस / माजा',
    audioKey: 'hindi_wb_maaja',
    speech: 'मा, जा, माजा! शाबाश बच्चों!',
  },
  जाना: {
    word: 'जाना',
    parts: ['जा', 'ना'],
    meaning: 'कहीं जाना',
    audioKey: 'hindi_wb_jaana',
    speech: 'जा, ना, जाना! समय पर स्कूल जाना चाहिए. शाबाश बच्चों!',
  },
  माना: {
    word: 'माना',
    parts: ['मा', 'ना'],
    meaning: 'बात मान लेना',
    audioKey: 'hindi_wb_maana',
    speech: 'मा, ना, माना! बड़ों की बात मानना अच्छा होता है. शाबाश बच्चों!',
  },
  दाना: {
    word: 'दाना',
    parts: ['दा', 'ना'],
    meaning: 'अनाज का दाना',
    audioKey: 'hindi_wb_daana',
    speech: 'दा, ना, दाना! चिड़िया अनाज का दाना चुगती है. शाबाश बच्चों!',
  },
  लाना: {
    word: 'लाना',
    parts: ['ला', 'ना'],
    meaning: 'लेकर आना',
    audioKey: 'hindi_wb_laana',
    speech: 'ला, ना, लाना! शाबाश बच्चों!',
  },

  // Level 4 (I ki Matra words)
  सिल: {
    word: 'सिल',
    parts: ['सि', 'ल'],
    meaning: 'मसाला पीसने की सिल',
    audioKey: 'hindi_wb_sil',
    speech: 'सि, ल, सिल! पत्थर की सिल पर मसाला पीसते हैं. शाबाश बच्चों!',
  },
  निल: {
    word: 'निल',
    parts: ['नि', 'ल'],
    meaning: 'नील / शून्य',
    audioKey: 'hindi_wb_nil',
    speech: 'नि, ल, निल! शाबाश बच्चों!',
  },
  किल: {
    word: 'किल',
    parts: ['कि', 'ल'],
    meaning: 'कील / शब्द',
    audioKey: 'hindi_wb_kil',
    speech: 'कि, ल, किल! शाबाश बच्चों!',
  },
  बिल: {
    word: 'बिल',
    parts: ['बि', 'ल'],
    meaning: 'चूहे का बिल',
    audioKey: 'hindi_wb_bil',
    speech: 'बि, ल, बिल! चूहा अपने बिल में रहता है. शाबाश बच्चों!',
  },
  पिला: {
    word: 'पिला',
    parts: ['पि', 'ला'],
    meaning: 'पानी पिलाना',
    audioKey: 'hindi_wb_pila',
    speech: 'पि, ला, पिला! प्यासे को पानी पिलाना अच्छा काम है. शाबाश बच्चों!',
  },
  जिला: {
    word: 'जिला',
    parts: ['जि', 'ला'],
    meaning: 'जनपद / जिला',
    audioKey: 'hindi_wb_jila',
    speech: 'जि, ला, जिला! शाबाश बच्चों!',
  },
  किला: {
    word: 'किला',
    parts: ['कि', 'ला'],
    meaning: 'राजा का दुर्ग / किला',
    audioKey: 'hindi_wb_kila',
    speech: 'कि, ला, किला! राजा का किला बहुत बड़ा होता है. शाबाश बच्चों!',
  },
  मिला: {
    word: 'मिला',
    parts: ['मि', 'ला'],
    meaning: 'मिलना / प्राप्त होना',
    audioKey: 'hindi_wb_mila',
    speech: 'मि, ला, मिला! मुझे मेरा दोस्त मिल गया. शाबाश बच्चों!',
  },
  गिरा: {
    word: 'गिरा',
    parts: ['गि', 'रा'],
    meaning: 'नीचे गिर जाना',
    audioKey: 'hindi_wb_gira',
    speech: 'गि, रा, गिरा! पेड़ से पत्ता नीचे गिरा. शाबाश बच्चों!',
  },
  सिरा: {
    word: 'सिरा',
    parts: ['सि', 'रा'],
    meaning: 'किनारा / छोर',
    audioKey: 'hindi_wb_sira',
    speech: 'सि, रा, सिरा! रस्सी का एक सिरा पकड़ो. शाबाश बच्चों!',
  },
  घिरा: {
    word: 'घिरा',
    parts: ['घि', 'रा'],
    meaning: 'चारों ओर से घिरा',
    audioKey: 'hindi_wb_ghira',
    speech: 'घि, रा, घिरा! आसमान बादलों से घिरा है. शाबाश बच्चों!',
  },
  फ़िरा: {
    word: 'फ़िरा',
    parts: ['फ़ि', 'रा'],
    meaning: 'घूमा-फिरा',
    audioKey: 'hindi_wb_fira',
    speech: 'फि, रा, फिरा! शाबाश बच्चों!',
  },
  धनीया: {
    word: 'धनीया',
    parts: ['धनी', 'या'],
    meaning: 'हरा धनिया',
    audioKey: 'hindi_wb_dhaniya',
    speech: 'धनी, या, धनिया! सब्जी में हरा धनिया डालते हैं. शाबाश बच्चों!',
  },
  बनीया: {
    word: 'बनीया',
    parts: ['बनी', 'या'],
    meaning: 'दुकानदार / व्यापारी',
    audioKey: 'hindi_wb_baniya',
    speech: 'बनी, या, बनिया! दुकान पर सामान मिलता है. शाबाश बच्चों!',
  },
  तकिया: {
    word: 'तकिया',
    parts: ['तकि', 'या'],
    meaning: 'सिरहाना / तकिया',
    audioKey: 'hindi_wb_takiya',
    speech: 'तकि, या, तकिया! सोते समय सिर के नीचे तकिया लगाते हैं. शाबाश बच्चों!',
  },
  टिकीया: {
    word: 'टिकीया',
    parts: ['टिकी', 'या'],
    meaning: 'आलू की टिकिया',
    audioKey: 'hindi_wb_tikiya',
    speech: 'टिकी, या, टिकिया! आलू की स्वादिष्ट टिकिया. शाबाश बच्चों!',
  },

  // Level 5 (Ee ki Matra words)
  सीता: {
    word: 'सीता',
    parts: ['सी', 'ता'],
    meaning: 'सीता माता / नाम',
    audioKey: 'hindi_wb_sita',
    speech: 'सी, ता, सीता! शाबाश बच्चों!',
  },
  रीता: {
    word: 'रीता',
    parts: ['री', 'ता'],
    meaning: 'खाली / एक नाम',
    audioKey: 'hindi_wb_rita',
    speech: 'री, ता, रीता! शाबाश बच्चों!',
  },
  गीता: {
    word: 'गीता',
    parts: ['गी', 'ता'],
    meaning: 'पवित्र पुस्तक / नाम',
    audioKey: 'hindi_wb_gita',
    speech: 'गी, ता, गीता! शाबाश बच्चों!',
  },
  नीता: {
    word: 'नीता',
    parts: ['नी', 'ता'],
    meaning: 'एक प्यारा नाम',
    audioKey: 'hindi_wb_nita',
    speech: 'नी, ता, नीता! शाबाश बच्चों!',
  },
  मीरा: {
    word: 'मीरा',
    parts: ['मी', 'रा'],
    meaning: 'एक प्यारा नाम',
    audioKey: 'hindi_wb_mira',
    speech: 'मी, रा, मीरा! शाबाश बच्चों!',
  },
  खीरा: {
    word: 'खीरा',
    parts: ['खी', 'रा'],
    meaning: 'ताज़ा हरी सब्ज़ी खीरा',
    audioKey: 'hindi_wb_khira',
    speech: 'खी, रा, खीरा! खीरा खाना सेहत के लिए बहुत अच्छा होता है. शाबाश बच्चों!',
  },
  जीरा: {
    word: 'जीरा',
    parts: ['जी', 'रा'],
    meaning: 'रसोई का मसाला जीरा',
    audioKey: 'hindi_wb_jira',
    speech: 'जी, रा, जीरा! रसोई में जीरा तड़के में काम आता है. शाबाश बच्चों!',
  },
  बीरा: {
    word: 'बीरा',
    parts: ['बी', 'रा'],
    meaning: 'भाई / बीड़ा',
    audioKey: 'hindi_wb_bira',
    speech: 'बी, रा, बीरा! शाबाश बच्चों!',
  },
  डाली: {
    word: 'डाली',
    parts: ['डा', 'ली'],
    meaning: 'पेड़ की टहनी / डाली',
    audioKey: 'hindi_wb_dali',
    speech: 'डा, ली, डाली! पेड़ की डाली पर चिड़िया बैठी है. शाबाश बच्चों!',
  },
  गाली: {
    word: 'गाली',
    parts: ['गा', 'ली'],
    meaning: 'बुरी बात (न बोलें)',
    audioKey: 'hindi_wb_gali',
    speech: 'गा, ली, गाली! हमें कभी गाली नहीं देनी चाहिए, हमेशा मीठा बोलना चाहिए. शाबाश बच्चों!',
  },
  नाली: {
    word: 'नाली',
    parts: ['ना', 'ली'],
    meaning: 'पानी बहने की नाली',
    audioKey: 'hindi_wb_nali',
    speech: 'ना, ली, नाली! शाबाश बच्चों!',
  },
  ताली: {
    word: 'ताली',
    parts: ['ता', 'ली'],
    meaning: 'हाथ से ताली बजाना',
    audioKey: 'hindi_wb_tali',
    speech: 'ता, ली, ताली! सब मिलकर ज़ोर से ताली बजाओ. शाबाश बच्चों!',
  },
  शीला: {
    word: 'शीला',
    parts: ['शी', 'ला'],
    meaning: 'एक प्यारा नाम',
    audioKey: 'hindi_wb_shila',
    speech: 'शी, ला, शीला! शाबाश बच्चों!',
  },
  टीला: {
    word: 'टीला',
    parts: ['टी', 'ला'],
    meaning: 'मिट्टी या रेत का टीला',
    audioKey: 'hindi_wb_tila',
    speech: 'टी, ला, टीला! रेत का ऊँचा टीला. शाबाश बच्चों!',
  },
  गीला: {
    word: 'गीला',
    parts: ['गी', 'ला'],
    meaning: 'पानी से भीगा हुआ',
    audioKey: 'hindi_wb_gila',
    speech: 'गी, ला, गीला! पानी गिरने से कपड़ा गीला हो गया. शाबाश बच्चों!',
  },
  नीला: {
    word: 'नीला',
    parts: ['नी', 'ला'],
    meaning: 'आसमान जैसा नीला रंग',
    audioKey: 'hindi_wb_nila',
    speech: 'नी, ला, नीला! आसमान का रंग नीला होता है. शाबाश बच्चों!',
  },

  // Level 6 (U ki Matra words: right box first + left column tile)
  पुल: {
    word: 'पुल',
    parts: ['पु', 'ल'],
    meaning: 'नदी पर बना पुल',
    audioKey: 'hindi_wb_pul',
    speech: 'पु, ल, पुल! नदी पार करने के लिए पुल बनाते हैं. शाबाश बच्चों!',
  },
  पुकार: {
    word: 'पुकार',
    parts: ['पु', 'कार'],
    meaning: 'आवाज़ लगाना / पुकारना',
    audioKey: 'hindi_wb_pukar',
    speech: 'पु, कार, पुकार! शाबाश बच्चों!',
  },
  पुरुष: {
    word: 'पुरुष',
    parts: ['पु', 'रुष'],
    meaning: 'आदमी / पुरुष',
    audioKey: 'hindi_wb_purush',
    speech: 'पु, रुष, पुरुष! शाबाश बच्चों!',
  },
  पुनीत: {
    word: 'पुनीत',
    parts: ['पु', 'नीत'],
    meaning: 'पवित्र / पावन',
    audioKey: 'hindi_wb_punit',
    speech: 'पु, नीत, पुनीत! शाबाश बच्चों!',
  },
  दुबला: {
    word: 'दुबला',
    parts: ['दु', 'बला'],
    meaning: 'पतला / दुबला',
    audioKey: 'hindi_wb_dubla',
    speech: 'दु, बला, दुबला! शाबाश बच्चों!',
  },
  दुकान: {
    word: 'दुकान',
    parts: ['दु', 'कान'],
    meaning: 'सामान की दुकान',
    audioKey: 'hindi_wb_dukan',
    speech: 'दु, कान, दुकान! दुकान से हम ज़रूरत का सामान लाते हैं. शाबाश बच्चों!',
  },
  दुधारू: {
    word: 'दुधारू',
    parts: ['दु', 'धारू'],
    meaning: 'दूध देने वाले पशु',
    audioKey: 'hindi_wb_dudharu',
    speech: 'दु, धारू, दुधारू! गाय और भैंस दुधारू पशु हैं. शाबाश बच्चों!',
  },
  दुबारा: {
    word: 'दुबारा',
    parts: ['दु', 'बारा'],
    meaning: 'फिर से / दोबारा',
    audioKey: 'hindi_wb_dubara',
    speech: 'दु, बारा, दुबारा! शाबाश बच्चों!',
  },
  गुलाब: {
    word: 'गुलाब',
    parts: ['गु', 'लाब'],
    meaning: 'गुलाब का फूल',
    audioKey: 'hindi_wb_gulab',
    speech: 'गु, लाब, गुलाब! गुलाब का फूल बहुत सुंदर होता है. शाबाश बच्चों!',
  },
  गुडिया: {
    word: 'गुडिया',
    parts: ['गु', 'डिया'],
    meaning: 'खेलने की गुड़िया',
    audioKey: 'hindi_wb_gudiya',
    speech: 'गु, डिया, गुड़िया! प्यारी गुड़िया से बच्चे खेलते हैं. शाबाश बच्चों!',
  },
  गुजारा: {
    word: 'गुजारा',
    parts: ['गु', 'जारा'],
    meaning: 'जीवन यापन / गुजारा',
    audioKey: 'hindi_wb_gujara',
    speech: 'गु, जारा, गुजारा! शाबाश बच्चों!',
  },
  गुमान: {
    word: 'गुमान',
    parts: ['गु', 'मान'],
    meaning: 'गर्व / अभिमान',
    audioKey: 'hindi_wb_guman',
    speech: 'गु, मान, गुमान! हमें कभी गुमान नहीं करना चाहिए. शाबाश बच्चों!',
  },
  कुरूप: {
    word: 'कुरूप',
    parts: ['कु', 'रूप'],
    meaning: 'जो सुंदर न हो',
    audioKey: 'hindi_wb_kurup',
    speech: 'कु, रूप, कुरूप! शाबाश बच्चों!',
  },
  कुचाल: {
    word: 'कुचाल',
    parts: ['कु', 'चाल'],
    meaning: 'बुरी चाल / गलत रास्ता',
    audioKey: 'hindi_wb_kuchal',
    speech: 'कु, चाल, कुचाल! हमें हमेशा अच्छे रास्ते पर चलना चाहिए. शाबाश बच्चों!',
  },
  कुपुत्र: {
    word: 'कुपुत्र',
    parts: ['कु', 'पुत्र'],
    meaning: 'बुरा बेटा',
    audioKey: 'hindi_wb_kuputra',
    speech: 'कु, पुत्र, कुपुत्र! शाबाश बच्चों!',
  },
  कुटील: {
    word: 'कुटील',
    parts: ['कु', 'टील'],
    meaning: 'छली / कुटिल',
    audioKey: 'hindi_wb_kutil',
    speech: 'कु, टील, कुटिल! शाबाश बच्चों!',
  },

  // Level 7 (Oo ki Matra words: right box first + left column tile)
  बूरा: {
    word: 'बूरा',
    parts: ['बू', 'रा'],
    meaning: 'मीठा बूरा / शक्कर',
    audioKey: 'hindi_wb_bura',
    speech: 'बू, रा, बूरा! लड्डू बनाने में मीठा बूरा इस्तेमाल होता है. शाबाश बच्चों!',
  },
  बूझाना: {
    word: 'बूझाना',
    parts: ['बू', 'झाना'],
    meaning: 'पहेली बुझाना / आग बुझाना',
    audioKey: 'hindi_wb_bujhana',
    speech: 'बू, झाना, बुझाना! शाबाश बच्चों!',
  },
  बूढ़ापा: {
    word: 'बूढ़ापा',
    parts: ['बू', 'ढ़ापा'],
    meaning: 'वृद्धावस्था / बुढ़ापा',
    audioKey: 'hindi_wb_budhapa',
    speech: 'बू, ढापा, बुढ़ापा! हमें बड़े-बुज़ुर्गों की सेवा करनी चाहिए. शाबाश बच्चों!',
  },
  बूटी: {
    word: 'बूटी',
    parts: ['बू', 'टी'],
    meaning: 'जड़ी-बूटी / औषधि',
    audioKey: 'hindi_wb_buti',
    speech: 'बू, टी, बूटी! जड़ी-बूटी से दवाई बनती है. शाबाश बच्चों!',
  },
  पूजा: {
    word: 'पूजा',
    parts: ['पू', 'जा'],
    meaning: 'ईश्वर की प्रार्थना / पूजा',
    audioKey: 'hindi_wb_puja',
    speech: 'पू, जा, पूजा! सुबह-शाम पूजा और प्रार्थना करनी चाहिए. शाबाश बच्चों!',
  },
  पूना: {
    word: 'पूना',
    parts: ['पू', 'ना'],
    meaning: 'पुणे शहर',
    audioKey: 'hindi_wb_puna',
    speech: 'पू, ना, पूना! शाबाश बच्चों!',
  },
  पूरब: {
    word: 'पूरब',
    parts: ['पू', 'रब'],
    meaning: 'पूर्व दिशा',
    audioKey: 'hindi_wb_purab',
    speech: 'पू, रब, पूरब! सूरज पूरब दिशा से निकलता है. शाबाश बच्चों!',
  },
  पूनम: {
    word: 'पूनम',
    parts: ['पू', 'नम'],
    meaning: 'पूर्णिमा की चाँदनी रात',
    audioKey: 'hindi_wb_punam',
    speech: 'पू, नम, पूनम! पूनम की रात में पूरा चाँद चमकता है. शाबाश बच्चों!',
  },
  भूखा: {
    word: 'भूखा',
    parts: ['भू', 'खा'],
    meaning: 'जिसे भूख लगी हो',
    audioKey: 'hindi_wb_bhukha',
    speech: 'भू, खा, भूखा! भूखे को खाना खिलाना पुण्य का काम है. शाबाश बच्चों!',
  },
  भूलना: {
    word: 'भूलना',
    parts: ['भू', 'लना'],
    meaning: 'याद न रहना',
    audioKey: 'hindi_wb_bhulna',
    speech: 'भू, लना, भूलना! हमें पढ़ा हुआ पाठ नहीं भूलना चाहिए. शाबाश बच्चों!',
  },
  भूतिया: {
    word: 'भूतिया',
    parts: ['भू', 'तिया'],
    meaning: 'कहानी का डरावना',
    audioKey: 'hindi_wb_bhutiya',
    speech: 'भू, तिया, भूतिया! शाबाश बच्चों!',
  },
  भूटा: {
    word: 'भूटा',
    parts: ['भू', 'टा'],
    meaning: 'मक्का / भुट्टा',
    audioKey: 'hindi_wb_bhuta',
    speech: 'भू, टा, भुट्टा! बारिश में मीठा भुट्टा खाने में बहुत मज़ा आता है. शाबाश बच्चों!',
  },
  सूरत: {
    word: 'सूरत',
    parts: ['सू', 'रत'],
    meaning: 'चेहरा / सूरत शहर',
    audioKey: 'hindi_wb_surat',
    speech: 'सू, रत, सूरत! शाबाश बच्चों!',
  },
  सूरज: {
    word: 'सूरज',
    parts: ['सू', 'रज'],
    meaning: 'सूर्य / सूरज दादा',
    audioKey: 'hindi_wb_suraj',
    speech: 'सू, रज, सूरज! सूरज हमें रोशनी और गर्मी देता है. शाबाश बच्चों!',
  },
  सूजन: {
    word: 'सूजन',
    parts: ['सू', 'जन'],
    meaning: 'चोट लगने पर सूजना',
    audioKey: 'hindi_wb_sujan',
    speech: 'सू, जन, सूजन! शाबाश बच्चों!',
  },
  सूराही: {
    word: 'सूराही',
    parts: ['सू', 'राही'],
    meaning: 'ठंडा पानी रखने की सुराही',
    audioKey: 'hindi_wb_surahi',
    speech: 'सू, राही, सुराही! मिट्टी की सुराही में पानी ठंडा रहता है. शाबाश बच्चों!',
  },

  // Level 8 (E ki Matra words: right box first + left column tile)
  जेब: {
    word: 'जेब',
    parts: ['जे', 'ब'],
    meaning: 'कपड़े की जेब',
    audioKey: 'hindi_wb_jeb',
    speech: 'जे, ब, जेब! जेब में हम रुमाल या सिक्के रखते हैं. शाबाश बच्चों!',
  },
  जेल: {
    word: 'जेल',
    parts: ['जे', 'ल'],
    meaning: 'कारागार / जेल',
    audioKey: 'hindi_wb_jel',
    speech: 'जे, ल, जेल! शाबाश बच्चों!',
  },
  जेवर: {
    word: 'जेवर',
    parts: ['जे', 'वर'],
    meaning: 'गहने / आभूषण',
    audioKey: 'hindi_wb_jewar',
    speech: 'जे, वर, जेवर! जेवर मतलब सुंदर गहने. शाबाश बच्चों!',
  },
  जेठानी: {
    word: 'जेठानी',
    parts: ['जे', 'ठानी'],
    meaning: 'बड़े भाई की पत्नी',
    audioKey: 'hindi_wb_jethani',
    speech: 'जे, ठानी, जेठानी! शाबाश बच्चों!',
  },
  केला: {
    word: 'केला',
    parts: ['के', 'ला'],
    meaning: 'मीठा पीला फल केला',
    audioKey: 'hindi_wb_kela',
    speech: 'के, ला, केला! केला खाने से हमें ताकत मिलती है. शाबाश बच्चों!',
  },
  केसर: {
    word: 'केसर',
    parts: ['के', 'सर'],
    meaning: 'खुशबूदार केसर',
    audioKey: 'hindi_wb_kesar',
    speech: 'के, सर, केसर! खीर में केसर डालने से अच्छी खुशबू आती है. शाबाश बच्चों!',
  },
  केवट: {
    word: 'केवट',
    parts: ['के', 'वट'],
    meaning: 'नाव चलाने वाला नाविक',
    audioKey: 'hindi_wb_kewat',
    speech: 'के, वट, केवट! केवट नदी में नाव चलाता है. शाबाश बच्चों!',
  },
  केतलि: {
    word: 'केतलि',
    parts: ['के', 'तलि'],
    meaning: 'चाय रखने की केतली',
    audioKey: 'hindi_wb_ketli',
    speech: 'के, तलि, केतली! केतली में गरम चाय रखते हैं. शाबाश बच्चों!',
  },
  सेब: {
    word: 'सेब',
    parts: ['से', 'ब'],
    meaning: 'लाल मीठा फल सेब',
    audioKey: 'hindi_wb_seb',
    speech: 'से, ब, सेब! रोज़ एक सेब खाना सेहत के लिए बहुत अच्छा है. शाबाश बच्चों!',
  },
  सेवा: {
    word: 'सेवा',
    parts: ['से', 'वा'],
    meaning: 'मदद / सेवा करना',
    audioKey: 'hindi_wb_sewa',
    speech: 'से, वा, सेवा! हमें माता-पिता और बड़ों की सेवा करनी चाहिए. शाबाश बच्चों!',
  },
  सेमी: {
    word: 'सेमी',
    parts: ['से', 'मी'],
    meaning: 'हरी सब्ज़ी / सेमी',
    audioKey: 'hindi_wb_semi',
    speech: 'से, मी, सेमी! शाबाश बच्चों!',
  },
  सेहत: {
    word: 'सेहत',
    parts: ['से', 'हत'],
    meaning: 'स्वास्थ्य / तंदुरुस्ती',
    audioKey: 'hindi_wb_sehat',
    speech: 'से, हत, सेहत! अच्छा भोजन और खेलकूद सेहत को अच्छा रखते हैं. शाबाश बच्चों!',
  },
  मेला: {
    word: 'मेला',
    parts: ['मे', 'ला'],
    meaning: 'रंग-बिरंगा मेला',
    audioKey: 'hindi_wb_mela',
    speech: 'मे, ला, मेला! मेले में झूले और खिलौने देखने में बहुत मज़ा आता है. शाबाश बच्चों!',
  },
  मेनका: {
    word: 'मेनका',
    parts: ['मे', 'नका'],
    meaning: 'एक नाम / अप्सरा',
    audioKey: 'hindi_wb_menaka',
    speech: 'मे, नका, मेनका! शाबाश बच्चों!',
  },
  मेमना: {
    word: 'मेमना',
    parts: ['मे', 'मना'],
    meaning: 'बकरी का प्यारा बच्चा',
    audioKey: 'hindi_wb_memna',
    speech: 'मे, मना, मेमना! बकरी का छोटा बच्चा मेमना कहलाता है. शाबाश बच्चों!',
  },
  मेघ: {
    word: 'मेघ',
    parts: ['मे', 'घ'],
    meaning: 'बारिश के बादल',
    audioKey: 'hindi_wb_megh',
    speech: 'मे, घ, मेघ! मेघ मतलब आसमान के बादल. शाबाश बच्चों!',
  },

  // Level 9 (Ai ki Matra words: right box first + left column tile)
  मैप: {
    word: 'मैप',
    parts: ['मै', 'प'],
    meaning: 'नक्शा / मानचित्र',
    audioKey: 'hindi_wb_maip',
    speech: 'मै, प, मैप! मैप मतलब जगह दिखाने वाला नक्शा. शाबाश बच्चों!',
  },
  मैच: {
    word: 'मैच',
    parts: ['मै', 'च'],
    meaning: 'खेल का मुकाबला / मैच',
    audioKey: 'hindi_wb_maich',
    speech: 'मै, च, मैच! क्रिकेट का मैच देखने में बड़ा मज़ा आता है. शाबाश बच्चों!',
  },
  मैना: {
    word: 'मैना',
    parts: ['मै', 'ना'],
    meaning: 'प्यारी चिड़िया मैना',
    audioKey: 'hindi_wb_maina',
    speech: 'मै, ना, मैना! मैना एक प्यारी और मीठा बोलने वाली चिड़िया है. शाबाश बच्चों!',
  },
  मैदा: {
    word: 'मैदा',
    parts: ['मै', 'दा'],
    meaning: 'बारीक सफेद आटा / मैदा',
    audioKey: 'hindi_wb_maida',
    speech: 'मै, दा, मैदा! शाबाश बच्चों!',
  },
  बैल: {
    word: 'बैल',
    parts: ['बै', 'ल'],
    meaning: 'खेत जोतने वाला बैल',
    audioKey: 'hindi_wb_bail',
    speech: 'बै, ल, बैल! बैल खेत जोतने में किसान की मदद करता है. शाबाश बच्चों!',
  },
  बैठक: {
    word: 'बैठक',
    parts: ['बै', 'ठक'],
    meaning: 'बैठने का कमरा / सभा',
    audioKey: 'hindi_wb_baithak',
    speech: 'बै, ठक, बैठक! मेहमान घर की बैठक में बैठते हैं. शाबाश बच्चों!',
  },
  बैटरी: {
    word: 'बैटरी',
    parts: ['बै', 'टरी'],
    meaning: 'बिजली देने वाली बैटरी',
    audioKey: 'hindi_wb_battery',
    speech: 'बै, टरी, बैटरी! टॉर्च और खिलौने बैटरी से चलते हैं. शाबाश बच्चों!',
  },
  बैसाखी: {
    word: 'बैसाखी',
    parts: ['बै', 'साखी'],
    meaning: 'बैसाखी का त्योहार / सहारा',
    audioKey: 'hindi_wb_baisakhi',
    speech: 'बै, साखी, बैसाखी! बैसाखी फसल कटने की खुशी का त्योहार है. शाबाश बच्चों!',
  },
  पैर: {
    word: 'पैर',
    parts: ['पै', 'र'],
    meaning: 'हमारे पैर / चरण',
    audioKey: 'hindi_wb_pair',
    speech: 'पै, र, पैर! हम अपने पैरों से चलते और दौड़ते हैं. शाबाश बच्चों!',
  },
  पैसा: {
    word: 'पैसा',
    parts: ['पै', 'सा'],
    meaning: 'रुपया-पैसा / धन',
    audioKey: 'hindi_wb_paisa',
    speech: 'पै, सा, पैसा! हमें पैसे की बचत करनी चाहिए. शाबाश बच्चों!',
  },
  पैगाम: {
    word: 'पैगाम',
    parts: ['पै', 'गाम'],
    meaning: 'संदेश / ख़बर',
    audioKey: 'hindi_wb_paigam',
    speech: 'पै, गाम, पैगाम! पैगाम मतलब संदेश या चिट्ठी. शाबाश बच्चों!',
  },
  पैतरा: {
    word: 'पैतरा',
    parts: ['पै', 'तरा'],
    meaning: 'खेल या कुश्ती का पैंतरा',
    audioKey: 'hindi_wb_paitra',
    speech: 'पै, तरा, पैतरा! शाबाश बच्चों!',
  },
  जैना: {
    word: 'जैना',
    parts: ['जै', 'ना'],
    meaning: 'एक प्यारा नाम',
    audioKey: 'hindi_wb_jaina',
    speech: 'जै, ना, जैना! शाबाश बच्चों!',
  },
  जैतुन: {
    word: 'जैतुन',
    parts: ['जै', 'तुन'],
    meaning: 'जैतून का फल और तेल',
    audioKey: 'hindi_wb_jaitun',
    speech: 'जै, तुन, जैतून! जैतून का तेल सेहत के लिए अच्छा होता है. शाबाश बच्चों!',
  },
  जैकेट: {
    word: 'जैकेट',
    parts: ['जै', 'केट'],
    meaning: 'सर्दी में पहनने की जैकेट',
    audioKey: 'hindi_wb_jacket',
    speech: 'जै, केट, जैकेट! सर्दियों में ठंड से बचने के लिए जैकेट पहनते हैं. शाबाश बच्चों!',
  },
  जैबुन: {
    word: 'जैबुन',
    parts: ['जै', 'बुन'],
    meaning: 'एक नाम / जैबुन',
    audioKey: 'hindi_wb_jaibun',
    speech: 'जै, बुन, जैबुन! शाबाश बच्चों!',
  },

  // Level 10 (O ki Matra words: right box first + left column tile)
  ओस: {
    word: 'ओस',
    parts: ['ओ', 'स'],
    meaning: 'सुबह घास पर पड़ी ओस की बूँदें',
    audioKey: 'hindi_wb_os',
    speech: 'ओ, स, ओस! सुबह-सुबह हरी घास पर ओस की बूँदें चमकती हैं. शाबाश बच्चों!',
  },
  ओला: {
    word: 'ओला',
    parts: ['ओ', 'ला'],
    meaning: 'बर्फ का ओला',
    audioKey: 'hindi_wb_ola',
    speech: 'ओ, ला, ओला! बारिश के साथ कभी-कभी आसमान से ओले गिरते हैं. शाबाश बच्चों!',
  },
  ओढनि: {
    word: 'ओढनि',
    parts: ['ओ', 'ढनि'],
    meaning: 'रंगीन ओढ़नी / दुपट्टा',
    audioKey: 'hindi_wb_odhni',
    speech: 'ओ, ढनि, ओढ़नी! शाबाश बच्चों!',
  },
  ओखली: {
    word: 'ओखली',
    parts: ['ओ', 'खली'],
    meaning: 'अनाज कूटने की ओखली',
    audioKey: 'hindi_wb_okhli',
    speech: 'ओ, खली, ओखली! ओखली में मसाला या अनाज कूटते हैं. शाबाश बच्चों!',
  },
  मोती: {
    word: 'मोती',
    parts: ['मो', 'ती'],
    meaning: 'सफेद चमकदार मोती',
    audioKey: 'hindi_wb_moti',
    speech: 'मो, ती, मोती! समुद्र की सीप में सुंदर मोती मिलता है. शाबाश बच्चों!',
  },
  मोनु: {
    word: 'मोनु',
    parts: ['मो', 'नु'],
    meaning: 'एक प्यारा नाम मोनू',
    audioKey: 'hindi_wb_monu',
    speech: 'मो, नु, मोनू! शाबाश बच्चों!',
  },
  मोहन: {
    word: 'मोहन',
    parts: ['मो', 'हन'],
    meaning: 'श्री कृष्ण / एक नाम मोहन',
    audioKey: 'hindi_wb_mohan',
    speech: 'मो, हन, मोहन! शाबाश बच्चों!',
  },
  मोदक: {
    word: 'मोदक',
    parts: ['मो', 'दक'],
    meaning: 'गणेश जी का प्रिय मीठा मोदक',
    audioKey: 'hindi_wb_modak',
    speech: 'मो, दक, मोदक! मोदक गणेश जी का सबसे प्रिय लड्डू है. शाबाश बच्चों!',
  },
  जोडा: {
    word: 'जोडा',
    parts: ['जो', 'डा'],
    meaning: 'दो चीज़ों का जोड़ा',
    audioKey: 'hindi_wb_joda',
    speech: 'जो, डा, जोड़ा! जूतों का एक जोड़ा. शाबाश बच्चों!',
  },
  जोकर: {
    word: 'जोकर',
    parts: ['जो', 'कर'],
    meaning: 'सर्कस में हँसाने वाला जोकर',
    audioKey: 'hindi_wb_joker',
    speech: 'जो, कर, जोकर! जोकर सर्कस में सबको खूब हँसाता है. शाबाश बच्चों!',
  },
  जोतना: {
    word: 'जोतना',
    parts: ['जो', 'तना'],
    meaning: 'हल से खेत जोतना',
    audioKey: 'hindi_wb_jotna',
    speech: 'जो, तना, जोतना! किसान हल से खेत जोतता है. शाबाश बच्चों!',
  },
  जोखिम: {
    word: 'जोखिम',
    parts: ['जो', 'खिम'],
    meaning: 'खतरा / जोखिम',
    audioKey: 'hindi_wb_jokhim',
    speech: 'जो, खिम, जोखिम! हमें हमेशा सावधानी रखनी चाहिए और जोखिम से बचना चाहिए. शाबाश बच्चों!',
  },
  पोखर: {
    word: 'पोखर',
    parts: ['पो', 'खर'],
    meaning: 'छोटा तालाब / पोखर',
    audioKey: 'hindi_wb_pokhar',
    speech: 'पो, खर, पोखर! गाँव के पास पानी से भरा छोटा पोखर है. शाबाश बच्चों!',
  },
  पोषण: {
    word: 'पोषण',
    parts: ['पो', 'षण'],
    meaning: 'अच्छे भोजन से मिलने वाला पोषण',
    audioKey: 'hindi_wb_poshan',
    speech: 'पो, षण, पोषण! दूध, फल और हरी सब्ज़ियों से शरीर को अच्छा पोषण मिलता है. शाबाश बच्चों!',
  },
  पोशाक: {
    word: 'पोशाक',
    parts: ['पो', 'शाक'],
    meaning: 'सुंदर कपड़े / पोशाक',
    audioKey: 'hindi_wb_poshak',
    speech: 'पो, शाक, पोशाक! त्योहार पर सब नई और सुंदर पोशाक पहनते हैं. शाबाश बच्चों!',
  },
  पोटली: {
    word: 'पोटली',
    parts: ['पो', 'टली'],
    meaning: 'कपड़े की छोटी पोटली',
    audioKey: 'hindi_wb_potli',
    speech: 'पो, टली, पोटली! कपड़े में सामान बाँधकर पोटली बनाते हैं. शाबाश बच्चों!',
  },

  // Level 11 (Au ki Matra words: right box first + left column tile)
  कौआ: {
    word: 'कौआ',
    parts: ['कौ', 'आ'],
    meaning: 'काला पक्षी कौआ',
    audioKey: 'hindi_wb_kaua',
    speech: 'कौ, आ, कौआ! कौआ काँव-काँव बोलता है. शाबाश बच्चों!',
  },
  कौतुक: {
    word: 'कौतुक',
    parts: ['कौ', 'तुक'],
    meaning: 'अचरज / मज़ेदार खेल',
    audioKey: 'hindi_wb_kautuk',
    speech: 'कौ, तुक, कौतुक! कौतुक मतलब अचरज या मज़ेदार खेल. शाबाश बच्चों!',
  },
  कौशल: {
    word: 'कौशल',
    parts: ['कौ', 'शल'],
    meaning: 'हुनर / निपुणता / कौशल',
    audioKey: 'hindi_wb_kaushal',
    speech: 'कौ, शल, कौशल! सीखने और काम करने का हुनर कौशल कहलाता है. शाबाश बच्चों!',
  },
  कौमुदी: {
    word: 'कौमुदी',
    parts: ['कौ', 'मुदी'],
    meaning: 'चाँद की चाँदनी',
    audioKey: 'hindi_wb_kaumudi',
    speech: 'कौ, मुदी, कौमुदी! कौमुदी मतलब चाँद की सुंदर चाँदनी. शाबाश बच्चों!',
  },
  बौना: {
    word: 'बौना',
    parts: ['बौ', 'ना'],
    meaning: 'छोटे कद का व्यक्ति / पौधा',
    audioKey: 'hindi_wb_bauna',
    speech: 'बौ, ना, बौना! शाबाश बच्चों!',
  },
  बौराहा: {
    word: 'बौराहा',
    parts: ['बौ', 'राहा'],
    meaning: 'अत्यधिक उत्साहित / बौराया हुआ',
    audioKey: 'hindi_wb_bauraha',
    speech: 'बौ, राहा, बौराहा! शाबाश बच्चों!',
  },
  बौछार: {
    word: 'बौछार',
    parts: ['बौ', 'छार'],
    meaning: 'बारिश की हल्की फुहार',
    audioKey: 'hindi_wb_bauchhar',
    speech: 'बौ, छार, बौछार! बारिश की ठंडी बौछार बहुत अच्छी लगती है. शाबाश बच्चों!',
  },
  बौध: {
    word: 'बौध',
    parts: ['बौ', 'ध'],
    meaning: 'बौद्ध धर्म / ज्ञान से जुड़ा',
    audioKey: 'hindi_wb_baudh',
    speech: 'बौ, ध, बौध! शाबाश बच्चों!',
  },
  सौगात: {
    word: 'सौगात',
    parts: ['सौ', 'गात'],
    meaning: 'सुंदर उपहार / तोहफ़ा',
    audioKey: 'hindi_wb_saugat',
    speech: 'सौ, गात, सौगात! सौगात मतलब प्यार भरा उपहार. शाबाश बच्चों!',
  },
  सौपना: {
    word: 'सौपना',
    parts: ['सौ', 'पना'],
    meaning: 'जिम्मेदारी से दे देना',
    audioKey: 'hindi_wb_saupna',
    speech: 'सौ, पना, सौंपना! किसी को कोई काम जिम्मेदारी से सौंपना. शाबाश बच्चों!',
  },
  सौतेला: {
    word: 'सौतेला',
    parts: ['सौ', 'तेला'],
    meaning: 'सौतेला भाई या रिश्ता',
    audioKey: 'hindi_wb_sautela',
    speech: 'सौ, तेला, सौतेला! शाबाश बच्चों!',
  },
  सौदा: {
    word: 'सौदा',
    parts: ['सौ', 'दा'],
    meaning: 'बाज़ार से सामान खरीदना',
    audioKey: 'hindi_wb_sauda',
    speech: 'सौ, दा, सौदा! दुकान से सामान खरीदना सौदा कहलाता है. शाबाश बच्चों!',
  },
  मौका: {
    word: 'मौका',
    parts: ['मौ', 'का'],
    meaning: 'अवसर / सही समय',
    audioKey: 'hindi_wb_mauka',
    speech: 'मौ, का, मौका! हमें हर अच्छे काम का मौका पकड़ना चाहिए. शाबाश बच्चों!',
  },
  मौलाना: {
    word: 'मौलाना',
    parts: ['मौ', 'लाना'],
    meaning: 'विद्वान / आदरणीय गुरु',
    audioKey: 'hindi_wb_maulana',
    speech: 'मौ, लाना, मौलाना! शाबाश बच्चों!',
  },
  मौजूद: {
    word: 'मौजूद',
    parts: ['मौ', 'जूद'],
    meaning: 'उपस्थित / हाज़िर',
    audioKey: 'hindi_wb_maujud',
    speech: 'मौ, जूद, मौजूद! आज कक्षा में सभी बच्चे मौजूद हैं. शाबाश बच्चों!',
  },
  मौखिक: {
    word: 'मौखिक',
    parts: ['मौ', 'खिक'],
    meaning: 'मुँह से बोलकर किया गया',
    audioKey: 'hindi_wb_maukhik',
    speech: 'मौ, खिक, मौखिक! बिना लिखे बोलकर उत्तर देना मौखिक कहलाता है. शाबाश बच्चों!',
  },

  // Level 12 (An ki Matra / Anusvara words: right box first + left column tile)
  अंगुर: {
    word: 'अंगुर',
    parts: ['अं', 'गुर'],
    meaning: 'रसीला हरा और मीठा अंगूर',
    audioKey: 'hindi_wb_angur',
    speech: 'अं, गुर, अंगूर! खट्टे-मीठे अंगूर खाने में बहुत स्वादिष्ट होते हैं. शाबाश बच्चों!',
  },
  अंजीर: {
    word: 'अंजीर',
    parts: ['अं', 'जीर'],
    meaning: 'पौष्टिक सूखा मेवा अंजीर',
    audioKey: 'hindi_wb_anjeer',
    speech: 'अं, जीर, अंजीर! अंजीर सेहत के लिए बहुत फायदेमंद फल है. शाबाश बच्चों!',
  },
  अंधेरा: {
    word: 'अंधेरा',
    parts: ['अं', 'धेरा'],
    meaning: 'रात का अंधेरा / तम',
    audioKey: 'hindi_wb_andhera',
    speech: 'अं, धेरा, अंधेरा! सूरज ढलने के बाद अंधेरा हो जाता है. शाबाश बच्चों!',
  },
  अंगूठी: {
    word: 'अंगूठी',
    parts: ['अं', 'गूठी'],
    meaning: 'उँगली में पहनने की अंगूठी',
    audioKey: 'hindi_wb_anguthi',
    speech: 'अं, गूठी, अंगूठी! उँगली में चमकती हुई अंगूठी पहनते हैं. शाबाश बच्चों!',
  },
  मंगल: {
    word: 'मंगल',
    parts: ['मं', 'गल'],
    meaning: 'मंगलवार / शुभ और कल्याणकारी',
    audioKey: 'hindi_wb_mangal',
    speech: 'मं, गल, मंगल! मंगल मतलब शुभ और मंगलवार का दिन. शाबाश बच्चों!',
  },
  मंदिर: {
    word: 'मंदिर',
    parts: ['मं', 'दिर'],
    meaning: 'पूजा करने का पवित्र मंदिर',
    audioKey: 'hindi_wb_mandir',
    speech: 'मं, दिर, मंदिर! मंदिर में भगवान की पूजा और आरती होती है. शाबाश बच्चों!',
  },
  मंजन: {
    word: 'मंजन',
    parts: ['मं', 'जन'],
    meaning: 'दाँत साफ करने का मंजन',
    audioKey: 'hindi_wb_manjan',
    speech: 'मं, जन, मंजन! रोज़ सुबह दाँतों पर मंजन करना चाहिए. शाबाश बच्चों!',
  },
  मंजिल: {
    word: 'मंजिल',
    parts: ['मं', 'जिल'],
    meaning: 'लक्ष्य / घर की मंजिल',
    audioKey: 'hindi_wb_manzil',
    speech: 'मं, जिल, मंजिल! मेहनत करने वालों को अपनी मंजिल ज़रूर मिलती है. शाबाश बच्चों!',
  },
  पंछी: {
    word: 'पंछी',
    parts: ['पं', 'छी'],
    meaning: 'आसमान में उड़ने वाले पक्षी',
    audioKey: 'hindi_wb_panchhi',
    speech: 'पं, छी, पंछी! नीले आसमान में पंछी उड़ते हैं. शाबाश बच्चों!',
  },
  पंखा: {
    word: 'पंखा',
    parts: ['पं', 'खा'],
    meaning: 'ठंडी हवा देने वाला पंखा',
    audioKey: 'hindi_wb_pankha',
    speech: 'पं, खा, पंखा! गर्मी में पंखा हमें ठंडी हवा देता है. शाबाश बच्चों!',
  },
  पंजर: {
    word: 'पंजर',
    parts: ['पं', 'जर'],
    meaning: 'हड्डियों का ढाँचा / पिंजर',
    audioKey: 'hindi_wb_panjar',
    speech: 'पं, जर, पंजर! शाबाश बच्चों!',
  },
  पंकज: {
    word: 'पंकज',
    parts: ['पं', 'कज'],
    meaning: 'कमल का सुंदर फूल / पंकज',
    audioKey: 'hindi_wb_pankaj',
    speech: 'पं, कज, पंकज! पंकज का मतलब कमल का फूल होता है. शाबाश बच्चों!',
  },
  अंक: {
    word: 'अंक',
    parts: ['अं', 'क'],
    meaning: 'गिनती के नंबर / अंक',
    audioKey: 'hindi_wb_ank',
    speech: 'अं, क, अंक! एक, दो, तीन गिनती के अंक हैं. शाबाश बच्चों!',
  },
  अंकुर: {
    word: 'अंकुर',
    parts: ['अं', 'कुर'],
    meaning: 'बीज से निकलता छोटा पौधा',
    audioKey: 'hindi_wb_ankur',
    speech: 'अं, कुर, अंकुर! मिट्टी में बीज बोने पर छोटा-सा अंकुर फूटता है. शाबाश बच्चों!',
  },
  अंग: {
    word: 'अंग',
    parts: ['अं', 'ग'],
    meaning: 'शरीर के भाग / अंग',
    audioKey: 'hindi_wb_ang',
    speech: 'अं, ग, अंग! हाथ, पैर, आँख, कान हमारे शरीर के अंग हैं. शाबाश बच्चों!',
  },
  अंडा: {
    word: 'अंडा',
    parts: ['अं', 'डा'],
    meaning: 'सफेद गोल अंडा',
    audioKey: 'hindi_wb_anda',
    speech: 'अं, डा, अंडा! चिड़िया घोंसले में अंडा देती है. शाबाश बच्चों!',
  },

  // Level 13 (Ah ki Matra / Visarga words: left + right)
  अतः: {
    word: 'अतः',
    parts: ['अ', 'तः'],
    meaning: 'इसलिए / इस कारण',
    audioKey: 'hindi_wb_atah',
    speech: 'अ, तः, अतः! अतः मतलब इसलिए. शाबाश बच्चों!',
  },
  प्रातः: {
    word: 'प्रातः',
    parts: ['प्रा', 'तः'],
    meaning: 'सुबह / भोर का समय',
    audioKey: 'hindi_wb_pratah',
    speech: 'प्रा, तः, प्रातः! हमें प्रातः जल्दी उठना चाहिए. शाबाश बच्चों!',
  },
  स्वतः: {
    word: 'स्वतः',
    parts: ['स्व', 'तः'],
    meaning: 'अपने आप / स्वयं',
    audioKey: 'hindi_wb_swatah',
    speech: 'स्व, तः, स्वतः! स्वतः मतलब अपने आप. शाबाश बच्चों!',
  },
  अंततः: {
    word: 'अंततः',
    parts: ['अंत', 'तः'],
    meaning: 'आखिर में / अंत में',
    audioKey: 'hindi_wb_antatah',
    speech: 'अंत, तः, अंततः! अंततः मतलब आखिर में. शाबाश बच्चों!',
  },
  फलतः: {
    word: 'फलतः',
    parts: ['फल', 'तः'],
    meaning: 'परिणामस्वरूप / नतीजतन',
    audioKey: 'hindi_wb_faltah',
    speech: 'फल, तः, फलतः! अच्छी मेहनत का परिणाम फलतः सफलता होता है. शाबाश बच्चों!',
  },
  मुलतः: {
    word: 'मुलतः',
    parts: ['मुल', 'तः'],
    meaning: 'असल में / मूल रूप से',
    audioKey: 'hindi_wb_multah',
    speech: 'मुल, तः, मूलतः! शाबाश बच्चों!',
  },
  विशेषतः: {
    word: 'विशेषतः',
    parts: ['विशेष', 'तः'],
    meaning: 'खास तौर पर',
    audioKey: 'hindi_wb_visheshtah',
    speech: 'विशेष, तः, विशेषतः! विशेषतः मतलब खास तौर पर. शाबाश बच्चों!',
  },
  मुख्यतः: {
    word: 'मुख्यतः',
    parts: ['मुख्य', 'तः'],
    meaning: 'मुख्य रूप से',
    audioKey: 'hindi_wb_mukhyatah',
    speech: 'मुख्य, तः, मुख्यतः! मुख्यतः मतलब मुख्य रूप से. शाबाश बच्चों!',
  },
  नमः: {
    word: 'नमः',
    parts: ['न', 'मः'],
    meaning: 'प्रणाम / नमन',
    audioKey: 'hindi_wb_namah',
    speech: 'न, मः, नमः! नमः मतलब प्रणाम या नमस्कार. शाबाश बच्चों!',
  },
  रामः: {
    word: 'रामः',
    parts: ['रा', 'मः'],
    meaning: 'श्री राम',
    audioKey: 'hindi_wb_ramah',
    speech: 'रा, मः, रामः! शाबाश बच्चों!',
  },
  नमामः: {
    word: 'नमामः',
    parts: ['नमा', 'मः'],
    meaning: 'हम प्रणाम करते हैं',
    audioKey: 'hindi_wb_namamah',
    speech: 'नमा, मः, नमामः! हम सब मिलकर प्रणाम करते हैं. शाबाश बच्चों!',
  },
  श्यामः: {
    word: 'श्यामः',
    parts: ['श्या', 'मः'],
    meaning: 'श्री कृष्ण / श्याम',
    audioKey: 'hindi_wb_shyamah',
    speech: 'श्या, मः, श्यामः! शाबाश बच्चों!',
  },
  क्रमशः: {
    word: 'क्रमशः',
    parts: ['क्रम', 'शः'],
    meaning: 'एक के बाद एक / सिलसिलेवार',
    audioKey: 'hindi_wb_kramshah',
    speech: 'क्रम, शः, क्रमशः! क्रमशः मतलब एक के बाद एक. शाबाश बच्चों!',
  },
  कलशः: {
    word: 'कलशः',
    parts: ['कल', 'शः'],
    meaning: 'पूजा का मंगल कलश',
    audioKey: 'hindi_wb_kalashah',
    speech: 'कल, शः, कलशः! शाबाश बच्चों!',
  },
  गणेशः: {
    word: 'गणेशः',
    parts: ['गणे', 'शः'],
    meaning: 'श्री गणेश जी',
    audioKey: 'hindi_wb_ganeshah',
    speech: 'गणे, शः, गणेशः! शाबाश बच्चों!',
  },
  महेशः: {
    word: 'महेशः',
    parts: ['महे', 'शः'],
    meaning: 'भगवान शिव / महेश',
    audioKey: 'hindi_wb_maheshah',
    speech: 'महे, शः, महेशः! शाबाश बच्चों!',
  },
};
