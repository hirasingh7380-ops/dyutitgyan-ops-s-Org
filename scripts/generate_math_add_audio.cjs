const fs = require('fs');
const path = require('path');
const https = require('https');

const AUDIO_DIR = path.join(process.cwd(), 'public/audio');
if (!fs.existsSync(AUDIO_DIR)) {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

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

const EQUATIONS = [
  // Level 1 (exact user mockup)
  [3, 2], [4, 3], [3, 5],
  [2, 2], [6, 3], [1, 1],
  [2, 1], [4, 2], [6, 4],
  // Level 2
  [1, 0], [5, 2], [4, 4],
  [1, 2], [5, 4], [3, 3],
  [1, 4], [7, 3], [2, 0],
  // Level 3
  [8, 1], [1, 3], [5, 5],
  [2, 5], [6, 2], [2, 4],
];

const PHRASES = {
  math_add_wrong: 'ओहो! यह सही जोड़ नहीं है, फिर से कोशिश करो बच्चों!',
  math_add_victory: 'अरे वाह बच्चों! आपने सभी जोड़ बिल्कुल सही बना दिए! बहुत-बहुत शाबाश!',
};

for (const [a, b] of EQUATIONS) {
  const sum = a + b;
  const key = `math_add_${a}_${b}`;
  PHRASES[key] = `${EN_NUM[a]} प्लस ${EN_NUM[b]} इज़ ईक्वल टू ${EN_NUM[sum]}! बिल्कुल सही, शाबाश!`;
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
  console.log(`Generated ${okCount}/${Object.keys(PHRASES).length} Math Addition MP3 files.`);
}

main().catch(console.error);
