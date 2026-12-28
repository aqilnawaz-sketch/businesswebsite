/* MLA website assistant — chat box (English / اردو).
   - General information from this website only; not legal advice.
   - "Book a consultation" opens WhatsApp +92 333 362 1111 with the visitor's details typed in.
   - Nothing is stored on the website. The conversation is kept only in this browser tab.
   - AI answers come from the MLA Cloudflare Worker (code in chat-worker/, not published).
     Until its address is filled in below, the box runs in guided mode (buttons only, no AI). */
(function () {
  'use strict';
  var CHAT_API = 'https://chat.mlabwp.com.pk'; // Cloudflare Worker (free Workers AI) on our own subdomain, rate-limited; auto-deployed from chat-worker/ on every merge to main
  var WA = '923333621111';
  var TEL = '+923333621111';
  var KEY = 'mla-chat-v1';
  if (window.__mlaChat) return;
  window.__mlaChat = true;

  var AREAS = [
    ['family', 'Family & Khula', 'فیملی اور خلع', '/family-lawyer-bahawalpur/', '/ur/family-lawyer-bahawalpur/',
      'Khula, divorce, maintenance, custody, dower and dowry cases in the Family Courts of Bahawalpur.',
      'خلع، طلاق، خرچہ، بچوں کی حوالگی، حق مہر اور جہیز کے مقدمات — بہاولپور کی فیملی عدالتوں میں۔'],
    ['criminal', 'Criminal & Bail', 'فوجداری اور ضمانت', '/criminal-lawyer-bahawalpur/', '/ur/criminal-lawyer-bahawalpur/',
      'Pre-arrest and post-arrest bail, FIR matters, trial defence and criminal appeals.',
      'قبل از گرفتاری اور بعد از گرفتاری ضمانت، ایف آئی آر کے معاملات، ٹرائل اور فوجداری اپیلیں۔'],
    ['civil', 'Civil', 'دیوانی', '/civil-lawyer-bahawalpur/', '/ur/civil-lawyer-bahawalpur/',
      'Civil suits, stay orders, recovery, contracts, rent, execution and appeals.',
      'دیوانی دعوے، حکم امتناعی، ریکوری، معاہدے، کرایہ داری، اجراء اور اپیلیں۔'],
    ['property', 'Property & Revenue', 'جائیداد اور ریونیو', '/property-lawyer-bahawalpur/', '/ur/property-lawyer-bahawalpur/',
      'Possession, mutation, illegal dispossession, specific performance and partition.',
      'قبضہ، انتقال، ناجائز بے دخلی، معاہدے کی تعمیل اور تقسیم کے مقدمات۔'],
    ['inheritance', 'Inheritance & Succession', 'وراثت اور جانشینی', '/inheritance-lawyer-bahawalpur/', '/ur/inheritance-lawyer-bahawalpur/',
      'Succession certificates, inheritance mutation and women’s inheritance rights.',
      'جانشینی سرٹیفکیٹ، وراثتی انتقال اور خواتین کے وراثتی حقوق۔'],
    ['service', 'Service Matters', 'سروس مقدمات', '/service-matters-lawyer-bahawalpur/', '/ur/service-matters-lawyer-bahawalpur/',
      'Dismissal, inquiries, pension, seniority and Service Tribunal appeals.',
      'برطرفی، انکوائری، پنشن، سینیارٹی اور سروس ٹریبونل اپیلیں۔'],
    ['constitutional', 'Writ Petitions', 'رٹ درخواستیں', '/constitutional-lawyer-bahawalpur/', '/ur/constitutional-lawyer-bahawalpur/',
      'Writ petitions under Article 199 before the Lahore High Court, Bahawalpur Bench.',
      'لاہور ہائی کورٹ بہاولپور بینچ میں آرٹیکل 199 کے تحت رٹ درخواستیں۔'],
    ['cyber', 'FIA & Cybercrime', 'ایف آئی اے اور سائبر کرائم', '/cyber-crime-lawyer-bahawalpur/', '/ur/cyber-crime-lawyer-bahawalpur/',
      'PECA 2016 cases investigated by the NCCIA (formerly the FIA Cybercrime Wing), complaints and defence.',
      'پیکا 2016 کے مقدمات جن کی تفتیش این سی سی آئی اے (سابقہ ایف آئی اے سائبر کرائم ونگ) کرتی ہے — شکایت اور دفاع۔'],
    ['nab', 'NAB & Anti-Corruption', 'نیب اور اینٹی کرپشن', '/nab-lawyer-bahawalpur/', '/ur/nab-lawyer-bahawalpur/',
      'NAB references, Anti-Corruption Establishment Punjab cases, call-up notices and bail.',
      'نیب ریفرنس، اینٹی کرپشن پنجاب کے مقدمات، طلبی کے نوٹس اور ضمانت۔']
  ];

  var T = {
    en: {
      launcher: 'Ask MLA', launcherAi: 'Ask MLA', title: 'MLA Assistant', titleAi: 'MLA AI Assistant', sub: 'Mian Aqil Nawaz, Advocate High Court',
      teaser: 'Have a legal question? Ask our AI assistant — in English or Urdu.', teaserX: 'Hide',
      hello: 'Assalam o Alaikum! I can share general information from this website and help you book a consultation with Mian Aqil Nawaz, Advocate High Court.',
      helloAi: ' Ask your question in English or Urdu and get a quick, free general answer.',
      noteAi: 'Please read: answers here are generated automatically by artificial intelligence (AI) from publicly available information, mainly this website. They are general and tentative, may be incomplete, out of date or inaccurate, and are not legal advice. This chat does not create a lawyer–client relationship. Laws and court practice change, so please confirm anything important with Mian Aqil Nawaz, Advocate High Court, at a consultation before you act. Please don’t type CNIC numbers, FIR details or other confidential facts here.',
      aiLine: 'AI-generated · General information only · Not legal advice · Please verify at a consultation',
      note: 'General information only, not legal advice. Please don’t type CNIC numbers, FIR details or other confidential facts here.',
      areas: 'Practice areas', hours: 'Office hours', where: 'Location', online: 'Online meeting', guides: 'Legal guides', book: 'Book a consultation',
      hoursTxt: 'Office hours: Monday–Saturday 7:30 AM–11:30 PM, Sunday 11:30 AM–11:30 PM. In an emergency, call or WhatsApp at any time, 24 hours: +92 333 362 1111.',
      whereTxt: 'Chamber No. 39, District Courts, Kachahery Chowk, Bahawalpur.',
      map: 'Open in Google Maps',
      onlineTxt: 'First meetings can also be held online, by video or phone call. Book through WhatsApp and mention “online meeting”.',
      guidesTxt: 'Step-by-step guides on bail, khula, FIRs, succession certificates, property and more.',
      openGuides: 'Open the legal guides', more: 'Read more on this page',
      areaAsk: 'Which area is your matter about?',
      bookAfter: 'For advice on your own matter, book a consultation with Mian Aqil Nawaz.',
      placeholder: 'Type your question…', send: 'Send', close: 'Close chat', reset: 'New chat',
      thinking: 'Typing…',
      err: 'Sorry, the assistant is taking too long to answer right now. You can pick a topic below, or call or WhatsApp +92 333 362 1111.',
      slow: 'Still preparing your answer…',
      busy: 'Too many messages in a short time. Please wait a few minutes, or call +92 333 362 1111.',
      formTitle: 'Book a consultation', name: 'Your name', phone: 'Phone / WhatsApp number', city: 'City', area: 'Type of case',
      other: 'Other / not sure', onlineChk: 'I prefer an online (video/phone) meeting', submit: 'Continue on WhatsApp', cancel: 'Back',
      need: 'Please enter your name and a valid phone number.',
      sent: 'WhatsApp has opened with your details. Press send there to reach the office. You can also call +92 333 362 1111.',
      waIntro: 'Assalam o Alaikum, I would like to book a consultation (via mlabwp.com.pk).',
      waName: 'Name', waPhone: 'Phone', waCity: 'City', waArea: 'Matter', waOnline: 'Meeting: online (video/phone)',
      call: 'Call', lang: 'اردو'
    },
    ur: {
      launcher: 'MLA سے پوچھیں', launcherAi: 'MLA سے پوچھیں', title: 'MLA معاون', titleAi: 'MLA اے آئی معاون', sub: 'میاں عاقل نواز، ایڈووکیٹ ہائی کورٹ',
      teaser: 'کوئی قانونی سوال ہے؟ ہمارے اے آئی معاون سے پوچھیں — اردو یا انگریزی میں۔', teaserX: 'بند کریں',
      hello: 'السلام علیکم! میں اس ویب سائٹ سے عمومی معلومات دے سکتا ہوں اور میاں عاقل نواز، ایڈووکیٹ ہائی کورٹ سے ملاقات طے کرنے میں مدد کر سکتا ہوں۔',
      helloAi: ' اپنا سوال اردو یا انگریزی میں لکھیں اور فوری، مفت عمومی جواب حاصل کریں۔',
      noteAi: 'براہِ کرم پڑھ لیں: یہاں دیے گئے جوابات مصنوعی ذہانت (AI) کے ذریعے عوامی طور پر دستیاب معلومات، بنیادی طور پر اسی ویب سائٹ، سے خودکار طور پر تیار ہوتے ہیں۔ یہ عمومی اور عارضی نوعیت کے ہیں، نامکمل، پرانے یا غلط ہو سکتے ہیں، اور قانونی مشورہ نہیں ہیں۔ اس گفتگو سے وکیل اور مؤکل کا تعلق قائم نہیں ہوتا۔ قوانین اور عدالتی طریقۂ کار بدلتے رہتے ہیں، اس لیے کوئی بھی قدم اٹھانے سے پہلے اہم بات کی تصدیق میاں عاقل نواز، ایڈووکیٹ ہائی کورٹ سے ملاقات میں ضرور کر لیں۔ براہِ کرم یہاں شناختی کارڈ نمبر، ایف آئی آر کی تفصیل یا کوئی خفیہ بات نہ لکھیں۔',
      aiLine: 'AI سے تیار کردہ · صرف عمومی معلومات · قانونی مشورہ نہیں · ملاقات میں تصدیق کریں',
      note: 'یہ صرف عمومی معلومات ہیں، قانونی مشورہ نہیں۔ براہِ کرم یہاں شناختی کارڈ نمبر، ایف آئی آر کی تفصیل یا کوئی خفیہ بات نہ لکھیں۔',
      areas: 'شعبہ جات', hours: 'دفتری اوقات', where: 'پتہ', online: 'آن لائن ملاقات', guides: 'قانونی رہنمائی', book: 'ملاقات طے کریں',
      hoursTxt: 'دفتری اوقات: پیر تا ہفتہ صبح 7:30 سے رات 11:30، اتوار صبح 11:30 سے رات 11:30۔ ہنگامی صورت میں 24 گھنٹے کال یا واٹس ایپ کریں۔',
      whereTxt: 'چیمبر نمبر 39، ڈسٹرکٹ کورٹس، کچہری چوک، بہاولپور۔',
      map: 'گوگل میپ پر دیکھیں',
      onlineTxt: 'پہلی ملاقات آن لائن (ویڈیو یا فون کال) پر بھی ہو سکتی ہے۔ واٹس ایپ پر وقت طے کریں اور "آن لائن ملاقات" لکھیں۔',
      guidesTxt: 'ضمانت، خلع، ایف آئی آر، جانشینی سرٹیفکیٹ، جائیداد اور دیگر موضوعات پر مرحلہ وار رہنمائی۔',
      openGuides: 'قانونی رہنمائی کے صفحات', more: 'اس صفحے پر مزید پڑھیں',
      areaAsk: 'آپ کا معاملہ کس شعبے سے متعلق ہے؟',
      bookAfter: 'اپنے معاملے پر مشورے کے لیے میاں عاقل نواز سے ملاقات طے کریں۔',
      placeholder: 'اپنا سوال لکھیں…', send: 'بھیجیں', close: 'بند کریں', reset: 'نئی گفتگو',
      thinking: 'لکھا جا رہا ہے…',
      err: 'معذرت، اس وقت جواب آنے میں دیر ہو رہی ہے۔ نیچے سے کوئی موضوع منتخب کریں، یا 0333-3621111 پر کال یا واٹس ایپ کریں۔',
      slow: 'جواب تیار ہو رہا ہے…',
      busy: 'تھوڑے وقت میں بہت زیادہ پیغامات۔ چند منٹ انتظار کریں یا 0333-3621111 پر کال کریں۔',
      formTitle: 'ملاقات طے کریں', name: 'آپ کا نام', phone: 'فون / واٹس ایپ نمبر', city: 'شہر', area: 'مقدمے کی قسم',
      other: 'دیگر / معلوم نہیں', onlineChk: 'میں آن لائن (ویڈیو/فون) ملاقات چاہتا/چاہتی ہوں', submit: 'واٹس ایپ پر جاری رکھیں', cancel: 'واپس',
      need: 'براہِ کرم اپنا نام اور درست فون نمبر لکھیں۔',
      sent: 'واٹس ایپ آپ کی تفصیل کے ساتھ کھل گیا ہے۔ دفتر تک پہنچانے کے لیے وہاں "بھیجیں" دبائیں۔ آپ 0333-3621111 پر کال بھی کر سکتے ہیں۔',
      waIntro: 'السلام علیکم، میں ملاقات طے کرنا چاہتا/چاہتی ہوں (mlabwp.com.pk کے ذریعے)۔',
      waName: 'نام', waPhone: 'فون', waCity: 'شہر', waArea: 'معاملہ', waOnline: 'ملاقات: آن لائن (ویڈیو/فون)',
      call: 'کال', lang: 'English'
    }
  };

  // ---------- state (this browser tab only) ----------
  var st = { lang: document.documentElement.lang === 'ur' ? 'ur' : 'en', msgs: [], hist: [] };
  try { var saved = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (saved && saved.msgs) st = saved; } catch (e) {}
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function t(k) { return T[st.lang][k]; }
  var AI = !!CHAT_API;

  // ---------- styles ----------
  var css = [
    '#mlac-btn{position:fixed;left:24px;bottom:24px;z-index:850;display:flex;align-items:center;gap:10px;background:#140c06;color:#e0c060;border:1px solid #c9a444;border-radius:40px;font-family:Cinzel,serif;font-size:.7rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase;padding:6px 18px 6px 6px;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.5),0 0 0 3px rgba(201,164,68,.15);transition:transform .2s,box-shadow .2s}',
    '#mlac-btn:hover,#mlac-btn:focus-visible{transform:translateY(-2px);box-shadow:0 8px 28px rgba(0,0,0,.55),0 0 0 4px rgba(201,164,68,.3)}',
    '#mlac-btn .ic{position:relative;width:44px;height:44px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#140c06;background:radial-gradient(circle at 30% 25%,#f7e08a,#d4af37 55%,#9c7a22);box-shadow:inset 0 0 0 2px rgba(20,12,6,.35)}',
    '#mlac-btn .ic svg{width:24px;height:24px}',
    '#mlac-btn .ic::after{content:"";position:absolute;inset:-4px;border-radius:50%;border:2px solid rgba(224,192,96,.7);animation:mlacPulse 2.4s ease-out infinite}',
    '#mlac-btn .ai{position:absolute;top:-5px;right:-7px;background:#140c06;color:#e0c060;border:1px solid #c9a444;border-radius:9px;font:700 9px/1 Arial,sans-serif;letter-spacing:.04em;padding:3px 4px}',
    // gold neon line style (owner's choice, 28 Dec 2026)
    '#mlac-btn{background:#0b0709;color:#fff6df;border:1.5px solid #ffe08a;box-shadow:0 0 5px #ffb52e,0 0 18px rgba(255,181,46,.45),inset 0 0 8px rgba(255,181,46,.25);text-shadow:0 0 6px #ffb52e,0 0 14px rgba(255,181,46,.7)}',
    '#mlac-btn:hover,#mlac-btn:focus-visible{box-shadow:0 0 7px #ffb52e,0 0 28px rgba(255,181,46,.7),inset 0 0 10px rgba(255,181,46,.35)}',
    '#mlac-btn .ic{color:#ffe08a;background:#0b0709;box-shadow:inset 0 0 0 1.5px #ffe08a,inset 0 0 10px rgba(255,181,46,.4),0 0 10px rgba(255,181,46,.5)}',
    '#mlac-btn .ic svg{width:27px;height:27px;filter:drop-shadow(0 0 3px #ffb52e) drop-shadow(0 0 7px rgba(255,181,46,.8))}',
    '#mlac-btn .ic::after{display:none}',
    '#mlac-btn .ai{background:#ffe08a;color:#0b0709;border-color:#ffe08a;box-shadow:0 0 8px #ffb52e;text-shadow:none}',
    '@keyframes mlacPulse{0%{transform:scale(1);opacity:.9}80%,100%{transform:scale(1.45);opacity:0}}',
    '#mlac-tip{position:fixed;left:24px;bottom:86px;z-index:849;max-width:250px;background:#f7efd9;color:#140c06;border:1px solid #c9a444;border-radius:10px;padding:10px 30px 10px 12px;font-family:"Cormorant Garamond",Georgia,serif;font-size:16px;line-height:1.35;box-shadow:0 6px 24px rgba(0,0,0,.35);cursor:pointer}',
    '#mlac-tip::after{content:"";position:absolute;left:26px;bottom:-7px;width:12px;height:12px;background:#f7efd9;border-right:1px solid #c9a444;border-bottom:1px solid #c9a444;transform:rotate(45deg)}',
    '#mlac-tip[dir=rtl]{font-family:"Noto Nastaliq Urdu","Jameel Noori Nastaleeq",Tahoma,serif;font-size:14px;line-height:1.9;padding:10px 12px 10px 30px}',
    '#mlac-tip button{position:absolute;top:4px;right:6px;background:none;border:0;color:#6b5330;font-size:16px;cursor:pointer;padding:2px 4px}',
    '#mlac-tip[dir=rtl] button{right:auto;left:6px}',
    '#mlac .ai-line{padding:6px 10px 0;font-size:.78rem;color:#a08a6e;text-align:center;border-top:1px solid rgba(201,164,68,.15)}',
    '#mlac .m.n.ai{color:#d8c7a6;border-style:solid;border-color:rgba(201,164,68,.4);background:rgba(201,164,68,.05)}',
    '#mlac{position:fixed;left:24px;bottom:92px;z-index:851;width:370px;max-width:calc(100vw - 32px);height:560px;max-height:calc(100vh - 110px);display:none;flex-direction:column;background:#140c06;color:#f0e4cc;border:1px solid rgba(201,164,68,.45);box-shadow:0 12px 48px rgba(0,0,0,.6);font-family:"Cormorant Garamond",Georgia,serif;font-size:17px;line-height:1.45}',
    '#mlac.open{display:flex}',
    '#mlac *{box-sizing:border-box}',
    '#mlac .h{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid rgba(201,164,68,.25);background:#1c120a}',
    '#mlac .h b{display:block;font-family:Cinzel,serif;font-weight:600;color:#c9a444;font-size:.8rem;letter-spacing:.12em;text-transform:uppercase}',
    '#mlac .h small{display:block;color:#a08a6e;font-size:.85rem}',
    '#mlac .h .sp{flex:1}',
    '#mlac .ib{background:none;border:1px solid rgba(201,164,68,.35);color:#c9a444;font:inherit;font-size:.8rem;padding:3px 8px;cursor:pointer;min-height:30px}',
    '#mlac .ib:hover,#mlac .ib:focus-visible{background:rgba(201,164,68,.12)}',
    '#mlac .log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}',
    '#mlac .m{max-width:88%;padding:9px 12px;white-space:pre-wrap;word-wrap:break-word}',
    '#mlac .m.b{align-self:flex-start;background:rgba(201,164,68,.08);border:1px solid rgba(201,164,68,.2)}',
    '#mlac .m.u{align-self:flex-end;background:#c9a444;color:#140c06}',
    '#mlac .m a{color:#e0c060}',
    '#mlac .m.u a{color:#140c06}',
    '#mlac .m.n{font-size:.88rem;color:#a08a6e;background:none;border:1px dashed rgba(201,164,68,.25);max-width:100%}',
    '#mlac .chips{display:flex;flex-wrap:wrap;gap:6px}',
    '#mlac .chip{background:none;border:1px solid rgba(201,164,68,.45);color:#f0e4cc;font:inherit;font-size:.92rem;padding:5px 10px;cursor:pointer;min-height:34px;text-decoration:none}',
    '#mlac .chip:hover,#mlac .chip:focus-visible{background:rgba(201,164,68,.15)}',
    '#mlac .chip.g{background:#c9a444;color:#140c06;border-color:#c9a444}',
    '#mlac .f{display:flex;gap:8px;padding:10px;border-top:1px solid rgba(201,164,68,.25)}',
    '#mlac .f input{flex:1;min-width:0;background:#0d0804;border:1px solid rgba(201,164,68,.35);color:#f0e4cc;font:inherit;font-size:16px;padding:8px 10px}',
    '#mlac .f button{background:#c9a444;color:#140c06;border:0;font-family:Cinzel,serif;font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;padding:0 12px;cursor:pointer;min-height:40px}',
    '#mlac .ft{display:flex;gap:8px;padding:0 10px 10px}',
    '#mlac .ft .chip{flex:1;text-align:center}',
    '#mlac form.lead{display:flex;flex-direction:column;gap:8px}',
    '#mlac form.lead label{font-size:.9rem;color:#a08a6e}',
    '#mlac form.lead input[type=text],#mlac form.lead input[type=tel],#mlac form.lead select{width:100%;background:#0d0804;border:1px solid rgba(201,164,68,.35);color:#f0e4cc;font:inherit;font-size:16px;padding:7px 9px}',
    '#mlac form.lead .ck{display:flex;gap:8px;align-items:flex-start;color:#f0e4cc}',
    '#mlac .err{color:#e8a87c;font-size:.9rem}',
    '#mlac[dir=rtl]{font-family:"Noto Nastaliq Urdu","Jameel Noori Nastaleeq","Noto Naskh Arabic",Tahoma,serif;font-size:15px;line-height:2}',
    /* phones/tablets: sit above the Call button (some pages move it to the bottom-left) */
    '@media(max-width:860px){#mlac-btn{left:16px;bottom:76px;padding:5px}#mlac-btn .lb{display:none}#mlac-tip{left:16px;bottom:138px;max-width:min(250px,calc(100vw - 32px))}}',
    '@media(max-width:640px){#mlac{left:8px;right:8px;bottom:132px;width:auto;max-width:none;height:auto;top:64px;max-height:none}}',
    '@media(prefers-reduced-motion:reduce){#mlac-btn{transition:none}#mlac-btn .ic::after{animation:none;opacity:0}}',
    '@media print{#mlac,#mlac-btn,#mlac-tip{display:none!important}}'
  ].join('');
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  // ---------- helpers ----------
  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === 'text') e.textContent = attrs[k];
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  // Safe rendering: plain text, with only mlabwp.com.pk / Google Maps / wa.me / phone links made clickable.
  function rich(text) {
    var frag = document.createDocumentFragment();
    var re = /(https:\/\/(?:www\.)?(?:mlabwp\.com\.pk|maps\.app\.goo\.gl|wa\.me)[^\s)\]<>"]*)|(\+92 ?3\d\d ?\d{3} ?\d{4}|03\d\d-?\d{7})/g;
    var clean = String(text).replace(/\*\*(.+?)\*\*/g, '$1').replace(/^#+\s*/gm, '');
    var last = 0, m;
    while ((m = re.exec(clean))) {
      frag.appendChild(document.createTextNode(clean.slice(last, m.index)));
      if (m[1]) {
        var u = m[1].replace(/[.,;:]+$/, '');
        var a = el('a', { href: u, text: u.replace(/^https:\/\/(www\.)?/, ''), target: /mlabwp/.test(u) ? '_self' : '_blank', rel: 'noopener' });
        frag.appendChild(a);
        last = m.index + u.length;
        re.lastIndex = last;
        continue;
      }
      frag.appendChild(el('a', { href: 'tel:' + TEL, text: m[2], dir: 'ltr' })); // keep the number left-to-right inside Urdu text
      last = m.index + m[0].length;
    }
    frag.appendChild(document.createTextNode(clean.slice(last)));
    return frag;
  }

  // ---------- DOM ----------
  // gold medallion: speech bubble with the scales of justice, plus a small "AI" badge when AI answers are on
  var icon = '<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 4.5h17v11.5H9.5l-4.5 4v-4H3.5z"/><path d="M12 7v6.5M9 13.5h6M8 8.5h8"/><path d="M8 8.5l-1.6 3h3.2zM16 8.5l-1.6 3h3.2z"/></svg>' + (AI ? '<b class="ai">AI</b>' : '') + '</span>';
  var btn = el('button', { id: 'mlac-btn', type: 'button', 'aria-haspopup': 'dialog', 'aria-controls': 'mlac', 'aria-expanded': 'false' });
  var box = el('div', { id: 'mlac', role: 'dialog', 'aria-modal': 'false' });
  var log, input, bar;

  function build() {
    box.innerHTML = '';
    box.setAttribute('dir', st.lang === 'ur' ? 'rtl' : 'ltr');
    box.setAttribute('lang', st.lang);
    box.setAttribute('aria-label', t('title'));
    label();
    if (st.lang === 'ur') loadUrduFont();

    var head = el('div', { class: 'h' }, [
      el('div', null, [el('b', { text: AI ? t('titleAi') : t('title') }), el('small', { text: t('sub') })]),
      el('span', { class: 'sp' }),
      el('button', { class: 'ib', type: 'button', text: t('lang'), lang: st.lang === 'ur' ? 'en' : 'ur', onclick: function () { st.lang = st.lang === 'ur' ? 'en' : 'ur'; st.msgs = []; st.hist = []; save(); build(); } }),
      el('button', { class: 'ib', type: 'button', 'aria-label': t('reset'), title: t('reset'), text: '↺', onclick: function () { st.msgs = []; st.hist = []; save(); build(); } }),
      el('button', { class: 'ib', type: 'button', 'aria-label': t('close'), title: t('close'), text: '✕', onclick: close })
    ]);
    log = el('div', { class: 'log', 'aria-live': 'polite' });
    box.appendChild(head);
    box.appendChild(log);

    if (!st.msgs.length) greet();
    st.msgs.forEach(function (m) { draw(m); });

    bar = el('div', { class: 'ft' }, [
      el('button', { class: 'chip g', type: 'button', text: t('book'), onclick: showForm }),
      el('a', { class: 'chip', href: 'tel:' + TEL }, [t('call') + ' ', el('span', { dir: 'ltr', text: '0333-3621111' })])
    ]);
    if (AI) {
      input = el('input', { type: 'text', maxlength: '600', placeholder: t('placeholder'), 'aria-label': t('placeholder'), autocomplete: 'off' });
      var form = el('form', { class: 'f', onsubmit: function (e) { e.preventDefault(); ask(input.value); } }, [input, el('button', { type: 'submit', text: t('send') })]);
      box.appendChild(form);
    }
    box.appendChild(bar);
    if (AI) box.appendChild(el('div', { class: 'ai-line', text: t('aiLine') }));
    scroll();
  }
  function label() {
    btn.innerHTML = icon + '<span class="lb"></span>';
    btn.querySelector('.lb').textContent = AI ? t('launcherAi') : t('launcher');
    btn.setAttribute('aria-label', AI ? t('titleAi') : t('launcher'));
  }

  function greet() {
    push({ who: 'b', text: t('hello') + (AI ? t('helloAi') : '') }, true);
    push({ who: AI ? 'n ai' : 'n', text: AI ? t('noteAi') : t('note') }, true);
    push({ who: 'menu' }, true);
  }

  function push(m, quiet) { st.msgs.push(m); save(); if (!quiet && log) { draw(m); scroll(); } }
  function scroll() { if (log) log.scrollTop = log.scrollHeight; }

  function draw(m) {
    if (m.who === 'menu') return log.appendChild(menu());
    if (m.who === 'areas') return log.appendChild(areaChips());
    var d = el('div', { class: 'm ' + m.who });
    d.appendChild(rich(m.text));
    if (m.link) { d.appendChild(document.createTextNode('\n')); d.appendChild(el('a', { href: m.link, text: m.linkText || m.link })); }
    log.appendChild(d);
  }

  function menu() {
    var c = el('div', { class: 'chips' });
    [['areas', function () { say(t('areas')); push({ who: 'b', text: t('areaAsk') }); push({ who: 'areas' }); }],
     ['hours', function () { say(t('hours')); push({ who: 'b', text: t('hoursTxt') }); }],
     ['where', function () { say(t('where')); push({ who: 'b', text: t('whereTxt'), link: 'https://maps.app.goo.gl/RiEffBUYTa3zJVdw8', linkText: t('map') }); }],
     ['online', function () { say(t('online')); push({ who: 'b', text: t('onlineTxt') }); }],
     ['guides', function () { say(t('guides')); push({ who: 'b', text: t('guidesTxt'), link: '/legal-guides/', linkText: t('openGuides') }); }]
    ].forEach(function (x) { c.appendChild(el('button', { class: 'chip', type: 'button', text: t(x[0]), onclick: x[1] })); });
    return c;
  }

  function areaChips() {
    var c = el('div', { class: 'chips' });
    AREAS.forEach(function (a) {
      c.appendChild(el('button', { class: 'chip', type: 'button', text: st.lang === 'ur' ? a[2] : a[1], onclick: function () {
        say(st.lang === 'ur' ? a[2] : a[1]);
        st.area = a[1];
        push({ who: 'b', text: (st.lang === 'ur' ? a[6] : a[5]) + '\n\n' + t('bookAfter'), link: st.lang === 'ur' ? a[4] : a[3], linkText: t('more') });
      } }));
    });
    return c;
  }

  function say(text) { push({ who: 'u', text: text }); }

  // ---------- AI questions ----------
  var waiting = false;
  function ask(q) {
    q = (q || '').trim().slice(0, 600);
    if (!q || waiting) return;
    input.value = '';
    say(q);
    st.hist.push({ role: 'user', content: q });
    st.hist = st.hist.slice(-12);
    save();
    waiting = true;
    var typing = el('div', { class: 'm b', text: t('thinking') });
    log.appendChild(typing); scroll();
    // Wait at most 25 s in total. One automatic retry only for a quick network or server hiccup;
    // a slow AI is never retried (that doubled the wait). On failure the visitor gets the topic buttons, not a dead end.
    var started = Date.now(), LIMIT = 25000;
    var slowTimer = setTimeout(function () { typing.textContent = t('slow'); }, 8000);
    function call(tries) {
      var left = LIMIT - (Date.now() - started);
      if (left < 3000) return Promise.reject(new Error('timeout'));
      var ctl = window.AbortController ? new AbortController() : null;
      var timer = ctl ? setTimeout(function () { ctl.abort(); }, left) : 0;
      return fetch(CHAT_API, { method: 'POST', signal: ctl ? ctl.signal : undefined, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang: st.lang, messages: st.hist }) })
        .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
        .then(function (res) {
          clearTimeout(timer);
          if (tries > 0 && res.s !== 200 && res.s !== 429 && res.s !== 504) return new Promise(function (ok) { setTimeout(ok, 1500); }).then(function () { return call(tries - 1); });
          return res;
        }, function (e) {
          clearTimeout(timer);
          if (tries > 0 && !(e && e.name === 'AbortError')) return new Promise(function (ok) { setTimeout(ok, 1500); }).then(function () { return call(tries - 1); });
          throw e;
        });
    }
    function failed(busy) {
      st.hist.pop();
      push({ who: 'b', text: busy ? t('busy') : t('err') });
      if (!busy) push({ who: 'menu' });
    }
    call(1)
      .then(function (res) {
        clearTimeout(slowTimer); typing.remove();
        if (res.s === 200 && res.j.reply) {
          st.hist.push({ role: 'assistant', content: res.j.reply });
          push({ who: 'b', text: res.j.reply });
        } else {
          failed(res.s === 429);
        }
      })
      .catch(function () { clearTimeout(slowTimer); typing.remove(); failed(false); })
      .then(function () { waiting = false; save(); if (input) input.focus(); });
  }

  // ---------- booking form -> WhatsApp ----------
  function showForm() {
    var sel = el('select', { name: 'area', id: 'mlac-area' });
    AREAS.forEach(function (a) { sel.appendChild(el('option', { value: a[1], text: st.lang === 'ur' ? a[2] : a[1] })); });
    sel.appendChild(el('option', { value: 'Other / not sure', text: t('other') }));
    if (st.area) sel.value = st.area;
    var nm = el('input', { type: 'text', id: 'mlac-name', maxlength: '60', autocomplete: 'name', required: 'required' });
    var ph = el('input', { type: 'tel', id: 'mlac-phone', maxlength: '20', autocomplete: 'tel', inputmode: 'tel', required: 'required' });
    var ct = el('input', { type: 'text', id: 'mlac-city', maxlength: '40', value: st.lang === 'ur' ? 'بہاولپور' : 'Bahawalpur' });
    var on = el('input', { type: 'checkbox', id: 'mlac-online' });
    var msg = el('div', { class: 'err', role: 'alert' });
    var f = el('form', { class: 'm b lead', novalidate: 'novalidate' }, [
      el('b', { text: t('formTitle') }),
      el('label', { for: 'mlac-name', text: t('name') }), nm,
      el('label', { for: 'mlac-phone', text: t('phone') }), ph,
      el('label', { for: 'mlac-city', text: t('city') }), ct,
      el('label', { for: 'mlac-area', text: t('area') }), sel,
      el('label', { class: 'ck', for: 'mlac-online' }, [on, t('onlineChk')]),
      msg,
      el('div', { class: 'chips' }, [
        el('button', { class: 'chip g', type: 'submit', text: t('submit') }),
        el('button', { class: 'chip', type: 'button', text: t('cancel'), onclick: function () { f.remove(); } })
      ])
    ]);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = nm.value.trim(), phone = ph.value.replace(/[^\d+]/g, '');
      if (name.length < 2 || phone.replace(/\D/g, '').length < 10) { msg.textContent = t('need'); return; }
      var lines = [t('waIntro'), t('waName') + ': ' + name, t('waPhone') + ': ' + phone, t('waCity') + ': ' + ct.value.trim(), t('waArea') + ': ' + sel.options[sel.selectedIndex].text];
      if (on.checked) lines.push(t('waOnline'));
      // a real link, so the site's existing WhatsApp click tracking counts it
      var a = el('a', { href: 'https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n')), target: '_blank', rel: 'noopener' });
      a.style.display = 'none';
      box.appendChild(a); a.click(); a.remove();
      f.remove();
      push({ who: 'b', text: t('sent') });
    });
    log.appendChild(f);
    scroll();
    nm.focus();
  }

  // ---------- open / close ----------
  var fontLoaded = false;
  function loadUrduFont() {
    if (fontLoaded || document.querySelector('link[href*="Noto+Nastaliq+Urdu"]')) return;
    fontLoaded = true;
    document.head.appendChild(el('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;600&display=swap' }));
  }
  function open() {
    hideTip(true);
    if (!box.firstChild) build();
    box.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    scroll();
    var f = input || box.querySelector('.chip');
    if (f) f.focus();
  }
  function close() {
    box.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    btn.focus();
  }
  btn.addEventListener('click', function () { box.classList.contains('open') ? close() : open(); });
  box.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  // ---------- one-time teaser bubble (AI mode only; once per browser tab session) ----------
  var tip = null, TIPKEY = 'mla-chat-tip';
  function hideTip(remember) {
    if (tip) { tip.remove(); tip = null; }
    if (remember) { try { sessionStorage.setItem(TIPKEY, '1'); } catch (e) {} }
  }
  function showTip() {
    var seen = false; try { seen = !!sessionStorage.getItem(TIPKEY); } catch (e) {}
    if (!AI || seen || box.classList.contains('open')) return;
    tip = el('div', { id: 'mlac-tip', role: 'status', dir: st.lang === 'ur' ? 'rtl' : 'ltr', lang: st.lang, onclick: function () { open(); } }, [
      t('teaser'),
      el('button', { type: 'button', 'aria-label': t('teaserX'), title: t('teaserX'), text: '×', onclick: function (e) { e.stopPropagation(); hideTip(true); } })
    ]);
    if (st.lang === 'ur') loadUrduFont();
    document.body.appendChild(tip);
    try { sessionStorage.setItem(TIPKEY, '1'); } catch (e) {}
    setTimeout(function () { hideTip(false); }, 15000);
  }

  function mount() {
    label();
    document.body.appendChild(btn);
    document.body.appendChild(box);
    setTimeout(showTip, 6000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
