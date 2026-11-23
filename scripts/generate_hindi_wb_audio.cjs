const fs = require('fs');
const path = require('path');
const https = require('https');

const AUDIO_DIR = path.join(process.cwd(), 'public/audio');
if (!fs.existsSync(AUDIO_DIR)) {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

const PHRASES = {
  hindi_wb_intro: 'बच्चों, बाईं ओर से अक्षर और दाईं ओर से अक्षर जोड़कर नया हिंदी शब्द बनाओ!',
  hindi_wb_victory: 'अरे वाह बच्चों! आपने सभी सोलह हिंदी शब्द बना दिए! बहुत-बहुत शाबाश!',
  // Level 1
  hindi_wb_nal: 'न, ल, नल! नल से पानी आता है. शाबाश बच्चों!',
  hindi_wb_hal: 'ह, ल, हल! किसान खेत में हल चलाता है. शाबाश बच्चों!',
  hindi_wb_kal: 'क, ल, कल! शाबाश बच्चों!',
  hindi_wb_chal: 'च, ल, चल! चलो आगे बढ़ें. शाबाश बच्चों!',
  hindi_wb_thag: 'ठ, ग, ठग! शाबाश बच्चों!',
  hindi_wb_jag: 'ज, ग, जग! जग में पानी रखते हैं. शाबाश बच्चों!',
  hindi_wb_khag: 'ख, ग, खग! खग मतलब चिड़िया. शाबाश बच्चों!',
  hindi_wb_pag: 'प, ग, पग! पग मतलब कदम. शाबाश बच्चों!',
  hindi_wb_dhan: 'ध, न, धन! शाबाश बच्चों!',
  hindi_wb_man: 'म, न, मन! मन लगाकर पढ़ाई करो. शाबाश बच्चों!',
  hindi_wb_jan: 'ज, न, जन! जन मतलब लोग. शाबाश बच्चों!',
  hindi_wb_tan: 'त, न, तन! तन मतलब शरीर. शाबाश बच्चों!',
  hindi_wb_nat: 'न, ट, नट! शाबाश बच्चों!',
  hindi_wb_khat: 'ख, ट, खट! शाबाश बच्चों!',
  hindi_wb_tat: 'त, ट, तट! तट मतलब नदी का किनारा. शाबाश बच्चों!',
  hindi_wb_vat: 'व, ट, वट! वट मतलब बरगद का पेड़. शाबाश बच्चों!',
  // Level 2
  hindi_wb_shahar: 'शह, र, शहर! शहर में बड़े-बड़े घर और बाज़ार होते हैं. शाबाश बच्चों!',
  hindi_wb_nahar: 'नह, र, नहर! नहर में पानी बहता है. शाबाश बच्चों!',
  hindi_wb_lahar: 'लह, र, लहर! नदी और समुद्र में लहर उठती है. शाबाश बच्चों!',
  hindi_wb_pahar: 'पह, र, पहर! शाबाश बच्चों!',
  hindi_wb_bhajan: 'भज, न, भजन! सब मिलकर भजन गाते हैं. शाबाश बच्चों!',
  hindi_wb_wajan: 'वज, न, वजन! किसी चीज़ का भार वजन कहलाता है. शाबाश बच्चों!',
  hindi_wb_sajan: 'सज, न, सजन! शाबाश बच्चों!',
  hindi_wb_gajan: 'गज, न, गजन! शाबाश बच्चों!',
  hindi_wb_pahal: 'पह, ल, पहल! अच्छे काम की पहल करनी चाहिए. शाबाश बच्चों!',
  hindi_wb_tahal: 'टह, ल, टहल! सुबह-सुबह टहलना सेहत के लिए अच्छा है. शाबाश बच्चों!',
  hindi_wb_mahal: 'मह, ल, महल! राजा का सुंदर महल. शाबाश बच्चों!',
  hindi_wb_dahal: 'दह, ल, दहल! शाबाश बच्चों!',
  hindi_wb_madan: 'मद, न, मदन! शाबाश बच्चों!',
  hindi_wb_badan: 'बद, न, बदन! बदन मतलब हमारा शरीर. शाबाश बच्चों!',
  hindi_wb_sadan: 'सद, न, सदन! सदन मतलब घर या भवन. शाबाश बच्चों!',
  hindi_wb_dadan: 'दद, न, ददन! शाबाश बच्चों!',
  // Level 3
  hindi_wb_shaam: 'शा, म, शाम! सूरज ढलने के बाद शाम होती है. शाबाश बच्चों!',
  hindi_wb_daam: 'दा, म, दाम! किसी चीज़ की कीमत को दाम कहते हैं. शाबाश बच्चों!',
  hindi_wb_baam: 'बा, म, बाम! शाबाश बच्चों!',
  hindi_wb_jaam: 'जा, म, जाम! शाबाश बच्चों!',
  hindi_wb_jaan: 'जा, न, जान! शाबाश बच्चों!',
  hindi_wb_daan: 'दा, न, दान! ज़रूरतमंदों को दान देना अच्छा होता है. शाबाश बच्चों!',
  hindi_wb_paan: 'पा, न, पान! शाबाश बच्चों!',
  hindi_wb_baan: 'बा, न, बान! शाबाश बच्चों!',
  hindi_wb_raja: 'रा, जा, राजा! राजा महल में रहता है. शाबाश बच्चों!',
  hindi_wb_baaja: 'बा, जा, बाजा! बाजा बजता है तो बहुत मज़ा आता है. शाबाश बच्चों!',
  hindi_wb_taaja: 'ता, जा, ताजा! हमें हमेशा ताज़ा खाना खाना चाहिए. शाबाश बच्चों!',
  hindi_wb_maaja: 'मा, जा, माजा! शाबाश बच्चों!',
  hindi_wb_jaana: 'जा, ना, जाना! समय पर स्कूल जाना चाहिए. शाबाश बच्चों!',
  hindi_wb_maana: 'मा, ना, माना! बड़ों की बात मानना अच्छा होता है. शाबाश बच्चों!',
  hindi_wb_daana: 'दा, ना, दाना! चिड़िया अनाज का दाना चुगती है. शाबाश बच्चों!',
  hindi_wb_laana: 'ला, ना, लाना! शाबाश बच्चों!',
  // Level 4
  hindi_wb_sil: 'सि, ल, सिल! पत्थर की सिल पर मसाला पीसते हैं. शाबाश बच्चों!',
  hindi_wb_nil: 'नि, ल, निल! शाबाश बच्चों!',
  hindi_wb_kil: 'कि, ल, किल! शाबाश बच्चों!',
  hindi_wb_bil: 'बि, ल, बिल! चूहा अपने बिल में रहता है. शाबाश बच्चों!',
  hindi_wb_pila: 'पि, ला, पिला! प्यासे को पानी पिलाना अच्छा काम है. शाबाश बच्चों!',
  hindi_wb_jila: 'जि, ला, जिला! शाबाश बच्चों!',
  hindi_wb_kila: 'कि, ला, किला! राजा का किला बहुत बड़ा होता है. शाबाश बच्चों!',
  hindi_wb_mila: 'मि, ला, मिला! मुझे मेरा दोस्त मिल गया. शाबाश बच्चों!',
  hindi_wb_gira: 'गि, रा, गिरा! पेड़ से पत्ता नीचे गिरा. शाबाश बच्चों!',
  hindi_wb_sira: 'सि, रा, सिरा! रस्सी का एक सिरा पकड़ो. शाबाश बच्चों!',
  hindi_wb_ghira: 'घि, रा, घिरा! आसमान बादलों से घिरा है. शाबाश बच्चों!',
  hindi_wb_fira: 'फि, रा, फिरा! शाबाश बच्चों!',
  hindi_wb_dhaniya: 'धनी, या, धनिया! सब्जी में हरा धनिया डालते हैं. शाबाश बच्चों!',
  hindi_wb_baniya: 'बनी, या, बनिया! दुकान पर सामान मिलता है. शाबाश बच्चों!',
  hindi_wb_takiya: 'तकि, या, तकिया! सोते समय सिर के नीचे तकिया लगाते हैं. शाबाश बच्चों!',
  hindi_wb_tikiya: 'टिकी, या, टिकिया! आलू की स्वादिष्ट टिकिया. शाबाश बच्चों!',
  // Level 5
  hindi_wb_sita: 'सी, ता, सीता! शाबाश बच्चों!',
  hindi_wb_rita: 'री, ता, रीता! शाबाश बच्चों!',
  hindi_wb_gita: 'गी, ता, गीता! शाबाश बच्चों!',
  hindi_wb_nita: 'नी, ता, नीता! शाबाश बच्चों!',
  hindi_wb_mira: 'मी, रा, मीरा! शाबाश बच्चों!',
  hindi_wb_khira: 'खी, रा, खीरा! खीरा खाना सेहत के लिए बहुत अच्छा होता है. शाबाश बच्चों!',
  hindi_wb_jira: 'जी, रा, जीरा! रसोई में जीरा तड़के में काम आता है. शाबाश बच्चों!',
  hindi_wb_bira: 'बी, रा, बीरा! शाबाश बच्चों!',
  hindi_wb_dali: 'डा, ली, डाली! पेड़ की डाली पर चिड़िया बैठी है. शाबाश बच्चों!',
  hindi_wb_gali: 'गा, ली, गाली! हमें कभी गाली नहीं देनी चाहिए, हमेशा मीठा बोलना चाहिए. शाबाश बच्चों!',
  hindi_wb_nali: 'ना, ली, नाली! शाबाश बच्चों!',
  hindi_wb_tali: 'ता, ली, ताली! सब मिलकर ज़ोर से ताली बजाओ. शाबाश बच्चों!',
  hindi_wb_shila: 'शी, ला, शीला! शाबाश बच्चों!',
  hindi_wb_tila: 'टी, ला, टीला! रेत का ऊँचा टीला. शाबाश बच्चों!',
  hindi_wb_gila: 'गी, ला, गीला! पानी गिरने से कपड़ा गीला हो गया. शाबाश बच्चों!',
  hindi_wb_nila: 'नी, ला, नीला! आसमान का रंग नीला होता है. शाबाश बच्चों!',
  // Level 6
  hindi_wb_l6_intro: 'बच्चों, पहले दाईं ओर से पु, दु, गु या कु को बॉक्स में रखो, फिर बाईं ओर की उस लाइन के चार शब्द जोड़ो!',
  hindi_wb_pul: 'पु, ल, पुल! नदी पार करने के लिए पुल बनाते हैं. शाबाश बच्चों!',
  hindi_wb_pukar: 'पु, कार, पुकार! शाबाश बच्चों!',
  hindi_wb_purush: 'पु, रुष, पुरुष! शाबाश बच्चों!',
  hindi_wb_punit: 'पु, नीत, पुनीत! शाबाश बच्चों!',
  hindi_wb_dubla: 'दु, बला, दुबला! शाबाश बच्चों!',
  hindi_wb_dukan: 'दु, कान, दुकान! दुकान से हम ज़रूरत का सामान लाते हैं. शाबाश बच्चों!',
  hindi_wb_dudharu: 'दु, धारू, दुधारू! गाय और भैंस दुधारू पशु हैं. शाबाश बच्चों!',
  hindi_wb_dubara: 'दु, बारा, दुबारा! शाबाश बच्चों!',
  hindi_wb_gulab: 'गु, लाब, गुलाब! गुलाब का फूल बहुत सुंदर होता है. शाबाश बच्चों!',
  hindi_wb_gudiya: 'गु, डिया, गुड़िया! प्यारी गुड़िया से बच्चे खेलते हैं. शाबाश बच्चों!',
  hindi_wb_gujara: 'गु, जारा, गुजारा! शाबाश बच्चों!',
  hindi_wb_guman: 'गु, मान, गुमान! हमें कभी गुमान नहीं करना चाहिए. शाबाश बच्चों!',
  hindi_wb_kurup: 'कु, रूप, कुरूप! शाबाश बच्चों!',
  hindi_wb_kuchal: 'कु, चाल, कुचाल! हमें हमेशा अच्छे रास्ते पर चलना चाहिए. शाबाश बच्चों!',
  hindi_wb_kuputra: 'कु, पुत्र, कुपुत्र! शाबाश बच्चों!',
  hindi_wb_kutil: 'कु, टील, कुटिल! शाबाश बच्चों!',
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
    if (fs.existsSync(path.join(AUDIO_DIR, filename))) {
      okCount++;
      continue;
    }
    const ok = await fetchTTS(text, filename);
    if (ok) okCount++;
    console.log(`${filename}: ${ok ? 'OK' : 'FAILED'}`);
    await new Promise((r) => setTimeout(r, 80));
  }
  console.log(`Ready ${okCount}/${Object.keys(PHRASES).length} Hindi Word Builder MP3 files.`);
}

main().catch(console.error);
