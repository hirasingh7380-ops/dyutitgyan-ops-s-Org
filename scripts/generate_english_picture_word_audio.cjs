const fs = require('fs');
const path = require('path');
const https = require('https');

const AUDIO_DIR = path.join(process.cwd(), 'public/audio');
if (!fs.existsSync(AUDIO_DIR)) {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

const ITEMS = [
  { letter: 'a', text: 'ए फॉर एप्पल माने सेब! शाबाश!' },
  { letter: 'b', text: 'बी फॉर बॉल माने गेंद! शाबाश!' },
  { letter: 'c', text: 'सी फॉर कैट माने बिल्ली! शाबाश!' },
  { letter: 'd', text: 'डी फॉर डॉग माने कुत्ता! शाबाश!' },
  { letter: 'e', text: 'ई फॉर एलिफेंट माने हाथी! शाबाश!' },
  { letter: 'f', text: 'एफ़ फॉर फिश माने मछली! शाबाश!' },
  { letter: 'g', text: 'जी फॉर ग्रेप्स माने अंगूर! शाबाश!' },
  { letter: 'h', text: 'एच फॉर हैट माने टोपी! शाबाश!' },
  { letter: 'i', text: 'आई फॉर आइसक्रीम माने आइसक्रीम! शाबाश!' },
  { letter: 'j', text: 'जे फॉर जग माने जग! शाबाश!' },
  { letter: 'k', text: 'के फॉर काइट माने पतंग! शाबाश!' },
  { letter: 'l', text: 'एल फॉर लायन माने शेर! शाबाश!' },
  { letter: 'm', text: 'एम फॉर मैंगो माने आम! शाबाश!' },
  { letter: 'n', text: 'एन फॉर नेस्ट माने घोंसला! शाबाश!' },
  { letter: 'o', text: 'ओ फॉर ऑरेंज माने संतरा! शाबाश!' },
  { letter: 'p', text: 'पी फॉर पैरट माने तोता! शाबाश!' },
  { letter: 'q', text: 'क्यू फॉर क्वीन माने रानी! शाबाश!' },
  { letter: 'r', text: 'आर फॉर रोज़ माने गुलाब! शाबाश!' },
  { letter: 's', text: 'एस फॉर सन माने सूरज! शाबाश!' },
  { letter: 't', text: 'टी फॉर टाइगर माने बाघ! शाबाश!' },
  { letter: 'u', text: 'यू फॉर अम्ब्रेला माने छाता! शाबाश!' },
  { letter: 'v', text: 'वी फॉर वैन माने गाड़ी! शाबाश!' },
  { letter: 'w', text: 'डब्ल्यू फॉर वॉच माने घड़ी! शाबाश!' },
  { letter: 'x', text: 'एक्स फॉर ज़ायलोफ़ोन माने जलतरंग! शाबाश!' },
  { letter: 'y', text: 'वाई फॉर याक माने पहाड़ी बैल! शाबाश!' },
  { letter: 'z', text: 'ज़ेड फॉर ज़ेबरा माने ज़ेबरा! शाबाश!' },
];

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
  for (let i = 0; i < ITEMS.length; i += 5) {
    const batch = ITEMS.slice(i, i + 5);
    const results = await Promise.all(
      batch.map((item) => fetchTTS(item.text, `word_pic_${item.letter}.mp3`))
    );
    okCount += results.filter(Boolean).length;
    await new Promise((r) => setTimeout(r, 80));
  }
  console.log(`Generated ${okCount}/${ITEMS.length} A-Z Picture Word MP3 files.`);
}

main().catch(console.error);
