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
  21: 'इक्कीस',
  22: 'बाईस',
  24: 'चौबीस',
  26: 'छब्बीस',
  27: 'सत्ताईस',
  28: 'अट्ठाइस',
  30: 'तीस',
  32: 'बत्तीस',
  34: 'चौंतीस',
  36: 'छत्तीस',
  40: 'चालीस',
};

const MUL_EQUATIONS = [
  [1, 1], [2, 2], [1, 3], [5, 1], [3, 2], [7, 1], [2, 4], [3, 3], [5, 2],
  [4, 1], [2, 3], [4, 2], [2, 5], [1, 11], [3, 4], [7, 2], [5, 3],
  [2, 6], [3, 5], [4, 4], [6, 3], [4, 5],
  [11, 1], [6, 2], [13, 1], [8, 2], [17, 1], [9, 2], [10, 2],
];

const DIV_EQUATIONS = [
  [4, 2], [6, 2], [8, 2], [10, 2], [12, 2], [14, 2], [16, 2], [18, 2], [20, 2],
  [6, 3], [9, 3], [12, 3], [15, 3], [18, 3], [21, 3], [24, 3], [27, 3], [30, 3],
  [8, 4], [12, 4], [16, 4], [20, 4], [24, 4], [28, 4], [32, 4], [36, 4], [40, 4],
  [22, 2], [24, 2], [26, 2], [28, 2], [30, 2], [32, 2], [34, 2], [36, 2], [40, 2],
];

const PHRASES = {
  math_mul_wrong: 'ओहो! यह सही गुणा नहीं है, फिर से कोशिश करो बच्चों!',
  math_mul_victory: 'अरे वाह बच्चों! आपने सभी गुणा बिल्कुल सही बना दिए! बहुत-बहुत शाबाश!',
  math_div_wrong: 'ओहो! यह सही भाग नहीं है, फिर से कोशिश करो बच्चों!',
  math_div_victory: 'अरे वाह बच्चों! आपने सभी भाग बिल्कुल सही बना दिए! बहुत-बहुत शाबाश!',
};

for (const [a, b] of MUL_EQUATIONS) {
  const prod = a * b;
  PHRASES[`math_mul_${a}_${b}`] = `${HINDI_NUM[a]} गुणा ${HINDI_NUM[b]}, ${HINDI_NUM[prod]}! बिल्कुल सही, शाबाश!`;
}

for (const [a, b] of DIV_EQUATIONS) {
  const quot = a / b;
  PHRASES[`math_div_${a}_${b}`] = `${HINDI_NUM[a]} भाग ${HINDI_NUM[b]}, ${HINDI_NUM[quot]}! बिल्कुल सही, शाबाश!`;
}

function fetchTTS(text, filename) {
  return new Promise((resolve) => {
    const filePath = path.join(AUDIO_DIR, filename);
    if (fs.existsSync(filePath) && fs.statSync(filePath).size > 200) {
      return resolve(true);
    }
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
    await new Promise((r) => setTimeout(r, 60));
  }
  console.log(`Generated ${okCount}/${Object.keys(PHRASES).length} Math Multiply & Division MP3 files.`);
}

main().catch(console.error);
