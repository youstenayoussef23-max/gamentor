/* Gamentor — «سلّم المستودع» بالشكل الجديد (حسب الاستوري بورد v2).
   طبقة فوق التطبيق: لما الصفحة تبقى #decision-ladder بتظهر شاشة البداية واللعبة دي بدل نسخة React القديمة. */
(function () {
  var U = './ui/ladder/', S = './sfx/', V = './videos/ladder/';
  if ((location.hash || '').replace('#', '') === 'decision-ladder') window.__gmLadderOwn = true;

  /* مكان كل مربع على اللوحة (بكسل على مسرح 1920×1080)، بترتيب المشي من البداية للكاس */
  var P = [[485, 1018], [675, 1018], [865, 1018], [1055, 1018], [1245, 1018], [1435, 1018], [1435, 900], [1245, 900], [1055, 900], [865, 900], [675, 900], [485, 900], [485, 782], [675, 782], [865, 782], [1055, 782], [1245, 782], [1435, 782], [1435, 664], [1245, 664], [1055, 664], [865, 664], [675, 664], [485, 664], [485, 546], [675, 546], [865, 546], [1055, 546], [1245, 546], [1435, 546], [1435, 428], [1245, 428], [1055, 428], [865, 428], [675, 428], [485, 428], [485, 310], [675, 310], [865, 310], [1055, 310], [1245, 310], [1435, 310], [1435, 192], [1245, 192], [1055, 192], [865, 192], [675, 192], [485, 192]];
  var LAST = P.length - 1; /* آخر نقطة = الكاس */
  /* مربعات القرار: رقم المربع ← السؤال. كل مربع عليه سلّم لفوق وتعبان لتحت */
  var RED = {"10": "scale", "16": "hour", "21": "coin", "29": "people", "34": "target", "39": "risk"};
  var SQ = {"scale": "التكلفة مقابل العائد", "hour": "اليوم مقابل الغد", "coin": "التكلفة الخفية", "people": "أثر القرار على الفريق", "target": "معايير المقارنة", "risk": "المكسب مقابل المخاطرة"};
  var DUR = '7–9 دقائق';
  var ROLE = "مشرف العمليات في مركز توزيع";
  /* المواقف الستة (من الاستوري بورد v2). في «ليه؟» أول اختيار هو الصح، وبيتلخبط ترتيبه وقت العرض */
  var Q = {
 "scale": {
  "title": "ملصقات الشحن اليدوية",
  "sit": "يكتب عاملان ملصقات الشحن بخط اليد، فيعملان ساعات إضافية تكلّف 6,000 جنيه كل شهر، وتتكرر أخطاء العناوين. طابعة ملصقات آلية تكلّف 18,000 جنيه مرة واحدة.",
  "opts": [
   [
    "أقترح شراء الطابعة، لأن ما نوفّره من الساعات الإضافية يغطي سعرها خلال ثلاثة أشهر.",
    "up",
    "قارنت التكلفة بالعائد: 18,000 جنيه مرة واحدة مقابل 6,000 جنيه كل شهر. الطابعة تسترد ثمنها في 3 أشهر، وبعدها توفير صافٍ وأخطاء أقل.",
    "ok"
   ],
   [
    "نستمر في الكتابة اليدوية، لأن دفع 18,000 جنيه مرة واحدة مبلغ كبير على الميزانية الآن.",
    "down",
    "يبدو أرخص اليوم، لكنك تدفع 6,000 جنيه كل شهر: 72,000 جنيه في السنة، فضلًا عن أخطاء العناوين وتأخر الشحنات.",
    "rush"
   ],
   [
    "أؤجل القرار إلى ميزانية العام القادم، ونتحمّل الساعات الإضافية والأخطاء حتى ذلك الحين.",
    "down",
    "التأجيل ليس قرارًا. كل شهر انتظار يكلّف 6,000 جنيه إضافية، والأخطاء مستمرة وأنت تنتظر.",
    "avoid"
   ]
  ],
  "why": [
   "لماذا كان شراء الطابعة القرار الأفضل؟",
   [
    "لأن التوفير الشهري يغطي سعرها خلال أشهر قليلة",
    "لأن الطابعة لن تحتاج إلى أي تكلفة بعد شرائها",
    "لأن الكتابة اليدوية ممنوعة في مراكز التوزيع"
   ]
  ]
 },
 "hour": {
  "title": "الشحنة المستعجلة",
  "sit": "شحنة لعميل مهم يجب أن تخرج اليوم، ولن تلحق بموعدها إلا إذا ألغيت خطوة فحص الجودة.",
  "opts": [
   [
    "أطلب من العميل يومًا إضافيًا عن طريق مديري وخدمة العملاء، وأسلّم الشحنة بعد الفحص.",
    "up",
    "رفعت الأمر لمن يتواصل مع العميل بدل أن تقرر وحدك. تأخير يوم بموافقة العميل أقل تكلفة بكثير من شحنة فيها أخطاء تعود إليك وتهزّ ثقة العميل.",
    "ok"
   ],
   [
    "أُخرج الشحنة في موعدها دون فحص، وأخصص فريقًا لمعالجة أي أخطاء بعد التسليم.",
    "down",
    "كسبت يومًا اليوم، وخسرت وقت المعالجة وثقة العميل لاحقًا. التكلفة الحقيقية تظهر بعد التسليم.",
    "rush"
   ],
   [
    "أنتظر حتى آخر اليوم لأرى هل سنلحق بالموعد، ثم أبلغ مديري بما حدث.",
    "down",
    "كل ساعة انتظار تقلّل خياراتك. القرار المتأخر أغلى دائمًا.",
    "avoid"
   ]
  ],
  "why": [
   "لماذا كان طلب يوم إضافي الخيار الأفضل؟",
   [
    "لأن تأخير يوم أقل تكلفة من أخطاء تعيد الشحنة إلينا",
    "لأن العميل المهم يتقبل تأخير الشحنات في العادة",
    "لأن الفحص يضمن خلو الشحنة من أي خطأ"
   ]
  ]
 },
 "coin": {
  "title": "مورّد التغليف الأرخص",
  "sit": "أرسل لك قسم المشتريات مقارنة بين مورّدين لمواد التغليف، وطلب توصيتك: المورّد الجديد أرخص بنسبة 15%، لكن التوريد عنده يستغرق ضعف المدة.",
  "opts": [
   [
    "أقارن التوفير بتكلفة التأخير وزيادة المخزون، ثم أرسل توصيتي إلى المشتريات.",
    "up",
    "السعر جزء من التكلفة فقط. عندما حسبت تكلفة التأخير، عرفت التوفير الحقيقي.",
    "ok"
   ],
   [
    "أوصي بالمورّد الجديد، لأن توفير 15% في كل طلبية مكسب واضح للمستودع.",
    "down",
    "التكلفة الخفية: التأخير يوقف التجهيز ويضطرك إلى تخزين كميات أكبر، وقد يلتهم ذلك التوفير كله.",
    "rush"
   ],
   [
    "أوصي بالبقاء مع المورّد الحالي، لأن تغيير المورّدين يحمل مخاطرة دائمًا.",
    "down",
    "رفض الفرصة دون حساب قرار مكلف أيضًا، فقد تكون تركت توفيرًا حقيقيًا.",
    "avoid"
   ]
  ],
  "why": [
   "لماذا كانت مقارنة التوفير بتكلفة التأخير القرار الأفضل؟",
   [
    "لأن السعر الأرخص قد يضيع في تكلفة التأخير وزيادة المخزون",
    "لأن المورّد الجديد يعطي خصمًا أكبر على الطلبيات الكبيرة",
    "لأن المورّد الأقدم في السوق هو الأفضل دائمًا"
   ]
  ]
 },
 "people": {
  "title": "نظام تسجيل الطلبات",
  "sit": "وجدت نظامًا جديدًا لتسجيل الطلبات يوفّر لك نصف ساعة يوميًا، لكن فريق المستودع كله معتاد على النظام الحالي.",
  "opts": [
   [
    "أسأل الفريق عن أثر النظام عليهم، ثم نجرّبه أسبوعًا قبل تعميمه.",
    "up",
    "حسبت العائد لك وللفريق معًا، وجرّبت قبل التعميم، فقلّلت المخاطرة.",
    "ok"
   ],
   [
    "أطبّقه على الجميع من اليوم، فنصف ساعة يوميًا توفير يستحق السرعة.",
    "down",
    "وفّرت نصف ساعة لك، وربما أضعت ساعات على الفريق في التعلّم وتصحيح الأخطاء.",
    "rush"
   ],
   [
    "أُبقي النظام الحالي، فالفريق معتاد عليه والتغيير سيربك العمل.",
    "down",
    "تركت عائدًا حقيقيًا دون أن تحسبه. الخوف من التغيير له تكلفة أيضًا.",
    "avoid"
   ]
  ],
  "why": [
   "لماذا كان سؤال الفريق وتجربة النظام أسبوعًا القرار الأفضل؟",
   [
    "لأنه يكشف أثر النظام على كل من سيستخدمه قبل تعميمه",
    "لأنه أسرع طريقة لتطبيق النظام على الجميع",
    "لأن الفريق هو من يختار النظام في النهاية"
   ]
  ]
 },
 "target": {
  "title": "ثلاثة حلول للتأخير",
  "sit": "تجهيز الطلبات متأخر يوميًا، وأمامك ثلاثة حلول: عامل إضافي، أو وردية مسائية، أو إعادة ترتيب الرفوف.",
  "opts": [
   [
    "أقيّم الحلول الثلاثة بالمعايير نفسها: التكلفة، والوقت، والأثر على التسليم.",
    "up",
    "عندما تحدد معايير واضحة قبل الاختيار، تقارن الحلول بإنصاف لا بالإحساس.",
    "ok"
   ],
   [
    "أبدأ بالعامل الإضافي، لأنه أسرع حل يمكن تنفيذه ويخفف الضغط فورًا.",
    "down",
    "الحل الأسرع ليس الأفضل بالضرورة، وقد تدفع أكثر في حل أثره أقل.",
    "rush"
   ],
   [
    "أختار الوردية المسائية، لأن الحل الأعلى تكلفة يعطي غالبًا أفضل نتيجة.",
    "down",
    "السعر المرتفع ليس معيارًا. الأهم هو العائد مقابل التكلفة.",
    "rush"
   ]
  ],
  "why": [
   "لماذا كان تقييم الحلول الثلاثة بالمعايير نفسها القرار الأفضل؟",
   [
    "لأن المعايير الموحّدة تكشف الحل الأنسب فعلًا",
    "لأنه يكشف الحل الأسرع تنفيذًا فقط",
    "لأنه يختار الحل الذي استخدمته مستودعات أخرى"
   ]
  ]
 },
 "risk": {
  "title": "الطلبية الكبيرة",
  "sit": "أبلغك فريق المبيعات أن عميلًا كبيرًا يطلب مضاعفة كمياته الأسبوع القادم، وطاقة المستودع الحالية لا تكفي إلا لنصفها.",
  "opts": [
   [
    "أرفع للإدارة والمبيعات خطة تسليم على دفعتين، مبنية على طاقتنا وتكلفة العمل الإضافي.",
    "up",
    "وازنت المكسب مقابل المخاطرة، وقدّمت لمن يتفاوض مع العميل خطة واقعية بدل أن تعد بما لا يستطيعه المستودع.",
    "ok"
   ],
   [
    "أؤكد للمبيعات أننا سننفذ الكمية كاملة، ثم نرتب العمل الإضافي خلال الأسبوع.",
    "down",
    "حجم الطلبية ليس هو المكسب. إذا لم تلتزم بالتسليم ستخسر العميل وتدفع غرامات التأخير.",
    "rush"
   ],
   [
    "أعتذر للمبيعات عن الطلبية، لأن طاقة المستودع لا تكفي إلا لنصف الكمية.",
    "down",
    "الاعتذار السريع مثل القبول السريع: قرار بلا حساب، وقد خسرت فرصة حقيقية كان يمكن تنفيذها على دفعتين.",
    "avoid"
   ]
  ],
  "why": [
   "لماذا كانت خطة التسليم على دفعتين هي الأفضل؟",
   [
    "لأنها تحافظ على العميل ولا تتجاوز طاقة المستودع",
    "لأنها تضمن تسليم الكمية كاملة في أسبوع واحد",
    "لأنها تلغي الحاجة إلى أي عمل إضافي"
   ]
  ]
 }
};

  var root = null, st = null, G = null, sfx = {}, muted = false, active = false;
  function snd(n, vol) { if (muted) return; try { var a = sfx[n]; if (!a) a = sfx[n] = new Audio(S + n + '.mp3'); var c = a.cloneNode(); c.volume = (vol == null ? 0.6 : vol) * 0.35; c.play().catch(function () {}); } catch (e) {} }
  function el(tag, cls, html, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
  function ar(n) { return n < 0 ? '\u2066-' + (-n) + '\u2069' : String(n); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function css() {
    var F = '"Noto Kufi Arabic",Inter,sans-serif', s = document.createElement('style'); s.id = 'glcss';
    s.textContent =
      '#gl{position:fixed;inset:0;z-index:9000;background:#0b0b0b;overflow:hidden;direction:rtl;font-family:' + F + ';user-select:none;-webkit-user-select:none}' +
      '#gl .st{position:absolute;left:50%;top:50%;width:1920px;height:1080px;overflow:hidden;background:#0b0b0b url(' + U + 'board2.jpg?v=3) 0 0/1920px 1080px no-repeat}' +
      '#gl .pawn{position:absolute;width:72px;height:108px;margin:-96px 0 0 -36px;z-index:5;background:url(' + U + 'pawn.png) center/contain no-repeat;filter:drop-shadow(0 10px 8px #000a);transition:left .26s ease-in-out,top .26s ease-in-out}' +
      '#gl .pawn.hop{animation:glhop .26s ease-in-out}@keyframes glhop{50%{margin-top:-130px}}' +
      '#gl .pawn.fly{transition:left .9s cubic-bezier(.4,0,.2,1),top .9s cubic-bezier(.4,0,.2,1)}#gl .pawn.fly.fall{transition:left 1.4s cubic-bezier(.5,0,.7,1),top 1.4s cubic-bezier(.5,0,.7,1);filter:drop-shadow(0 0 18px #ff2a2a) drop-shadow(0 0 6px #ff2a2a)}#gl .pawn.fly.rise{filter:drop-shadow(0 0 18px #3dff8a) drop-shadow(0 0 6px #3dff8a)}' +
      '#gl .mark{position:absolute;width:132px;height:104px;margin:-52px 0 0 -66px;border-radius:22px;z-index:3;pointer-events:none;opacity:0;transition:opacity .3s}' +
      '#gl .mark.next{opacity:1;box-shadow:0 0 0 5px #ffd60a,0 0 34px 8px #ffd60a99;animation:glpulse 1.2s infinite}@keyframes glpulse{50%{box-shadow:0 0 0 5px #ffd60a,0 0 14px 2px #ffd60a55}}' +
      '#gl .mark.done{opacity:1}#gl .mark.done b{position:absolute;top:-14px;right:-14px;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;font-size:28px;color:#fff;border:3px solid #fff;box-shadow:0 4px 10px #000a}#gl .mark.done.up b{background:#1db86e}#gl .mark.done.down b{background:#d8262b}' +
      '#gl .hud{position:absolute;right:40px;top:30px;direction:ltr;z-index:8;display:flex;gap:14px;align-items:center}' +
      '#gl .chip{display:flex;align-items:center;gap:10px;height:64px;padding:0 22px 0 14px;border-radius:34px;background:#000000b8;border:1px solid #ffffff30;color:#fff;font-size:28px;font-weight:800;box-shadow:0 8px 24px #0008}' +
      '#gl .chip img{height:48px}#gl .chip small{font-size:18px;color:#ccc;font-weight:700}#gl .chip.bump{animation:glbump .5s}@keyframes glbump{40%{transform:scale(1.18)}}' +
      '#gl .dice.rdy:not(:disabled) img{filter:drop-shadow(0 0 22px #3fc8ff) drop-shadow(0 0 10px #9a5bff)}#gl .dice.gold.rdy:not(:disabled) img{filter:drop-shadow(0 0 24px #ffc83d) drop-shadow(0 0 8px #ffdf7a)}' +
      '#gl .trk{position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:4;pointer-events:none;opacity:0;transition:opacity .35s}#gl .trk.on{opacity:1}#gl .trk.off{opacity:0}#gl .trk .rail{fill:none;stroke:#f2b51e;stroke-width:12;stroke-linecap:round;filter:drop-shadow(0 4px 4px #0009)}#gl .trk .rung{stroke:#f7cc4a;stroke-width:9;stroke-linecap:round}#gl .trk .arc{fill:none;stroke:#ffd60a;stroke-width:10;stroke-dasharray:2 22;stroke-linecap:round;filter:drop-shadow(0 0 10px #ffd60a)}#gl .trk .body{fill:none;stroke:#d8262b;stroke-width:40;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 6px 6px #0009)}#gl .trk .spots{fill:none;stroke:#ff8a6b;stroke-width:8;stroke-dasharray:4 26;stroke-linecap:round}#gl .trk .head{fill:#e12b30;stroke:#9e1a1a;stroke-width:4}#gl .pawn.ride{transition:none;z-index:6}' +
      '#gl .chip .cn{display:block;width:54px;height:40px;flex:none;background:url(' + U + 'coin.png?v=2) center/contain no-repeat}#gl img{max-width:none}#gl .pop{animation:none!important;min-width:0}#gl .fb{flex-direction:row;border:0;width:auto}#gl .pawn{border-radius:0;box-shadow:none}#gl .hud{height:auto;border:0;background:none;-webkit-backdrop-filter:none;backdrop-filter:none;padding:0}#gl .chip img{width:auto;max-width:none;flex:none}' +
      '#gl .side{position:absolute;right:150px;bottom:60px;z-index:8;width:210px;text-align:center}' +
      '#gl .dice{width:190px;height:190px;border:0;padding:0;background:none;cursor:pointer;filter:drop-shadow(0 12px 18px #000c);transition:transform .15s}' +
      '#gl .dice img{width:100%;height:100%;object-fit:contain}#gl .dice:hover{transform:scale(1.05)}#gl .dice:disabled{cursor:default;opacity:.55;transform:none}' +
      '#gl .dice.roll img{animation:glroll .7s ease-out}@keyframes glroll{0%{transform:rotate(0) scale(.8)}60%{transform:rotate(540deg) scale(1.12)}100%{transform:rotate(720deg) scale(1)}}' +
      '#gl .dice.rdy:not(:disabled){animation:glwob 1.6s infinite}@keyframes glwob{0%,70%,100%{transform:none}80%{transform:rotate(-8deg)}90%{transform:rotate(8deg)}}' +
      '#gl .side .t{margin-top:4px;color:#fff;font-size:22px;font-weight:800;text-shadow:0 2px 8px #000}#gl .side .n{position:absolute;left:50%;top:70px;transform:translateX(-50%);font-size:84px;font-weight:900;color:#fff;-webkit-text-stroke:3px #000;opacity:0;pointer-events:none}#gl .side .n.on{animation:glnum 1.1s forwards}@keyframes glnum{20%{opacity:1;top:20px}80%{opacity:1}100%{opacity:0;top:0}}' +
      '#gl .x{position:absolute;bottom:26px;z-index:20;height:54px;padding:0 22px;border-radius:28px;border:1px solid #ffffff55;background:#000000aa;color:#fff;font:700 20px ' + F + ';cursor:pointer}#gl .x.ex{left:110px}#gl .x.snd{left:28px}#gl .x:hover{background:#eb2027}' +
      '#gl .gltip{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);z-index:8;padding:10px 26px;border-radius:30px;background:#000000c0;color:#fff;font-size:24px;font-weight:700;white-space:nowrap;transition:opacity .3s;opacity:0}' +
      '#gl .banner{position:absolute;left:50%;top:15%;z-index:30;transform:translate(-50%,-50%) scale(.6);opacity:0;padding:22px 60px;border-radius:30px;font-size:64px;font-weight:900;color:#fff;text-shadow:0 4px 14px #000;pointer-events:none;white-space:nowrap;transition:opacity .25s,transform .25s}' +
      '#gl .banner.on{opacity:1;transform:translate(-50%,-50%) scale(1)}#gl .banner.up{background:linear-gradient(#21b26bdd,#127a46dd)}#gl .banner.down{background:linear-gradient(#e33b3bdd,#9e1a1add)}#gl .banner.stay{background:linear-gradient(#d39a1bdd,#8f6408dd)}#gl .banner.gold{background:linear-gradient(#e8b52add,#a8730add)}#gl .banner small{display:block;font-size:30px;font-weight:700;text-align:center}' +
      /* السؤال بوب أب */
      '#gl .pdim{position:absolute;inset:0;z-index:19;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}#gl .pdim.on{opacity:.6}#gl .pop{position:absolute;left:370px;top:120px;width:1180px;z-index:20;box-sizing:border-box;padding:34px 42px 30px;border-radius:30px;background:linear-gradient(135deg,#0b1a2cf2,#150e2ef2) padding-box,linear-gradient(90deg,#2fd2ff,#a35bff) border-box;border:3px solid transparent;box-shadow:-14px 0 40px #2fd2ff55,14px 0 40px #a35bff55,0 30px 90px #000d,inset 0 1px 0 #ffffff22;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:#fff;transform:scale(.06);opacity:0;transition:transform .45s cubic-bezier(.2,.9,.3,1.15),opacity .3s,top .25s ease}' +
      '#gl .pop.on{transform:none;opacity:1}#gl .pop.off{transform:scale(.06);opacity:0;transition:transform .35s ease-in,opacity .35s}' +
      '#gl .pop .kind{display:inline-flex;align-items:center;gap:10px;padding:6px 20px;border-radius:12px;background:linear-gradient(#9b6bff,#6b3fd6);border:1px solid #d7c4ff;box-shadow:0 0 16px #8a5bff88,inset 0 1px 0 #ffffff66;font-size:20px;font-weight:800}' +
      '#gl .pop h2{margin:14px 0 6px;font-size:40px;font-weight:900;text-shadow:0 0 16px #5fd3ff66}#gl .pop .sit{margin:0 0 20px;font-size:28px;line-height:1.65;color:#e9e9e9}' +
      '#gl .o{display:flex;align-items:center;gap:16px;width:100%;margin:0 0 12px;padding:16px 20px;border-radius:18px;border:2px solid #9fdcff33;background:#ffffff0a;color:#fff;font:700 26px/1.55 ' + F + ';text-align:right;cursor:pointer;transition:background .2s,border-color .2s,opacity .3s}' +
      '#gl .o:hover:not(:disabled){background:#49d3ff1a;border-color:#49d3ff;box-shadow:0 0 18px #49d3ff55}#gl .o em{flex:none;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:23px;background:#2fd2ff1f;border:2px solid #8fe4ff99}' +
      '#gl .o:disabled{cursor:default}#gl .o.dim{opacity:.35}#gl .o.up{border-color:#2fd07f;background:#1db86e;color:#fff;box-shadow:0 0 0 4px #2fd07f55,0 0 30px #2fd07f88}#gl .o.down{border-color:#ff5252;background:#d8262b;color:#fff;box-shadow:0 0 0 4px #ff525255,0 0 30px #ff525288}#gl .o.stay{border-color:#f0b429;background:#c98a0e;color:#fff}#gl .o.best{border-color:#2fd07f;background:#1db86e33;box-shadow:0 0 0 3px #2fd07f88,0 0 22px #2fd07f66;opacity:1}' +
      '#gl .fb{display:none;align-items:flex-start;gap:20px;margin-top:6px;padding:18px 22px;border-radius:18px;background:#00000070;font-size:25px;line-height:1.65}#gl .fb.on{display:flex}' +
      '#gl .fb img{width:96px;height:96px;object-fit:contain;flex:none;align-self:center}#gl .fb b{display:block;font-size:30px;margin-bottom:4px}#gl .fb.up b{color:#3be08f}#gl .fb.down b{color:#ff6b6b}#gl .fb.stay b{color:#ffc53d}' +
      '#gl .go{display:none;margin:18px auto 0;min-width:300px;height:70px;border:1px solid #c9eaff;border-radius:36px;background:linear-gradient(90deg,#1ec8ff,#8a4dff);box-shadow:0 0 22px #4fb8ff88,inset 0 1px 0 #ffffff66;color:#fff;font:800 28px ' + F + ';cursor:pointer}#gl .go.on{display:block}#gl .go:hover{filter:brightness(1.12)}' +
      '#gl .hg{position:absolute;left:-150px;top:40px;width:120px;text-align:center;color:#fff;font-size:34px;font-weight:900;text-shadow:0 2px 8px #000}#gl .hg img{width:110px;transition:transform .6s}#gl .hg.low{color:#ff5252}#gl .hg.low img{animation:glshake .5s infinite}@keyframes glshake{25%{transform:rotate(-6deg)}75%{transform:rotate(6deg)}}' +
      '#gl .glcoin{display:block!important;position:absolute;z-index:45;width:96px;height:96px;object-fit:contain;pointer-events:none;filter:drop-shadow(0 0 14px #ffd24a) drop-shadow(0 6px 8px #000a);animation:glcoinpop .35s ease-out}#gl .glcoin.gf{transition:left .8s cubic-bezier(.5,0,.3,1),top .8s cubic-bezier(.6,-0.3,.3,1),transform .8s;transform:scale(.6)}@keyframes glcoinpop{0%{transform:scale(.2);opacity:0}70%{transform:scale(1.25);opacity:1}100%{transform:scale(1)}}' +
      '#gl .vid{position:absolute;inset:0;z-index:60;background:#000;opacity:0;transition:opacity .35s}#gl .vid.on{opacity:1}#gl .vid video{width:100%;height:100%;object-fit:cover;display:block}#gl .vid .skip{position:absolute;left:28px;bottom:26px;padding:12px 26px;border-radius:30px;border:0;background:#000000a8;color:#fff;font:700 24px ' + F + ';cursor:pointer}' +
      '#gl .ov{position:absolute;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;background:#000000b8}' +
      '#gl .card{width:1180px;max-height:1000px;box-sizing:border-box;padding:40px 52px;border-radius:34px;background:linear-gradient(#151922,#0c0e13);border:2px solid #ffffff26;box-shadow:0 40px 100px #000;color:#fff}' +
      '#gl .card h1{margin:0;font-size:60px;font-weight:900}#gl .card h1 small{display:block;margin-top:6px;font-size:24px;color:#ffd60a;font-weight:700}' +
      '#gl .card h3{margin:22px 0 10px;font-size:28px;color:#ffd60a}#gl .card ul,#gl .card ol{margin:0;padding:0 34px 0 0;font-size:24px;line-height:1.75}' +
      '#gl .sk{display:flex;gap:12px;flex-wrap:wrap;margin-top:14px}#gl .sk span{padding:8px 20px;border-radius:26px;background:#ffffff17;border:1px solid #ffffff40;font-size:22px;font-weight:700}' +
      '#gl .rules{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:10px}#gl .rules div{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:18px;background:#ffffff0f;font-size:21px;font-weight:700;line-height:1.45}#gl .rules img{width:70px;flex:none}' +
      '#gl .btns{display:flex;gap:18px;margin-top:28px}#gl .gb{flex:1;height:84px;border-radius:44px;border:1px solid #c9eaff;background:linear-gradient(90deg,#1ec8ff,#8a4dff);box-shadow:0 0 22px #4fb8ff88,inset 0 1px 0 #ffffff66;color:#fff;font:800 32px ' + F + ';cursor:pointer}#gl .gb.sec{background:transparent;border:2px solid #ffffff66;box-shadow:none}#gl .gb:hover{filter:brightness(1.12)}' +
      '#gl .res{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:18px 0 12px}#gl .res div{padding:16px;border-radius:20px;background:#ffffff10;text-align:center}#gl .res b{display:block;font-size:46px}#gl .res span{font-size:21px;color:#ccc}' +
      '#gl .log{display:grid;grid-template-columns:1fr 1fr;gap:8px}#gl .log div{display:flex;justify-content:space-between;gap:20px;padding:10px 18px;border-radius:14px;background:#ffffff0c;font-size:22px}#gl .log .up{color:#3be08f}#gl .log .down{color:#ff6b6b}#gl .log .stay{color:#ffc53d}' +
      '#gl .chip.rlc{white-space:nowrap;font-size:24px;gap:8px;direction:rtl}#gl .chip.rlc small{font-size:20px;color:#ffd60a}#gl .role-b{display:inline-flex;align-items:center;gap:12px;margin-top:16px;padding:10px 22px;border-radius:18px;background:#eb202722;border:1px solid #eb2027aa;font-size:26px;font-weight:800}#gl .role-b small{color:#ffd60a;font-size:22px}#gl .tu{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:20px 46px;border-radius:26px;background:#d8262bee;color:#fff;font-size:44px;font-weight:900;z-index:5;box-shadow:0 20px 60px #000c}' +
      '#gl .card.neo{position:relative;width:1180px;height:827px;padding:0;border:0;border-radius:0;box-shadow:none;background:url(' + U + 'panel.png?v=1) 0 0/100% 100% no-repeat}#gl .neo .nt{position:absolute;left:276px;width:627px;top:22px;height:122px;display:flex;align-items:center;justify-content:center;font-size:58px;font-weight:900;text-shadow:0 0 18px #5fd3ff88,0 3px 8px #000}#gl .neo .nr{position:absolute;left:455px;width:270px;top:164px;height:64px;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:800;text-shadow:0 2px 6px #0008}#gl .neo .nb{position:absolute;left:70px;right:70px;top:250px;bottom:40px;display:flex;flex-direction:column}#gl .neo .nm{text-align:center;font-size:21px;color:#cfe8ff}#gl .neo .nm b{color:#fff}#gl .neo .sk{justify-content:center;margin-top:10px}#gl .neo .sk span{background:#7fd6ff1a;border-color:#7fd6ff66;font-size:20px;padding:6px 18px}#gl .neo h3{margin:14px 0 6px;font-size:24px;color:#9fe3ff}#gl .neo ul{font-size:21px;line-height:1.65}#gl .neo .rules{gap:12px;margin-top:4px}#gl .neo .rules div{background:#ffffff0d;border:1px solid #9fdcff40;border-radius:16px;font-size:19px;padding:10px 12px;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}#gl .neo .rules img{width:58px}#gl .neo .btns{margin-top:auto;justify-content:center}#gl .neo .gb{flex:0 0 340px;height:72px;font-size:28px}#gl .neo .gb.st0{background:linear-gradient(90deg,#1ec8ff,#8a4dff);box-shadow:0 0 22px #4fb8ff88,inset 0 1px 0 #ffffff66;border:1px solid #c9eaff}#gl .neo .gb.sec{background:#ffffff0a;border:2px solid #cfe3ffaa}' +
      '#gl .card.rz{background:linear-gradient(135deg,#0b1a2cf5,#150e2ef5) padding-box,linear-gradient(90deg,#2fd2ff,#a35bff) border-box;border:3px solid transparent;box-shadow:-16px 0 44px #2fd2ff55,16px 0 44px #a35bff55,0 40px 100px #000}#gl .rz h1{text-shadow:0 0 18px #5fd3ff66}#gl .rz h1 small{color:#9fe3ff}#gl .rz .res div,#gl .rz .log div,#gl .rz .note{background:#ffffff0a;border:1px solid #9fdcff33}#gl .rz .gb{background:linear-gradient(90deg,#1ec8ff,#8a4dff);box-shadow:0 0 22px #4fb8ff88,inset 0 1px 0 #ffffff66;border:1px solid #c9eaff}#gl .rz .gb.sec{background:#ffffff0a;border:2px solid #cfe3ffaa;box-shadow:none}' +
      '#gl .stars{display:flex;gap:10px;justify-content:center;margin:6px 0 0;font-size:64px;line-height:1}#gl .stars i{font-style:normal;color:#ffffff2a}#gl .stars i.on{color:#ffc83d;text-shadow:0 0 18px #ffb20088}#gl .rz .gb.sec{background:#ffffff0a;border:2px solid #cfe3ffaa;box-shadow:none}' +
      '#gl .neo .nm{font-size:30px!important;margin-top:18px}#gl .neo .sk{margin-top:22px}#gl .neo .sk span{font-size:24px!important;padding:8px 22px!important}#gl .neo .sk .du{background:#ffffff12;border-color:#ffffff40}#gl .neo .rules.big{margin-top:34px;gap:16px}#gl .neo .rules.big div{flex-direction:column;text-align:center;justify-content:flex-start;font-size:25px;line-height:1.5;padding:18px 16px;min-height:200px}#gl .neo .rules.big img{width:84px}' +
      '#gl .note{margin-top:16px;padding:14px 20px;border-radius:16px;background:#ffffff10;font-size:23px;line-height:1.7}';
    document.head.appendChild(s);
  }
  function fit() { if (!st) return; var k = Math.min(innerWidth / 1920, innerHeight / 1080); st.style.transform = 'translate(-50%,-50%) scale(' + k + ')'; }

  function build() {
    if (root) return;
    if (!document.getElementById('glcss')) css();
    root = el('div', '', null, document.body); root.id = 'gl';
    st = el('div', 'st', null, root);
    var E = G.els = {};
    E.marks = {};
    Object.keys(RED).forEach(function (i) { var m = el('div', 'mark', '<b></b>', st); m.style.left = P[i][0] + 'px'; m.style.top = P[i][1] + 'px'; E.marks[i] = m; });
    E.pawn = el('div', 'pawn', null, st);
    E.hud = el('div', 'hud', '<div class="chip coins"><i class="cn"></i><span>0</span><small>عملة</small></div><div class="chip prog"><span></span></div><div class="chip rlc"><small>دورك:</small><span></span></div>', st);
    E.hud.querySelector(".rlc span").textContent = ROLE;
    E.side = el('div', 'side', '<button type="button" class="dice" aria-label="ارمِ النرد"><img src="' + U + 'die_neo.png?v=1" alt=""></button><div class="t"></div><div class="n"></div>', st);
    E.dice = E.side.querySelector('.dice'); E.dice.onclick = roll;
    E.tip = el('div', 'gltip', '', st);
    E.banner = el('div', 'banner', '', st);
    var ex = el('button', 'x ex', '✕ خروج', st); ex.type = 'button'; ex.onclick = quit;
    var sb = el('button', 'x snd', '🔊', st); sb.type = 'button'; sb.onclick = function () { muted = !muted; sb.textContent = muted ? '🔇' : '🔊'; };
    fit(); addEventListener('resize', fit);
  }
  function destroy() { if (G && G.timer) clearInterval(G.timer); if (root) root.remove(); root = st = null; G = null; removeEventListener('resize', fit); }
  function quit() { destroy(); try { location.hash = 'library'; } catch (e) {} }

  function newRun() { return { pos: 0, coins: 0, done: {}, log: [], streak: 0, gold: false, busy: false, ups: 0, closed: 0, goldSeen: false, goldNew: false }; }
  function place(i) { var p = G.els.pawn; p.style.left = P[i][0] + 'px'; p.style.top = P[i][1] + 'px'; }
  function nextRed(from) { for (var i = from + 1; i <= LAST; i++) if (RED[i] && !G.run.done[i]) return i; return -1; }
  function refresh() {
    var E = G.els, r = G.run, n = r.closed;
    E.hud.querySelector('.coins span').textContent = ar(G.cs != null ? G.cs : r.coins);
    E.hud.querySelector('.prog span').textContent = 'القرار ' + Math.min(n + 1, 6) + ' من 6';
    var nx = nextRed(r.pos);
    Object.keys(E.marks).forEach(function (i) { var m = E.marks[i]; m.className = 'mark' + (r.done[i] ? ' done ' + r.done[i] : (+i === nx ? ' next' : '')); m.querySelector('b').textContent = r.done[i] ? (r.done[i] === 'up' ? '✔' : '✖') : ''; });
    E.side.querySelector('img').src = U + (r.gold ? 'die_neo_gold.png?v=2' : 'die_neo.png?v=1'); E.dice.classList.toggle('gold', !!r.gold);
    E.side.querySelector('.t').textContent = r.gold ? 'نرد ذهبي!' : '';
  }
  function tip(t) { G.els.tip.textContent = t; G.els.tip.style.opacity = t ? 1 : 0; }
  function banner(t, cls, sub, ms) { var b = G.els.banner; b.className = 'banner ' + cls; b.innerHTML = t + (sub ? '<small>' + sub + '</small>' : ''); void b.offsetWidth; b.classList.add('on'); clearTimeout(G.banT); G.banT = setTimeout(function () { b.classList.remove('on'); }, ms || 1500); }
  function coins(d, fromXY, cb) {
    var r = G.run, E = G.els, from = G.cs != null ? G.cs : r.coins; r.coins = r.coins + d;
    clearInterval(G.csT); G.cs = from; refresh();
    function bump() { var c = E.hud.querySelector('.coins'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
    function done() { G.cs = null; refresh(); if (cb) setTimeout(cb, 250); }
    if (d < 0) snd('coin_down', 0.7);
    if (d <= 0) {
      G.csT = setInterval(function () { if (!G) return; if (G.cs > r.coins) G.cs--; refresh(); bump(); if (G.cs <= r.coins) { clearInterval(G.csT); done(); } }, 170);
      return;
    }
    var ic = E.hud.querySelector('.coins .cn').getBoundingClientRect(), sr = st.getBoundingClientRect(), kk = sr.width / 1920;
    var tx = (ic.left + ic.width / 2 - sr.left) / kk, ty = (ic.top + ic.height / 2 - sr.top) / kk, n = 0;
    for (var q = 0; q < d; q++) (function (q) {
      setTimeout(function () {
        if (!G || !st) return;
        var f = el('img', 'glcoin', null, st); f.src = U + 'coin.png?v=2';
        f.style.left = (fromXY[0] - 48 + q * 30) + 'px'; f.style.top = (fromXY[1] - 48) + 'px';
        requestAnimationFrame(function () { requestAnimationFrame(function () { f.classList.add('gf'); f.style.left = (tx - 48) + 'px'; f.style.top = (ty - 48) + 'px'; }); });
        setTimeout(function () { if (!G) return; f.remove(); snd('coin', 0.7); G.cs++; refresh(); bump(); if (++n === d) done(); }, 820);
      }, q * 320);
    })(q);
  }

  function vert(i, d) { /* المربع اللي فوق/تحت نفس العمود */
    var row = Math.floor(i / 7) + d; if (row < 0) row = Math.floor(i / 7) + (d < -1 ? d + 1 : d); if (row < 0) return Math.max(0, i - 3); if (row > 4) return LAST;
    var best = row * 7, bd = 1e9; for (var j = row * 7; j < row * 7 + 7; j++) { var dd = Math.abs(P[j][0] - P[i][0]); if (dd < bd) { bd = dd; best = j; } } return best;
  }
  /* ---------- حركة السلم / التعبان على مسار مرسوم ---------- */
  function track(from, to, kind, cb) {
    var a = P[from], b = P[to], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, NS = 'http://www.w3.org/2000/svg';
    var sv = document.createElementNS(NS, 'svg'); sv.setAttribute('class', 'trk ' + kind); sv.setAttribute('viewBox', '0 0 1920 1080'); st.appendChild(sv);
    var arc = kind === 'up' && Math.abs(dy) < 60, pts = [], N = 80, amp = kind === 'down' ? 34 : 0, waves = kind === 'down' ? Math.max(2, Math.round(L / 90)) : 1;
    for (var k = 0; k <= N; k++) { var t = k / N, w = amp * Math.sin(t * Math.PI * waves) * Math.sin(t * Math.PI), hy = arc ? -Math.min(170, Math.min(a[1], b[1]) - 120) * Math.sin(t * Math.PI) : 0; pts.push([a[0] + dx * t + nx * w, a[1] - 40 + dy * t + ny * w + hy]); }
    function pathD(o) { return pts.map(function (p, k) { return (k ? 'L' : 'M') + (p[0] + nx * o).toFixed(1) + ' ' + (p[1] + ny * o).toFixed(1); }).join(' '); }
    function mk(tag, at) { var e = document.createElementNS(NS, tag); for (var q in at) e.setAttribute(q, at[q]); sv.appendChild(e); return e; }
    var parts = [];
    if (arc) {
      parts.push(mk('path', { d: pathD(0), 'class': 'arc' }));
    } else if (kind === 'up') {
      parts.push(mk('path', { d: pathD(-26), 'class': 'rail' }), mk('path', { d: pathD(26), 'class': 'rail' }));
      for (var r = 30; r < L - 10; r += 48) { var t2 = r / L, x = a[0] + dx * t2, y = a[1] - 40 + dy * t2; parts.push(mk('line', { x1: x - nx * 26, y1: y - ny * 26, x2: x + nx * 26, y2: y + ny * 26, 'class': 'rung' })); }
    } else {
      parts.push(mk('path', { d: pathD(0), 'class': 'body' }), mk('path', { d: pathD(0), 'class': 'spots' }));
      var hd = mk('circle', { cx: pts[0][0], cy: pts[0][1], r: 30, 'class': 'head' }); parts.push(hd);
      mk('circle', { cx: pts[0][0] - 10, cy: pts[0][1] - 8, r: 7, fill: '#fff' }); mk('circle', { cx: pts[0][0] + 10, cy: pts[0][1] - 8, r: 7, fill: '#fff' });
      mk('circle', { cx: pts[0][0] - 10, cy: pts[0][1] - 7, r: 3.5, fill: '#111' }); mk('circle', { cx: pts[0][0] + 10, cy: pts[0][1] - 7, r: 3.5, fill: '#111' });
    }
    var p = G.els.pawn; p.classList.remove('fly', 'hop'); p.classList.add('ride', kind === 'up' ? 'rise' : 'fall');
    var T0 = null, DUR = kind === 'down' ? 1700 : 1500, GROW = 450;
    requestAnimationFrame(function () { sv.classList.add('on'); });
    function step(ts) {
      if (!G) return; if (T0 === null) T0 = ts; var e = ts - T0;
      if (e > GROW) { var t = Math.min(1, (e - GROW) / DUR), u = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, idx = u * N, i0 = Math.floor(idx), i1 = Math.min(N, i0 + 1), f = idx - i0;
        p.style.left = (pts[i0][0] + (pts[i1][0] - pts[i0][0]) * f) + 'px'; p.style.top = (pts[i0][1] + 40 + (pts[i1][1] - pts[i0][1]) * f) + 'px';
        if (t >= 1) { G.run.pos = to; place(to); p.classList.remove('ride', 'rise', 'fall'); sv.classList.add('off'); setTimeout(function () { sv.remove(); }, 500); return cb && cb(); } }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- النرد والمشي ---------- */
  function setDice(on) { var d = G.els.dice; d.disabled = !on; d.classList.toggle('rdy', on); }
  function roll() {
    var r = G.run; if (r.busy) return; r.busy = true; setDice(false); tip('');
    var n = r.gold ? 4 + Math.floor(Math.random() * 3) : 1 + Math.floor(Math.random() * 6);
    r.gold = false; var E = G.els;
    E.dice.classList.remove('roll'); void E.dice.offsetWidth; E.dice.classList.add('roll'); snd('click', 0.5);
    setTimeout(function () {
      if (!G) return; var nn = E.side.querySelector('.n'); nn.textContent = ar(n); nn.classList.remove('on'); void nn.offsetWidth; nn.classList.add('on');
      refresh();
      var stop = nextRed(r.pos), target = Math.min(r.pos + n, LAST);
      if (stop >= 0 && stop < target) target = stop;          /* وقفة إجبارية عند أول مربع قرار */
      walk(target, function () { arrive(); });
    }, 750);
  }
  function walk(to, cb) {
    var r = G.run, p = G.els.pawn; p.classList.remove('fly');
    (function step() {
      if (!G) return; if (r.pos === to) return cb();
      r.pos += r.pos < to ? 1 : -1; place(r.pos); p.classList.remove('hop'); void p.offsetWidth; p.classList.add('hop'); snd('click', 0.25);
      setTimeout(step, 300);
    })();
  }
  function fly(to, cb) { var r = G.run, p = G.els.pawn, dn = to < r.pos; p.classList.add('fly'); p.classList.add(dn ? 'fall' : 'rise'); r.pos = to; place(to); setTimeout(function () { if (!G) return; p.classList.remove('fly', 'fall', 'rise'); cb(); }, dn ? 1450 : 950); }
  var LAD = {"10": 13, "16": 19, "21": 26, "29": 30, "34": 37, "39": 44}, SNK = {"10": 1, "16": 7, "21": 14, "29": 18, "34": 25, "39": 32};
  function slide(to, up, cb) { /* القطعة بتمشي على السلم/التعبان المرسوم على اللوحة */
    var r = G.run, p = G.els.pawn; snd(up ? 'whoosh' : 'boom', 0.5); p.classList.add('fly', up ? 'rise' : 'fall'); r.pos = to; place(to);
    setTimeout(function () { if (!G) return; p.classList.remove('fly', 'fall', 'rise'); cb(); }, up ? 950 : 1450);
  }
  function lostNow() { /* الخسارة بثلاثة قرارات مكلفة فقط */
    return G.run.log.filter(function (x) { return x.k === 'down'; }).length >= 3;
  }
  function arrive() {
    var r = G.run;
    if (RED[r.pos] && !r.done[r.pos]) return ask(r.pos);
    for (var j = 0; j < r.pos; j++) if (RED[j] && !r.done[j]) return ask(j); /* مربع قرار عدّى عليه بالسلم */
    if (r.pos >= LAST) return finish(lostNow());
    r.busy = false; refresh(); setDice(true);
  }

  /* ---------- السؤال بوب أب من نفس المربع ---------- */
  function ask(i) {
    var E = G.els, r = G.run, key = RED[i], q = Q[key], T = 60;
    snd('whoosh_q', 0.5);
    var pdim = el('div', 'pdim', '', st);
    var pop = el('div', 'pop', '', st);
    pop.remove = function () { pdim.classList.remove('on'); setTimeout(function () { if (pdim.parentNode) pdim.parentNode.removeChild(pdim); }, 320); if (pop.parentNode) pop.parentNode.removeChild(pop); };
    pop.style.transformOrigin = (P[i][0] - 330) + 'px ' + (P[i][1] - 120) + 'px';
    pop.innerHTML = '<div class="hg"><img src="' + U + 'hourglass.png" alt=""><div class="s"></div></div><span class="kind"></span><h2></h2><p class="sit"></p><div class="os"></div><div class="fb"><img alt=""><div><b></b><span></span></div></div><button type="button" class="go">تابع ←</button>';
    pop.querySelector('.kind').textContent = SQ[key]; pop.querySelector('h2').textContent = q.title; pop.querySelector('.sit').textContent = q.sit;
    var os = pop.querySelector('.os'), hg = pop.querySelector('.hg'), fb = pop.querySelector('.fb'), go = pop.querySelector('.go'), left = T, picked = false, bestBtn = null;
    shuffle(q.opts).forEach(function (o, k) {
      var b = el('button', 'o', '<em>' + ['أ', 'ب', 'ج'][k] + '</em><span></span>', os); b.type = 'button'; b.querySelector('span').textContent = o[0];
      if (o[1] === 'up') bestBtn = b;
      b.onclick = function () { if (picked) return; picked = true; stopT(); result(o, b); };
    });
    var pt = Math.max(24, Math.round((1080 - pop.offsetHeight) / 2)); pop.style.top = pt + 'px'; pop.style.transformOrigin = (P[i][0] - 370) + 'px ' + (P[i][1] - pt) + 'px';
    requestAnimationFrame(function () { pdim.classList.add('on'); pop.classList.add('on'); });
    if (window.ResizeObserver) new ResizeObserver(function () { var t2 = Math.max(16, Math.round((1080 - pop.offsetHeight) / 2)); pop.style.top = t2 + 'px'; }).observe(pop);
    new MutationObserver(function () { pdim.classList.toggle('on', pop.classList.contains('on')); }).observe(pop, { attributes: true, attributeFilter: ['class'] });
    function tick() { hg.querySelector('.s').textContent = ar(left); hg.classList.toggle('low', left <= 5); }
    tick(); G.timer = setInterval(function () { if (!G || picked) return; left--; tick(); if (left <= 5 && left > 0) snd('click', 0.5); if (left <= 0) { stopT(); if (!picked) { picked = true; result(null, null); } } }, 1000);
    function stopT() { clearInterval(G.timer); G.timer = null; hg.style.visibility = 'hidden'; }
    function showFb(cls, img, head, text) {
      fb.className = 'fb on ' + cls; fb.querySelector('img').src = U + img;
      fb.querySelector('b').textContent = head; fb.querySelector('span').textContent = text;
      go.classList.add('on');
    }

    function result(o, b) {
      var timeout = !o; if (timeout) o = ['', 'down', '', 'avoid'];
      var k = o[1];
      [].forEach.call(os.querySelectorAll('.o'), function (x) { x.disabled = true; if (x !== b && x !== bestBtn) x.classList.add('dim'); });
      if (b) b.classList.add(k);
      if (k !== 'up' && bestBtn) bestBtn.classList.add('best');
      r.done[i] = k; r.log.push({ t: q.title, k: k, why: null, ty: o[3] || (k === 'up' ? 'ok' : 'rush') });
      snd(k === 'up' ? 'good' : 'buzz', 0.6);
      if (timeout) showFb('down', 'hourglass.png', '⌛ انتهى الوقت دون قرار  −2 عملة', 'التأخر في القرار له تكلفة، فستنزل مع الثعبان. الإجابة الأفضل مُظلَّلة باللون الأخضر.');
      else if (k === 'up') showFb('up', 'coin.png?v=2', '✔ قرار مدروس  +3 عملات', o[2]);
      else showFb('down', o[3] === 'avoid' ? 'hourglass.png' : 'card_cost.png', (o[3] === 'avoid' ? '⏳ تأجيل مكلف' : '✖ حل سريع مكلف') + '  −2 عملة', o[2] + ' الإجابة الأفضل مُظلَّلة باللون الأخضر.');
      refresh();
      go.onclick = function () {
        go.onclick = null; go.classList.remove('on');
        var dest = k === 'up' ? LAD[i] : SNK[i];
        pop.classList.remove('on'); pop.classList.add('off');
        setTimeout(function () { if (!G) return; slide(dest, k === 'up', function () {
          refresh();
          if (k === 'up') {
            r.ups++;
            setTimeout(function () { if (!G) return; coins(3, [P[r.pos][0], P[r.pos][1] - 70], function () {
              setTimeout(function () { if (!G) return; pop.classList.remove('off'); pop.classList.add('on'); why(); }, 150 + (window.__glWhyDelay ? window.__glWhyDelay : 0));
            }); }, 500);
          } else { r.streak = 0; pop.remove(); coins(-2, null, next); }
        }); }, 350);
      };
    }
    function why() {
      var w = q.why, ok = w[1][0];
      pop.querySelector('.kind').textContent = '✔ قرار مدروس +3 عملات · أجب عن «لماذا؟» واكسب عملة إضافية';
      pop.querySelector('h2').textContent = w[0]; pop.querySelector('.sit').textContent = '';
      os.innerHTML = ''; fb.className = 'fb'; go.classList.remove('on');
      var okBtn = null, wl = T, wdone = false;
      hg.style.visibility = ''; hg.querySelector('.s').textContent = ar(wl); hg.classList.remove('low');
      G.timer = setInterval(function () { if (!G || wdone) return; wl--; hg.querySelector('.s').textContent = ar(wl); hg.classList.toggle('low', wl <= 5); if (wl <= 5 && wl > 0) snd('click', 0.5); if (wl <= 0) whyTimeout(); }, 1000);
      function whyStop() { wdone = true; clearInterval(G.timer); G.timer = null; hg.style.visibility = 'hidden'; }
      function whyTimeout() {
        whyStop();
        [].forEach.call(os.querySelectorAll('.o'), function (x) { x.disabled = true; if (x !== okBtn) x.classList.add('dim'); });
        if (okBtn) okBtn.classList.add('best'); r.log[r.log.length - 1].why = false; r.streak = 0;
        snd('buzz', 0.4);
        showFb('down', 'hourglass.png', '⌛ انتهى الوقت', 'السبب الصحيح: ' + ok + '.');
        go.onclick = function () { go.onclick = null; close(null); };
      }
      shuffle(w[1]).forEach(function (t, kk) {
        var b = el('button', 'o', '<em>' + ['أ', 'ب', 'ج'][kk] + '</em><span></span>', os); b.type = 'button'; b.querySelector('span').textContent = t;
        if (t === ok) okBtn = b;
        b.onclick = function () {
          if (wdone) return; whyStop();
          var good = t === ok; [].forEach.call(os.querySelectorAll('.o'), function (x) { x.disabled = true; if (x !== b && x !== okBtn) x.classList.add('dim'); });
          b.classList.add(good ? 'up' : 'down'); if (!good) okBtn.classList.add('best'); r.log[r.log.length - 1].why = good; if (good) { r.streak++; if (r.streak >= 2) { r.gold = true; r.streak = 0; if (!r.goldSeen) { r.goldSeen = true; r.goldNew = true; } } } else r.streak = 0;
          snd(good ? 'good' : 'buzz', good ? 0.5 : 0.4);
          showFb(good ? 'up' : 'down', good ? 'coin.png?v=2' : 'card_q.png?v=2', good ? '✔ إجابة صحيحة  +1 عملة' : '✖ ليس هذا هو السبب',
            good ? 'أحسنت، هذا هو السبب الذي يجعل القرار أفضل.' : 'السبب الصحيح: ' + ok + '.');
          go.onclick = function () { go.onclick = null; close(good ? function () { coins(1, [P[r.pos][0], P[r.pos][1] - 70], next); } : null); };
        };
      });
    }
    function close(then) {
      pop.classList.remove('on'); pop.classList.add('off'); setTimeout(function () { pop.remove(); }, 380);
      setTimeout(then || next, then ? 550 : 420);
    }
    function next() {
      if (!G) return; r.closed++; refresh();
      if (r.log.filter(function (x) { return x.k === 'down'; }).length >= 3) return finish(true);
      if (r.goldNew) { r.goldNew = false; banner('قراران مدروسان متتاليان!', 'gold', 'النرد الذهبي يقدّمك من 4 إلى 6 خطوات.', 3000); }
      arrive();
    }
  }

  /* ---------- النهاية ---------- */
  function playVid(name, cb) {
    var w = el('div', 'vid', '<video playsinline preload="auto"></video><button type="button" class="skip">تخطَّ ⏭</button>', st), v = w.querySelector('video'), ended = false;
    v.src = V + name + '?v=19'; v.muted = muted;
    function end() { if (ended) return; ended = true; try { v.pause(); } catch (e) {} w.classList.remove('on'); setTimeout(function () { w.remove(); }, 380); cb && cb(); }
    w.querySelector('.skip').onclick = end; v.onended = end; v.onerror = end;
    requestAnimationFrame(function () { w.classList.add('on'); });
    v.play().catch(function () { v.muted = true; v.play().catch(end); });
  }
  function finish(lost) {
    var r = G.run; tip(''); setDice(false);
    if (lost) { snd('buzz', 0.8); banner('✖ خسرت اللعبة', 'down', '3 قرارات مكلفة', 2200); }
    else { snd('good', 0.8); banner('🏆 وصلت إلى القمة!', 'up', '', 1800); }
    setTimeout(function () {
      if (!G) return;
      var u = r.log.filter(function (x) { return x.k === 'up'; }).length, d = r.log.filter(function (x) { return x.k === 'down'; }).length, s2 = r.log.length - u - d;
      var rush = r.log.filter(function (x) { return x.k === 'down' && x.ty === 'rush'; }).length, avd = d - rush;
      playVid(lost ? 'outro_lose.mp4' : u >= 5 ? 'outro_good.mp4' : rush >= avd ? 'outro_rush.mp4' : 'outro_avoid.mp4', function () { if (G) card(); });
    }, 1900);
    function card() {
      var ups = r.log.filter(function (x) { return x.k === 'up'; }).length, downs = r.log.filter(function (x) { return x.k === 'down'; }).length, stays = r.log.filter(function (x) { return x.k === 'down' && x.ty === 'avoid'; }).length, whys = r.log.filter(function (x) { return x.why; }).length; downs -= stays;
      var ov = el('div', 'ov', '<div class="card rz"><h1>' + (lost ? 'خسرت اللعبة' : 'نتيجة اللعبة') + '<small>تحليل التكلفة والعائد · تقييم الحلول</small></h1><div class="res"></div><div class="log"></div><div class="note"></div><div class="btns"><button type="button" class="gb">العب مرة أخرى</button><button type="button" class="gb sec">العودة إلى المكتبة</button></div></div>', st);
      var stars = lost ? 0 : r.coins >= 20 ? 3 : r.coins >= 12 ? 2 : 1;
      if (!lost) ov.querySelector('h1').insertAdjacentHTML('afterend', '<div class="stars">' + '<i class="on">★</i>'.repeat(stars) + '<i>★</i>'.repeat(3 - stars) + '</div>');
      ov.querySelector('.res').innerHTML = '<div><b>' + ar(ups) + '/6</b><span>قرارات مدروسة</span></div><div><b>' + ar(r.coins) + '</b><span>عملات العائد</span></div><div><b>' + ar(whys) + '/' + ar(ups || 0) + '</b><span>«لماذا؟» صحيحة</span></div>';
      var lg = ov.querySelector('.log');
      r.log.forEach(function (x) { var d = el('div', '', '<span></span><span></span>', lg); d.firstChild.textContent = x.t; d.lastChild.textContent = x.k === 'up' ? '✔ قرار مدروس' : x.ty === 'avoid' ? '⏳ تأجيل مكلف' : '✖ حل سريع مكلف'; d.lastChild.className = x.k === 'up' ? 'up' : x.ty === 'avoid' ? 'stay' : 'down'; });
      ov.querySelector('.note').textContent = lost ? 'انتهت اللعبة بعد ثلاثة قرارات مكلفة. قبل أن تختار، احسب التكلفة على المدى البعيد ثم حاول مرة أخرى.' : ups >= 5 ? 'قراراتك كانت متوازنة: حسبت التكلفة الحقيقية وقارنت بمعايير واضحة. استمر على هذا النهج.' :
        downs >= stays ? 'أكثر ما أنزلك هو الحلول السريعة: تريحك الآن وتكلفك لاحقًا. قبل أن تختار، احسب التكلفة على المدى البعيد.' :
          'أكثر ما أنزلك هو التأجيل. القرار المتأخر أغلى دائمًا، فاتخذ قرارك مبكرًا وبعد الحساب.';
      var bs = ov.querySelectorAll('.gb');
      bs[0].onclick = function () { ov.remove(); startGame(); };
      bs[1].onclick = quit;
    }
  }

  /* ---------- شاشة البداية ---------- */
  function startScreen() {
    G = { run: newRun() }; build(); place(0); refresh(); setDice(false); tip('');
    var ov = el('div', 'ov', '<div class="card neo"><div class="nt">سلّم المستودع</div><div class="nr">مشرف العمليات</div><div class="nb">' +
      '<div class="nm">دورك: <b>' + ROLE + '</b></div>' +
      '<div class="sk"><span>تحليل التكلفة والعائد</span><span>تقييم الحلول</span><span class="du">⏱ المدة: ' + DUR + '</span></div>' +
      '<div class="rules big"><div><img src="' + U + 'die_neo.png?v=1" alt="">ارمِ النرد، وستتوقف القطعة عند كل مربع أحمر.</div><div><img src="' + U + 'hourglass.png" alt="">أمامك 60 ثانية لكل موقف.</div><div><img src="' + U + 'coins.png" alt="">القرار المدروس يرفعك، والمكلف ينزلك. 3 قرارات مكلفة تنهي اللعبة.</div></div>' +
      '<div class="btns"><button type="button" class="gb sec iv">▶ شرح المنتور</button><button type="button" class="gb st0">ابدأ اللعبة</button></div></div></div>', st);
    ov.querySelector('.st0').onclick = function () { ov.remove(); startGame(); };
    ov.querySelector('.iv').onclick = function () { ov.style.display = 'none'; playVid('intro.mp4', function () { ov.remove(); startGame(); }); };
  }
  function startGame() { ['whoosh_q', 'coin_down', 'coin', 'good', 'buzz'].forEach(function (n) { if (!sfx[n]) { sfx[n] = new Audio(S + n + '.mp3'); sfx[n].preload = 'auto'; try { sfx[n].load(); } catch (e) {} } }); G.run = newRun(); place(0); refresh(); setDice(true); }

  function check() {
    var h = (location.hash || '').replace('#', '');
    if (h === 'decision-ladder') {
      window.__gmLadderOwn = true; var gi = document.getElementById('gmintro'); if (gi) gi.remove();
      if (!active) { active = true; setTimeout(function () { if (active && !root) startScreen(); }, 50); }
    } else if (active) { active = false; destroy(); window.__gmLadderOwn = false; }
  }
  addEventListener('hashchange', check);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', check); else check();
  setInterval(check, 700);
})();
