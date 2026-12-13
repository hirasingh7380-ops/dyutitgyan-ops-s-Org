const fs = require('fs');
const path = require('path');
const https = require('https');

const AUDIO_DIR = path.join(process.cwd(), 'public/audio');
if (!fs.existsSync(AUDIO_DIR)) {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

const ONES = {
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
};

const TENS = {
  2: 'ट्वेंटी',
  3: 'थर्टी',
  4: 'फोर्टी',
  5: 'फिफ्टी',
  6: 'सिक्स्टी',
  7: 'सेवेंटी',
  8: 'एटी',
  9: 'नाइंटी',
};

const MULTIPLIER_ZAA = {
  1: 'वनज़ा',
  2: 'टूज़ा',
  3: 'थ्रीज़ा',
  4: 'फोरज़ा',
  5: 'फाइवज़ा',
  6: 'सिक्सज़ा',
  7: 'सेवनज़ा',
  8: 'एटज़ा',
  9: 'नाइनज़ा',
  10: 'टेनज़ा',
};

function numToPhoneticEn(n) {
  if (n < 20) return ONES[n];
  if (n === 100) return 'वन हंड्रेड';
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o === 0 ? TENS[t] : `${TENS[t]} ${ONES[o]}`;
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
  const tasks = [];
  for (let a = 1; a <= 10; a++) {
    for (let b = 1; b <= 10; b++) {
      const prod = a * b;
      const text = `${ONES[a]} ${MULTIPLIER_ZAA[b]} ${numToPhoneticEn(prod)}!`;
      tasks.push({ key: `math_table_${a}_${b}`, text });
    }
  }

  let okCount = 0;
  // Run in batches of 5 to be fast yet gentle on rate limits
  for (let i = 0; i < tasks.length; i += 5) {
    const batch = tasks.slice(i, i + 5);
    const results = await Promise.all(
      batch.map((item) => fetchTTS(item.text, `${item.key}.mp3`))
    );
    okCount += results.filter(Boolean).length;
    await new Promise((r) => setTimeout(r, 80));
  }
  console.log(`Generated ${okCount}/${tasks.length} Math Table MP3 files.`);
}

main().catch(console.error);
