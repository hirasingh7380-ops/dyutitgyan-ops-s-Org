const fs = require('fs');
const path = require('path');
const https = require('https');

const AUDIO_DIR = path.join(process.cwd(), 'public/audio');
if (!fs.existsSync(AUDIO_DIR)) {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

const ITEMS = [
  // स्वर (अ - अः)
  { key: 'anar', text: 'अ से अनार! शाबाश!' },
  { key: 'aam', text: 'आ से आम! शाबाश!' },
  { key: 'imli', text: 'इ से इमली! शाबाश!' },
  { key: 'eekh', text: 'ई से ईख! शाबाश!' },
  { key: 'ullu', text: 'उ से उल्लू! शाबाश!' },
  { key: 'oon', text: 'ऊ से ऊन! शाबाश!' },
  { key: 'rishi', text: 'ऋ से ऋषि! शाबाश!' },
  { key: 'edi', text: 'ए से एड़ी! शाबाश!' },
  { key: 'ainak', text: 'ऐ से ऐनक! शाबाश!' },
  { key: 'okhli', text: 'ओ से ओखली! शाबाश!' },
  { key: 'aurat', text: 'औ से औरत! शाबाश!' },
  { key: 'angoor', text: 'अं से अंगूर! शाबाश!' },
  { key: 'pratah', text: 'अः से प्रातः! शाबाश!' },

  // व्यंजन (क - ज्ञ)
  { key: 'kabootar', text: 'क से कबूतर! शाबाश!' },
  { key: 'khargosh', text: 'ख से खरगोश! शाबाश!' },
  { key: 'gamla', text: 'ग से गमला! शाबाश!' },
  { key: 'ghadi', text: 'घ से घड़ी! शाबाश!' },
  { key: 'chammach', text: 'च से चम्मच! शाबाश!' },
  { key: 'chhatri', text: 'छ से छतरी! शाबाश!' },
  { key: 'jahaz', text: 'ज से जहाज! शाबाश!' },
  { key: 'jhanda', text: 'झ से झंडा! शाबाश!' },
  { key: 'tamatar', text: 'ट से टमाटर! शाबाश!' },
  { key: 'thatthera', text: 'ठ से ठठेरा! शाबाश!' },
  { key: 'damru', text: 'ड से डमरू! शाबाश!' },
  { key: 'dhakkan', text: 'ढ से ढक्कन! शाबाश!' },
  { key: 'tarbooj', text: 'त से तरबूज! शाबाश!' },
  { key: 'thermas', text: 'थ से थर्मस! शाबाश!' },
  { key: 'dawat', text: 'द से दवात! शाबाश!' },
  { key: 'dhanush', text: 'ध से धनुष! शाबाश!' },
  { key: 'nal', text: 'न से नल! शाबाश!' },
  { key: 'patang', text: 'प से पतंग! शाबाश!' },
  { key: 'phal', text: 'फ से फल! शाबाश!' },
  { key: 'battakh', text: 'ब से बत्तख! शाबाश!' },
  { key: 'bhalu', text: 'भ से भालू! शाबाश!' },
  { key: 'machhli', text: 'म से मछली! शाबाश!' },
  { key: 'yagya', text: 'य से यज्ञ! शाबाश!' },
  { key: 'rath', text: 'र से रथ! शाबाश!' },
  { key: 'lattoo', text: 'ल से लट्टू! शाबाश!' },
  { key: 'vak', text: 'व से वक! शाबाश!' },
  { key: 'shaljam', text: 'श से शलजम! शाबाश!' },
  { key: 'shatkon', text: 'ष से षट्कोण! शाबाश!' },
  { key: 'seb', text: 'स से सेब! शाबाश!' },
  { key: 'haathi', text: 'ह से हाथी! शाबाश!' },
  { key: 'kshatriya', text: 'क्ष से क्षत्रिय! शाबाश!' },
  { key: 'trishul', text: 'त्र से त्रिशूल! शाबाश!' },
  { key: 'gyani', text: 'ज्ञ से ज्ञानी! शाबाश!' },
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
      batch.map((item) => fetchTTS(item.text, `hindi_pic_${item.key}.mp3`))
    );
    okCount += results.filter(Boolean).length;
    await new Promise((r) => setTimeout(r, 80));
  }
  console.log(`Generated ${okCount}/${ITEMS.length} Hindi Picture Word MP3 files.`);
}

main().catch(console.error);
