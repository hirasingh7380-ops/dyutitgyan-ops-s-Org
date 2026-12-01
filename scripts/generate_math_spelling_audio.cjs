const fs = require('fs');
const path = require('path');
const https = require('https');

const AUDIO_DIR = path.join(process.cwd(), 'public/audio');
if (!fs.existsSync(AUDIO_DIR)) {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

const PHRASES = {
  math_spell_1: 'ओ, एन, ई. वन मीन्स एक! शाबाश बच्चों!',
  math_spell_2: 'टी, डब्ल्यू, ओ. टू मीन्स दो! शाबाश बच्चों!',
  math_spell_3: 'टी, एच, आर, ई, ई. थ्री मीन्स तीन! शाबाश बच्चों!',
  math_spell_4: 'एफ, ओ, यू, आर. फोर मीन्स चार! शाबाश बच्चों!',
  math_spell_5: 'एफ, आई, वी, ई. फाइव मीन्स पाँच! शाबाश बच्चों!',
  math_spell_6: 'एस, आई, एक्स. सिक्स मीन्स छह! शाबाश बच्चों!',
  math_spell_7: 'एस, ई, वी, ई, एन. सेवन मीन्स सात! शाबाश बच्चों!',
  math_spell_8: 'ई, आई, जी, एच, टी. एट मीन्स आठ! शाबाश बच्चों!',
  math_spell_9: 'एन, आई, एन, ई. नाइन मीन्स नौ! शाबाश बच्चों!',
  math_spell_10: 'टी, ई, एन. टेन मीन्स दस! शाबाश बच्चों!',
  math_spell_11: 'ई, एल, ई, वी, ई, एन. इलेवन मीन्स ग्यारह! शाबाश बच्चों!',
  math_spell_12: 'टी, डब्ल्यू, ई, एल, वी, ई. ट्वेल्व मीन्स बारह! शाबाश बच्चों!',
  math_spell_13: 'टी, एच, आई, आर, टी, ई, ई, एन. थर्टीन मीन्स तेरह! शाबाश बच्चों!',
  math_spell_14: 'एफ, ओ, यू, आर, टी, ई, ई, एन. फोर्टीन मीन्स चौदह! शाबाश बच्चों!',
  math_spell_15: 'एफ, आई, एफ, टी, ई, ई, एन. फिफ्टीन मीन्स पंद्रह! शाबाश बच्चों!',
  math_spell_16: 'एस, आई, एक्स, टी, ई, ई, एन. सिक्सटीन मीन्स सोलह! शाबाश बच्चों!',
  math_spell_17: 'एस, ई, वी, ई, एन, टी, ई, ई, एन. सेवेंटीन मीन्स सत्रह! शाबाश बच्चों!',
  math_spell_18: 'ई, आई, जी, एच, टी, ई, ई, एन. एटीन मीन्स अठारह! शाबाश बच्चों!',
  math_spell_19: 'एन, आई, एन, ई, टी, ई, ई, एन. नाइनटीन मीन्स उन्नीस! शाबाश बच्चों!',
  math_spell_20: 'टी, डब्ल्यू, ई, एन, टी, वाई. ट्वेंटी मीन्स बीस! शाबाश बच्चों!',
};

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
  console.log(`Generated ${okCount}/${Object.keys(PHRASES).length} Math Spelling MP3 files.`);
}

main().catch(console.error);
