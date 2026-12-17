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
  13: 'तेरह',
  14: 'चौदह',
  15: 'पंद्रह',
  16: 'सोलह',
  17: 'सत्रह',
  18: 'अठारह',
  19: 'उन्नीस',
  20: 'बीस',
};

const EN_NUM = {
  0: 'ज़ीरो',
  1: 'वन',
  2: 'टू',
  3: 'थ्री',
  4: 'फोर',
  5: 'फाइव',
  6: 'सिक्स',
  7: 'सेवन',
  8: 'एट',
  9: 'नाइन',
  10: 'टेन',
  11: 'इलेवन',
  12: 'ट्वेल्व',
  13: 'थर्टीन',
  14: 'फोर्टीन',
  15: 'फिफ्टीन',
  16: 'सिक्स्टीन',
  17: 'सेवेंटीन',
  18: 'एटीन',
  19: 'नाइनटीन',
  20: 'ट्वेंटी',
};

const ADD_L4 = [
  [8, 3], [7, 5], [6, 7],
  [9, 5], [8, 7], [9, 7],
  [9, 8], [10, 9], [10, 10],
];

const SUB_L4 = [
  [15, 4], [18, 6], [19, 6],
  [20, 6], [19, 4], [20, 4],
  [20, 3], [20, 1], [20, 0],
];

const PHRASES = {};

for (const [a, b] of ADD_L4) {
  const sum = a + b;
  PHRASES[`math_add_${a}_${b}`] = `${EN_NUM[a]} प्लस ${EN_NUM[b]} इज़ ईक्वल टू ${EN_NUM[sum]}! बिल्कुल सही, शाबाश!`;
}

for (const [a, b] of SUB_L4) {
  const diff = a - b;
  PHRASES[`math_sub_${a}_${b}`] = `${HINDI_NUM[a]} में से ${HINDI_NUM[b]} घटाएं, ${HINDI_NUM[diff]}! बिल्कुल सही, शाबाश!`;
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
  console.log(`Generated ${okCount}/${Object.keys(PHRASES).length} Math L4 (11-20) MP3 files.`);
}

main().catch(console.error);
