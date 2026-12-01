import { FillBlankLevel } from '../types';

function createFiveLetterLevel(
  levelNumber: number,
  letters: [string, string, string, string, string]
): FillBlankLevel {
  const [l0, l1, l2, l3, l4] = letters;
  const p = `hl${levelNumber}`;
  return {
    levelNumber,
    leftOptions: [l0, l1, l2, l3],
    rightOptions: [l4, l1, l4, l3],
    rows: [
      {
        id: `${p}-r1`,
        slots: [
          { id: `${p}-r1-s1`, targetLetter: l0, filledLetter: l0, isPreFilled: true },
          { id: `${p}-r1-s2`, targetLetter: l1, filledLetter: null, isPreFilled: false },
          { id: `${p}-r1-s3`, targetLetter: l2, filledLetter: l2, isPreFilled: true },
          { id: `${p}-r1-s4`, targetLetter: l3, filledLetter: null, isPreFilled: false },
          { id: `${p}-r1-s5`, targetLetter: l4, filledLetter: l4, isPreFilled: true },
        ],
      },
      {
        id: `${p}-r2`,
        slots: [
          { id: `${p}-r2-s1`, targetLetter: l0, filledLetter: null, isPreFilled: false },
          { id: `${p}-r2-s2`, targetLetter: l1, filledLetter: l1, isPreFilled: true },
          { id: `${p}-r2-s3`, targetLetter: l2, filledLetter: null, isPreFilled: false },
          { id: `${p}-r2-s4`, targetLetter: l3, filledLetter: l3, isPreFilled: true },
          { id: `${p}-r2-s5`, targetLetter: l4, filledLetter: null, isPreFilled: false },
        ],
      },
      {
        id: `${p}-r3`,
        slots: [
          { id: `${p}-r3-s1`, targetLetter: l0, filledLetter: l0, isPreFilled: true },
          { id: `${p}-r3-s2`, targetLetter: l1, filledLetter: null, isPreFilled: false },
          { id: `${p}-r3-s3`, targetLetter: l2, filledLetter: l2, isPreFilled: true },
          { id: `${p}-r3-s4`, targetLetter: l3, filledLetter: null, isPreFilled: false },
          { id: `${p}-r3-s5`, targetLetter: l4, filledLetter: null, isPreFilled: false },
        ],
      },
    ],
  };
}

export const HINDI_FILL_BLANK_LEVELS: FillBlankLevel[] = [
  createFiveLetterLevel(1, ['अ', 'आ', 'इ', 'ई', 'उ']),
  createFiveLetterLevel(2, ['ऊ', 'ऋ', 'ए', 'ऐ', 'ओ']),
  createFiveLetterLevel(3, ['ऐ', 'ओ', 'औ', 'अं', 'अः']),
  createFiveLetterLevel(4, ['क', 'ख', 'ग', 'घ', 'ङ']),
  createFiveLetterLevel(5, ['च', 'छ', 'ज', 'झ', 'ञ']),
  createFiveLetterLevel(6, ['ट', 'ठ', 'ड', 'ढ', 'ण']),
  createFiveLetterLevel(7, ['त', 'थ', 'द', 'ध', 'न']),
  createFiveLetterLevel(8, ['प', 'फ', 'ब', 'भ', 'म']),
  createFiveLetterLevel(9, ['य', 'र', 'ल', 'व', 'श']),
  createFiveLetterLevel(10, ['ष', 'स', 'ह', 'क्ष', 'त्र']),
];
