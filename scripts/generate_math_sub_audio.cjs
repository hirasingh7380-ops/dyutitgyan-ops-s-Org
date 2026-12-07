const fs = require('fs');
const path = require('path');
const https = require('https');

const AUDIO_DIR = path.join(process.cwd(), 'public/audio');
if (!fs.existsSync(AUDIO_DIR)) {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

const HINDI_NUM = {
  0: 'शून्य',
  1: 'एक',
  2: 'दो',
  3: 'तीन',
  4: 'चार',
  5: 'पाँच',
  6: 'छह',
  7: 'सात',
  8: 'आठ',
  9: 'नौ',
  10: 'दस',
  11: 'ग्यारह',
  12: 'बारह',
};

const SUB_EQUATIONS = [
  // Level 1
  [7, 2], [9, 2], [10, 2],
  [6, 2], [10, 1], [5, 3],
  [8, 5], [9, 3], [4, 3],
  // Level 2
  [8, 3], [10, 0], [7, 4],
  [9, 5], [6, 4], [10, 3],
  [8, 7], [9, 1], [10, 4],
  // Level 3
  [10, 5], [12, 2], [8, 2],
  [7, 5], [9, 6], [10, 6],
  [8, 1], [10, 9],
];

const PHRASES = {
  math_sub_wrong: 'ओहो! यह सही घटाव नहीं है, फिर से कोशिश करो बच्चों!',
  math_sub_victory: 'अरे वाह बच्चों! आपने सभी घटाव बिल्कुल सही बना दिए! बहुत-बहुत शाबाश!',
};

for (const [a, b] of SUB_EQUATIONS) {
  const diff = a - b;
  const key = `math_sub_${a}_${b}`;
  PHRASES[key] = `${HINDI_NUM[a]} में से ${HINDI_NUM[b]} घटाएं, ${HINDI_NUM[diff]}! बिल्कुल सही, शाबाश!`;
}

function fetchTTS(text, filename) {
  return new Promise((resolve) => {
    const filePath = path.join(AUDIO_DIR, filename);
    const url =
      'https://translate.google.com/translate_tts?ie=UTF-8&q=' +
      encodeURIComponent(text) +
      '&tl=hi&client=tw-ob';
    https
      .get(
        url,
        { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } },
        (res) => {
          if (res.statusCode !== 200) {
            return resolve(false);
          }
          const data = [];
          res.on('data', (chunk) => data.push(chunk));
          res.on('end', () => {
            try {
              const buf = Buffer.concat(data);
              if (buf.length < 200) return resolve(false);
              fs.writeFileSync(filePath, buf);
              resolve(true);
            } catch {
              resolve(false);
            }
          });
        }
      )
      .on('error', () => resolve(false));
  });
}

async function main() {
  let okCount = 0;
  for (const [key, text] of Object.entries(PHRASES)) {
    const filename = `${key}.mp3`;
    const ok = await fetchTTS(text, filename);
    if (ok) okCount++;
    console.log(`${filename}: ${ok ? 'OK' : 'FAILED'}`);
    await new Promise((r) => setTimeout(r, 80));
  }
  console.log(`Generated ${okCount}/${Object.keys(PHRASES).length} Math Subtraction MP3 files.`);
}

main().catch(console.error);
