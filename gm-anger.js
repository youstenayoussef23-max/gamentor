/* Gamentor — «خط الغضب» بالشكل الجديد (نفس جرافيك فيديو المقدمة).
   طبقة فوق التطبيق: لما الصفحة تبقى #anger-line بتظهر شاشة البداية واللعبة دي بدل نسخة React القديمة. */
(function () {
  var V = './videos/', U = './ui/', S = './sfx/', VBUST = 37;
  var CUSTS = [
    { id: 'magdy', name: 'أستاذ مجدي', start: 0.6, lines: {
      '01': 'دي تالت مرة أتصل، وكل مرة حد يقولّي هنحلّها ومفيش حاجة بتتعمل.',
      '02': 'شغلي كله أونلاين، وخسرت يومين شغل بسبب الموضوع ده.',
      '03': 'وإيه اللي يضمنلي إن المرة دي هتفرق؟',
      '04': 'ماشي، بس لو ماكلمتنيش الساعة خمسة هقدّم شكوى.',
      calm: 'طيب، متشكر وأنا مستني مكالمتك.',
      worse: 'حضرتك بتهرّج؟ كده أنا اتضايقت أكتر.',
      promise: 'لحظة، إنت وعدتني بحاجة وإنت مش متأكد منها؟ كده أنا رجعت لنقطة الصفر.',
      promise_cb: 'ألو، أنا اتصلت تاني. الكلام اللي وعدتني بيه ماحصلش، والنت لسه فاصل. كده رجعت لنقطة الصفر.',
      manager: 'لو سمحت، عايز أكلم مديرك حالًا.',
      silence_1: 'ألو، حضرتك معايا؟',
      silence_2: 'ألو، سامعني؟',
      hangup: 'تمام، أنا هقفل وهقدّم شكوى فيك.',
      r1a: 'طيب، كويس إن حد أخيرًا فاهمني. شغلي كله أونلاين، وخسرت يومين شغل بسبب الموضوع ده.',
      r1b: 'يعني كل مرة أحكي من الأول مع واحد جديد؟ أنا عايز حل، مش مهم مين.',
      r1c: 'أهدى؟ أنا بقالي تلات مرات بتصل بكل هدوء، ومحدش اهتم يرد عليّا!',
      r2a: 'بلاغ عاجل باسمك؟ تمام، ده كلام جد. بس إيه اللي يضمنلي إن المرة دي هتفرق؟',
      r2b: 'هتعوّضوني عن شغلي كمان؟ طيب. بس إيه اللي يضمنلي إن المرة دي هتفرق؟',
      r2c: 'وإيه علاقتي بباقي العملاء؟ أنا بكلمك عن شغلي أنا اللي متعطّل.',
      r3a: 'رقم بلاغ وميعاد، تمام. بس لو ماكلمتنيش الساعة خمسة هقدّم شكوى.',
      r3b: 'ضامن الفني بنفسك؟ طيب. بس لو ماكلمتنيش الساعة خمسة هقدّم شكوى.',
      r3c: 'يعني مفيش حد يقدر يعمل حاجة؟ طيب أنا بكلّم مين دلوقتي؟',
      r4b: 'قبل خمسة أكيد؟ تمام، هستنى وأشوف.',
      r4c: 'دي مش تهديد، ده حقي. أنا عايز ميعاد واضح ألتزم بيه وتلتزم بيه.' },
      turns: [
        [['من حقك تتضايق يا فندم، تلات مرات كتير فعلًا. احكيلي حصل إيه، وأنا معاك لحد ما تتحل.', 'ok', 'تعاطف: اعترفت بإحساسه قبل الحل.', 'emp_magdy_t1a', 'r1a'],
         ['يا أستاذ، دي أول مرة أكلّم حضرتك، ومش مسؤول عن اللي حصل قبل كده.', 'bad', 'دفاع: العميل سمع «مش مشكلتي».', 'emp_magdy_t1b', 'r1b'],
         ['معلش يا أستاذ، أكيد هتتحل المرة دي، بس من فضلك اهدى شوية.', 'bad', 'هجوم: رديت على نبرته مش على مشكلته.', 'emp_magdy_t1c', 'r1c']],
        [['يومين شغل خسارة كبيرة فعلًا. هفتح بلاغ عاجل باسمي دلوقتي، ومش هقفل غير وإنت عارف الخطوة الجاية.', 'ok', 'تعاطف وحل: سمّيت خسارته وبدأت تتحرك.', 'emp_magdy_t2a', 'r2a'],
         ['ماتقلقش يا فندم، هنعوّضك عن اليومين اللي خسرتهم كاملين.', 'promise', 'وعد مش في إيدك: هيهدّيه دلوقتي وينفجر بعدين.', 'emp_magdy_t2b', 'r2b'],
         ['كل العملاء عندهم نفس المشكلة يا أستاذ، هنحلها زي ما بنحلها للكل.', 'bad', 'هجوم: قللت من مشكلته.', 'emp_magdy_t2c', 'r2c']],
        [['ده رقم البلاغ، وهكلّمك بنفسي الساعة خمسة أطمّن إن الخط رجع.', 'ok', 'حل واضح: رقم وميعاد في إيدك.', 'emp_magdy_t3a', 'r3a'],
         ['وعد مني، الفني هيصلّحها قبل الساعة خمسة، وهكلّمك ساعتها.', 'promise', 'وعد مش في إيدك: ميعاد الفني مش بتاعك.', 'emp_magdy_t3b', 'r3b'],
         ['ده نظام الشركة يا أستاذ، والموضوع مش بإيدي. هكلّمك الساعة خمسة.', 'bad', 'دفاع: رميت المسؤولية على الشركة.', 'emp_magdy_t3c', 'r3c']],
        [['معاك حق. هكلّمك الساعة خمسة بالظبط، ولو حصل أي تأخير هكلّمك قبلها أبلّغك.', 'ok', 'حل واضح: التزام في إيدك.', 'emp_magdy_t4a', null],
         ['ماتقلقش، النت هيرجع قبل خمسة أكيد، وهكلّمك أتأكد.', 'promise', 'وعد مش في إيدك: «أكيد» دي مش بتاعتك.', 'emp_magdy_t4b', 'r4b'],
         ['التهديد بالشكوى مش هيسرّع حاجة يا أستاذ.', 'bad', 'هجوم: رديت على التهديد بتحدّي.', 'emp_magdy_t4c', 'r4c']]] },
    { id: 'hala', name: 'مدام هالة', start: 0.55, lines: {
      '01': 'النت فاصل من الصبح، وولادي عندهم امتحان أونلاين الساعة تمانية.',
      '02': 'مش عايزة أسمع اعتذار، عايزة النت يرجع دلوقتي.',
      '03': 'وطيب، مين هيعوّضني عن الأيام اللي النت كان فاصل فيها؟',
      '04': 'تمام، بس ياريت الموضوع ده مايتكررش.',
      calm: 'ماشي، شكرًا جدًا.',
      worse: 'يعني كمان الغلط بقى عندي أنا؟',
      promise: 'يعني إيه؟ الكلام اللي قلته ده طلع مش أكيد؟ كده الولاد هيضيع عليهم الامتحان.',
      manager: 'عايزة أكلم المدير حالًا.',
      silence_1: 'ألو؟ فيه حد معايا؟',
      silence_2: 'ألو، أنا مستعجلة ومش فاضية للسكوت ده.',
      hangup: 'خلاص، أنا هقفل وهعمل شكوى.',
      r1a: 'تمام، بس الاعتذار لوحده مش كفاية. أنا عايزة النت يرجع دلوقتي.',
      r1b: 'قفلته وفتحته عشر مرات من الصبح! أنا مش بكلّمكم عشان أتعلم أطفي راوتر.',
      r1c: 'الفاتورة مدفوعة من أول الشهر. هو ده كل اللي يهمكم؟',
      r2a: 'باقة على الموبايل للامتحان؟ كده الولاد هيلحقوا. بس مين هيعوضني عن الأيام اللي النت كان فاصل فيها؟',
      r2b: 'نص ساعة بالظبط؟ ماشي، هستنى وأشوف. بس مين هيعوضني عن الأيام اللي فاتت؟',
      r2c: 'أنا بلغت أول ما فصل! ماتقولش إن الغلطة عندي.',
      r3a: 'خصم ورسالة تأكيد؟ كلام معقول. بس ياريت الموضوع ده مايتكررش.',
      r3b: 'شهر كامل؟ أكتر ما كنت متوقعة. بس ياريت العطل ده مايتكررش.',
      r3c: 'تاني بتلومني؟ اتضريت وكمان بتحاسبني؟',
      r4b: 'مش هيتكرر خالص؟ ياريت الكلام ده يطلع مظبوط.',
      r4c: 'يعني في الآخر الراوتر بتاعي هو المشكلة؟ أنا عايزة حد يتابع الخط بعد الإصلاح.',
      promise_cb: 'ألو، أنا اتصلت تاني. الكلام اللي اتقالي ماحصلش، والولاد ضاع عليهم الامتحان.' },
      turns: [
        [['أنا آسف جدا يا فندم، وامتحان الولاد مايستناش. خليني أشوف الخط من عندنا حالا.', 'ok', 'تعاطف: فهمت إن القلق على الامتحان.', 'emp_hala_t1a', 'r1a'],
         ['آسف يا فندم، بس غالبا العيب من الراوتر. ممكن تطفيه وتشغليه تاني؟', 'bad', 'دفاع: رميت الغلط عليها قبل ما تسمع.', 'emp_hala_t1b', 'r1b'],
         ['آسف، بس الاشتراك متجدد ولا لأ؟', 'bad', 'هجوم: شككت فيها.', 'emp_hala_t1c', 'r1c']],
        [['فتحت بلاغ عاجل، والفني هيتصل خلال ساعة. ولحد ما الخط يرجع، هتتفعّل باقة نت للامتحان.', 'ok', 'حل واضح: حل دلوقتي وحل لحد ما الخط يرجع.', 'emp_hala_t2a', 'r2a'],
         ['النت هيرجع خلال نص ساعة أكيد.', 'promise', 'وعد مش في إيدك: ميعاد مش مضمون.', 'emp_hala_t2b', 'r2b'],
         ['لو كان فيه بلاغ من الصبح، كان زمانه اتحل.', 'bad', 'هجوم: لومتها بدل ما تحل.', 'emp_hala_t2c', 'r2c']],
        [['هنشيل أيام العطل من حساب الشهر الجاي، ورسالة التأكيد هتوصل دلوقتي.', 'ok', 'حل واضح: تعويض محدد وتأكيد مكتوب.', 'emp_hala_t3a', 'r3a'],
         ['الشهر الجاي كله هيبقى ببلاش، ده أكيد.', 'promise', 'وعد مش في إيدك: التعويض مش قرارك.', 'emp_hala_t3b', 'r3b'],
         ['هنشيل الأيام دي من الحساب، بس كان لازم حد يبلّغ من أول يوم.', 'bad', 'دفاع: رجّعت الغلط عليها.', 'emp_hala_t3c', 'r3c']],
        [['أكيد. هتابع الخط بنفسي بعد الإصلاح، ورقم البلاغ هيوصل في رسالة.', 'ok', 'تعاطف وحل: طمّنتها بخطوة متابعة.', 'emp_hala_t4a', null],
         ['وعد مني، مش هيتكرر تاني خالص.', 'promise', 'وعد مش في إيدك: محدش يقدر يضمن ده.', 'emp_hala_t4b', 'r4b'],
         ['الأعطال بتحصل يا فندم، والراوتر برضه محتاج عناية.', 'bad', 'هجوم: قللت من قلقها ورميت الغلط عليها.', 'emp_hala_t4c', 'r4c']]] },
    { id: 'karim', name: 'أستاذ كريم', start: 0.5, lines: {
      '01': 'فاتورة النت اتدفعت مرتين الشهر ده! ممكن أفهم إزاي حصل كده؟',
      calm: 'تمام كده، شكرًا جدًا.',
      promise_cb: 'ألو، أنا اتصلت تاني، والمشكلة لسه زي ما هي.',
      manager: 'عايز أكلم المدير حالًا!',
      silence_1: 'ألو؟ الخط لسه شغال؟ ألو! أنا حقيقي آخر مرة هتعامل مع الشركة دي.',
      silence_2: 'أنا مستني بقالي كتير، فيه حد على الخط؟',
      hangup: 'خلاص، هقفل وهعمل شكوى رسمية!',
      r1a: 'كويس إن فيه حد هيراجع، بس أنا عايز رقم الطلب دلوقتي.',
      r1b: 'البنك؟ الكشف بتاعكم نفسه فيه الفاتورة مرتين!',
      r1c: 'أنا راجعت الكشف كويس جدًا، ومش محتاج حد يشكك فيّا.',
      r2a: 'تمام، الرقم وصل. بس الموضوع ده هياخد قد إيه؟',
      r2b: 'ماشي، هستنى. بس لو ماخلصش، هتبقى أقصى مدة كام يوم؟',
      r2c: 'يعني إيه في دوره؟ أنا محتاجه دلوقتي.',
      r3a: 'خمس أيام شغل معقول، بس ياريت الكلام ده يوصل في رسالة عشان يبقى معايا إثبات.',
      r3b: 'بكرة الصبح؟ تمام، بس ياريت ده يتبعت مكتوب عشان يبقى معايا إثبات.',
      r3c: 'أنا متوتر علشان دي فلوسي، والغلطة جاية من الشركة مش مني.',
      r4b: 'بكرة كل حاجة تمام؟ ماشي، ولو ماحصلش هتصل تاني.',
      r4c: 'كلام بس؟ لأ، أنا عايز حاجة مكتوبة.' },
      turns: [
        [['القلق ده في محله، السحب مرتين مش طبيعي. خليني أراجع الحساب حالًا.', 'ok', 'تعاطف: اعترفت بقلقه وبدأت تتحرك.', 'emp_karim_t1a', 'r1a'],
         ['السيستم عندنا مابيغلطش، غالبًا البنك كرّر الدفع.', 'bad', 'دفاع: رميت الغلط على البنك قبل ما تراجع.', 'emp_karim_t1b', 'r1b'],
         ['كشف الحساب ده متراجع كويس؟ ساعات الناس بتتلخبط.', 'bad', 'هجوم: شككت فيه.', 'emp_karim_t1c', 'r1c']],
        [['سجّلت الطلب، والرقم بتاعه هيوصل في رسالة دلوقتي.', 'ok', 'حل واضح: اللي طلبه بالظبط.', 'emp_karim_t2a', 'r2a'],
         ['الموضوع هيتحل النهارده، أكيد.', 'promise', 'وعد مش في إيدك: «أكيد» دي مش بتاعتك.', 'emp_karim_t2b', 'r2b'],
         ['الطلبات كتير النهارده، والرقم هييجي في دوره.', 'bad', 'هجوم: استخففت بطلبه.', 'emp_karim_t2c', 'r2c']],
        [['الطلب هيخلص خلال خمس أيام شغل، ولو اتأخر هتابعه بنفسي.', 'ok', 'حل واضح: مدة حقيقية ومتابعة باسمك.', 'emp_karim_t3a', 'r3a'],
         ['الطلب هيخلص بكرة الصبح، أكيد.', 'promise', 'وعد مش في إيدك: المدة مش بتاعتك.', 'emp_karim_t3b', 'r3b'],
         ['خمس أيام شغل، والتوتر ده مالوش لازمة.', 'bad', 'هجوم: قللت من قلقه.', 'emp_karim_t3c', 'r3c']],
        [['أكيد. رقم الطلب والميعاد هيوصلوا خلال دقيقتين في رسالة.', 'ok', 'تعاطف وحل: إثبات مكتوب وميعاد.', 'emp_karim_t4a', null],
         ['الرسالة هتوصل، وبكرة كل حاجة هتبقى تمام.', 'promise', 'وعد مش في إيدك: محدش يقدر يضمن ده.', 'emp_karim_t4b', 'r4b'],
         ['الإثبات مالوش لازمة، كلامنا كفاية.', 'bad', 'هجوم: استخففت بطلبه.', 'emp_karim_t4c', 'r4c']]] }
  ];
  /* بداية ونهاية الكلام في كل فيديو (ثواني)، من تفريغ الصوت */
  var SPAN = {"magdy_01": [0.4, 4.86], "magdy_02": [0.25, 3.81], "magdy_03": [0.35, 2.03], "magdy_04": [0.39, 3.49], "magdy_calm": [0.32, 3.6], "magdy_worse": [0.16, 2.8], "magdy_promise": [0.28, 5.46], "magdy_manager": [0.23, 2.77], "magdy_silence_1": [0.26, 1.78], "magdy_silence_2": [0.28, 1.64], "magdy_hangup": [0.33, 3.57], "hala_01": [0.15, 4.3], "hala_02": [0.06, 2.9], "hala_03": [0.17, 3.49], "hala_04": [0.16, 2.96], "hala_calm": [0.76, 2.22], "hala_worse": [0.12, 1.8], "hala_promise": [0.12, 4.46], "hala_manager": [0.1, 1.86], "hala_silence_1": [0.34, 1.88], "hala_silence_2": [0.38, 3.22], "hala_hangup": [0.44, 3.8], "karim_01": [0.34, 4.66], "karim_calm": [0.16, 1.82], "karim_hangup": [0.16, 2.88], "karim_manager": [0.16, 1.86], "karim_promise_cb": [0.16, 3.88], "karim_r1a": [0.14, 4.2], "karim_r1b": [0.18, 3.44], "karim_r1c": [0.18, 4.16], "karim_r2a": [0.18, 3.54], "karim_r2b": [0.18, 4.66], "karim_r2c": [0.48, 3.04], "karim_r3a": [0.2, 5.58], "karim_r3b": [0.18, 5.3], "karim_r3c": [0.16, 4.5], "karim_r4b": [0.22, 4.42], "karim_r4c": [0.14, 3.24], "karim_silence_1": [0.18, 5.74], "karim_silence_2": [0.14, 2.88]};
  /* توقيت بداية كل كلمة */
  var WT = {"magdy_01": [0.4, 0.59, 0.98, 1.27, 2.29, 2.58, 2.88, 3.07, 3.56, 4.14, 4.98, 5.37], "magdy_02": [0.25, 0.71, 1.03, 1.99, 2.43, 2.71, 3.01, 3.31, 3.69], "magdy_03": [0.35, 0.59, 0.8, 1.04, 1.16, 1.46, 1.61], "magdy_04": [0.39, 1.05, 1.3, 1.43, 1.76, 2.18, 2.8, 3.25], "magdy_calm": [1.03, 1.27, 2.49, 3.45, 3.87], "magdy_worse": [0.16, 0.58, 1.56, 1.78, 1.92, 2.42], "magdy_promise": [0.28, 1.3, 1.5, 1.88, 2.2, 2.38, 2.52, 2.9, 4.08, 4.24, 4.4, 4.72, 5.04], "magdy_manager": [0.53, 0.76, 1.92, 2.39, 2.86, 3.45], "magdy_silence_1": [0.58, 0.86, 1.7], "magdy_silence_2": [0.55, 0.85], "magdy_hangup": [0.46, 1.42, 1.73, 2.15, 3.15, 3.57], "hala_02": [0.06, 0.26, 0.5, 0.74, 1.5, 1.72, 2.06, 2.38], "hala_03": [0.17, 1.09, 1.31, 1.91, 1.99, 2.33, 2.45, 2.71, 2.89, 3.23], "hala_04": [0.16, 1.42, 1.6, 1.87, 2.2, 2.32], "hala_worse": [0.12, 0.44, 0.72, 1.08, 1.3, 1.6], "hala_promise": [0.12, 0.4, 0.54, 0.86, 0.96, 1.2, 1.34, 1.56, 1.74, 2.64, 2.86, 3.3, 3.66, 3.92], "magdy_r1a": [0.86, 1.58, 1.93, 2.11, 2.29, 2.73, 3.26, 4.27, 4.54, 5.16, 5.8, 6.24, 6.51, 6.86, 7.48], "magdy_r1b": [0.34, 0.7, 0.88, 1.15, 1.51, 1.69, 2.14, 2.32, 2.68, 3.04, 3.81, 4.17, 5.03, 5.21, 5.48], "magdy_r1c": [0.47, 0.9, 1.92, 2.46, 2.9, 3.45, 3.88, 4.21, 5.2, 5.74, 6.18, 6.51], "magdy_r2a": [0.81, 1.13, 1.45, 1.85, 3.56, 3.72, 4.04, 4.2, 4.36, 5.37, 5.69, 6.17, 6.33, 6.73, 6.89], "magdy_r2b": [0.7, 1.39, 1.56, 1.9, 3.11, 4.78, 4.95, 5.21, 5.56, 6.08, 6.25, 6.68, 6.85], "magdy_r2c": [0.44, 0.76, 1.24, 1.65, 2.86, 3.11, 3.51, 3.67, 3.99, 5.17, 5.49], "magdy_r3a": [1.28, 1.55, 1.91, 2.46, 4.13, 4.31, 4.49, 5.31, 5.85, 6.55, 6.91], "magdy_r3b": [0.48, 0.84, 1.3, 2.95, 4.4, 4.58, 4.76, 5.58, 6.13, 6.8, 7.17], "magdy_r3c": [0.42, 0.82, 1.23, 1.43, 1.84, 2.24, 2.65, 3.82, 4.13, 4.53, 4.84], "magdy_r4b": [0.72, 0.98, 1.33, 1.68, 3.26, 4.0], "magdy_r4c": [0.44, 0.62, 0.81, 1.29, 2.11, 2.39, 3.64, 4.02, 4.49, 5.14, 5.62, 5.9, 6.47], "magdy_promise_cb": [0.61, 0.84, 1.52, 1.92, 2.23, 3.14, 3.46, 3.93, 4.17, 4.65, 5.04, 5.36, 5.68, 6.31, 6.62, 7.02], "hala_r1a": [0.89, 1.22, 1.72, 2.47, 2.88, 3.05, 3.61, 3.86, 5.14, 5.47, 6.24], "hala_r1b": [0.3, 0.76, 1.28, 1.58, 1.88, 2.06, 2.68, 3.26, 3.44, 3.96, 4.4, 4.82, 5.18], "hala_r1c": [0.66, 1.27, 1.73, 1.89, 2.12, 3.28, 3.43, 3.59, 3.74, 4.05], "hala_r2a": [0.36, 0.64, 0.85, 1.42, 2.69, 2.9, 3.33, 4.66, 4.8, 5.02, 5.51, 5.66, 6.08, 6.37, 6.65, 6.87, 7.15], "hala_r2b": [0.49, 0.64, 0.94, 1.39, 2.88, 3.66, 4.03, 5.33, 5.65, 6.18, 6.33, 6.79, 7.09], "hala_r2c": [0.66, 0.91, 1.24, 1.49, 1.66, 1.91, 2.8, 2.97, 3.47], "hala_r3a": [0.67, 0.93, 1.45, 1.96, 3.43, 3.87, 5.1, 5.65, 6.25, 6.43], "hala_r3b": [0.45, 0.74, 1.13, 2.19, 2.39, 2.69, 4.09, 4.29, 4.78, 5.27, 5.47], "hala_r3c": [0.55, 0.86, 2.18, 3.4, 3.8], "hala_r4b": [0.64, 0.8, 1.29, 1.62, 3.08, 3.67, 3.83, 4.16], "hala_r4c": [0.54, 0.87, 1.04, 1.46, 2.05, 2.47, 2.64, 4.33, 4.58, 5.0, 5.17, 5.59, 6.04, 6.3], "hala_promise_cb": [0.61, 0.85, 1.72, 2.21, 2.54, 3.84, 4.17, 4.66, 5.15, 6.16, 6.4, 6.81], "karim_silence_1": [0.15, 1.1, 1.5, 1.8, 2.7, 3.6, 3.85, 4.3, 4.65, 4.95, 5.3, 5.45, 5.6], "karim_r2c": [0.48, 0.76, 0.98, 1.16, 1.96, 2.18, 2.6]};
  var THINK = ['emp_think_1.mp4', 'emp_think_2.mp4', 'emp_think_3.mp4'];
  var MX = [1200, 1010, 820, 630], MY = 915;

  var root = null, st = null, G = null, sfx = {}, vids = {}, active = false, muted = false;

  /* كل الكلاسات بتبدأ بـ ga- علشان مايتلخبطش أي ستايل تاني من الصفحة معاها */
  function css() {
    var s = document.createElement('style'); s.id = 'gacss';
    var F = '"Noto Kufi Arabic",Inter,sans-serif';
    s.textContent =
      '#ga{position:fixed;inset:0;z-index:9000;background:#000;overflow:hidden;direction:rtl;font-family:' + F + ';user-select:none;-webkit-user-select:none}' +
      '#ga *{box-sizing:border-box}' +
      '#ga .ga-st{position:absolute;left:50%;top:50%;width:1920px;height:1080px;overflow:hidden;background:#000}' +
      '#ga .ga-st.ga-shake{animation:gashk .45s linear}@keyframes gashk{0%,100%{translate:0 0}20%{translate:-14px 6px}40%{translate:12px -8px}60%{translate:-9px -5px}80%{translate:7px 6px}}' +
      '#ga .ga-half{position:absolute;top:0;width:960px;height:1080px;overflow:hidden;background:#000;z-index:0;isolation:isolate}#ga .ga-c{left:0}#ga .ga-e{left:960px}' +
      '#ga .ga-half video,#ga .ga-half img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .2s}#ga .ga-half .ga-on{opacity:1}' +
      '#ga .ga-div{position:absolute;left:958px;top:0;width:4px;height:1080px;background:#ffffff80;z-index:3}' +
      '#ga .ga-wave{position:absolute;inset:0;z-index:99999;pointer-events:none;opacity:0}#ga .ga-wave.ga-go{animation:gawave 1.1s ease-out}@keyframes gawave{0%{opacity:0}30%{opacity:1}100%{opacity:0}}' +
      '#ga .ga-calmw{background:radial-gradient(circle at 50% 45%,#1db88e55,transparent 60%)}#ga .ga-smoke{background:radial-gradient(circle at 50% 55%,#ff3b1f55,transparent 65%)}' +
      /* عدّاد الغضب */
      '#ga .ga-meter{position:absolute;left:40px;top:24px;width:760px;height:100px;z-index:5}#ga .ga-meter>img{position:absolute;inset:0;width:760px;height:100px}' +
      '#ga .ga-fill{position:absolute;left:22px;top:30px;height:40px;overflow:hidden;transition:width .6s cubic-bezier(.3,.7,.3,1)}#ga .ga-fill img{position:absolute;left:0;top:0;width:600px;height:40px}' +
      '#ga .ga-lbl{position:absolute;z-index:5;color:#fff;font-weight:800;text-shadow:0 2px 8px #000,0 0 2px #000;white-space:nowrap}' +
      '#ga .ga-top{position:absolute;left:820px;top:22px;width:280px;z-index:7;text-align:center;color:#fff;font-size:22px;font-weight:700;text-shadow:0 2px 8px #000}#ga .ga-top small{display:block;color:#ffd60a;font-size:18px}' +
      /* النبض وزرار التنفس: عمود واحد على اليمين */
      '#ga .ga-pulse{position:absolute;left:1810px;top:40px;width:98px;height:350px;z-index:5}#ga .ga-pulse img{width:98px;height:350px}#ga .ga-pulse.ga-beat{animation:gabeat .6s infinite}@keyframes gabeat{0%,100%{transform:scale(1)}15%{transform:scale(1.07)}}' +
      '#ga .ga-pulse i{position:absolute;left:25px;width:47px;height:29px;border-radius:5px;background:#0f0f14c4;transition:opacity .25s}' +
      '#ga .ga-brth{position:absolute;left:1784px;top:450px;width:130px;height:132px;z-index:6;border:0;background:none;padding:0;cursor:pointer;touch-action:none}#ga .ga-brth img{width:130px;height:132px;pointer-events:none;transition:transform .15s}#ga .ga-brth.ga-dn img{transform:scale(.94)}' +
      '#ga .ga-brth svg{position:absolute;left:4px;top:5px;width:122px;height:122px;pointer-events:none;transform:rotate(-90deg)}#ga .ga-brth .ga-t{position:absolute;left:-20px;right:-20px;top:136px;text-align:center;color:#fff;font-weight:800;font-size:25px;text-shadow:0 2px 8px #000}' +
      '#ga .ga-brth.ga-glow img{animation:gahint 1s infinite}@keyframes gahint{50%{transform:scale(1.08);filter:drop-shadow(0 0 18px #1db88e)}}' +
      /* كلام العميل */
      '#ga .ga-bub{position:absolute;left:40px;bottom:200px;z-index:6;max-width:860px;min-height:68px;padding:16px 24px 18px;border-radius:26px;background:#0714278c;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);border:2px solid #5fb4ff70;box-shadow:0 12px 34px #000a;color:#fff;font-size:28px;line-height:1.6;font-weight:700;text-shadow:0 1px 4px #000c,0 0 2px #000;opacity:0;transform:translateY(8px);transition:opacity .25s,transform .25s}' +
            '#ga .ga-bub.ga-on{opacity:1;transform:none}#ga .ga-bub b{display:block;color:#ffd60a;font-size:21px;line-height:1.3;margin-bottom:4px}' +
      /* لوحة الردود (والنتيجة بتظهر جواها، مش فوق حاجة تانية) */
      '#ga .ga-opts{position:absolute;left:1075px;bottom:200px;width:700px;z-index:6;padding:18px 22px 20px;border-radius:26px;background:#0714278c;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);border:2px solid #5fb4ff70;box-shadow:0 12px 34px #000a;opacity:0;pointer-events:none;transform:translateY(14px);transition:opacity .3s,transform .3s}' +
      '#ga .ga-opts.ga-on{opacity:1;pointer-events:auto;transform:none}#ga .ga-opts.ga-on.ga-hold{opacity:.45;pointer-events:none}' +
      '#ga .ga-q{color:#ffd60a;font-size:23px;font-weight:800;margin:0 6px 10px}' +
      '#ga .ga-o{position:relative;display:flex;align-items:center;gap:14px;width:100%;min-height:84px;padding:10px 16px;margin:0 0 10px;border:2px solid #ffffff22;border-radius:18px;background:#ffffff0d;color:#fff;font:700 24px/1.55 ' + F + ';text-align:right;cursor:pointer}' +
      '#ga .ga-o:last-child{margin-bottom:0}#ga .ga-o:hover,#ga .ga-o:focus-visible{background:#ffffff1f;border-color:#ffffff66;outline:none}' +
      '#ga .ga-o em{flex:none;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:22px;background:#ffffff22;border:2px solid #ffffff55}' +
      '#ga .ga-o span{flex:1}' +
      '#ga .ga-fb{padding:6px 4px}#ga .ga-fb .ga-pk{padding:14px 18px;border-radius:18px;font-size:24px;line-height:1.6;font-weight:700;color:#fff;border:3px solid}' +
      '#ga .ga-fb .ga-why{margin-top:14px;font-size:24px;line-height:1.6;font-weight:800}' +
      '#ga .ga-ok{background:#0f5a3fa6;border-color:#3be0a0}#ga .ga-bad{background:#5d1518a6;border-color:#ff5a5f}#ga .ga-pro{background:#5a4208a6;border-color:#ffc83d}' +
      '#ga .ga-why.ga-ok,#ga .ga-why.ga-bad,#ga .ga-why.ga-pro{background:none}#ga .ga-why.ga-ok{color:#3be0a0}#ga .ga-why.ga-bad{color:#ff7a7e}#ga .ga-why.ga-pro{color:#ffc83d}' +
      /* شريط الألغام: كل لغم في خانته، من غير ظلال ولا خلفيات */
      '#ga .ga-strip{position:absolute;left:550px;top:895px;width:820px;height:170px;z-index:5}' +
      '#ga .ga-mine{position:absolute;z-index:6;width:130px;height:126px;object-fit:contain;transform:translate(-50%,-50%);background:transparent;border:0;box-shadow:none;filter:none;transition:transform .2s}' +
      '#ga .ga-mine.ga-cur{transform:translate(-50%,-50%) scale(1.08)}#ga .ga-mine.ga-in{animation:gain .35s}@keyframes gain{0%{transform:translate(-50%,-50%) scale(.6)}100%{transform:translate(-50%,-50%) scale(1)}}' +
      '#ga .ga-mine.ga-tick{animation:gatick 1s infinite}@keyframes gatick{50%{transform:translate(-50%,-50%) scale(1.06)}}' +
      '#ga .ga-boom{position:absolute;z-index:8;pointer-events:none;transform:translate(-50%,-50%) scale(.3);animation:gaboom .8s ease-out forwards}@keyframes gaboom{0%{transform:translate(-50%,-50%) scale(.3)}30%{transform:translate(-50%,-50%) scale(1)}60%{opacity:1}100%{transform:translate(-50%,-50%) scale(1.1);opacity:0}}' +
      /* اللافتة: الكلام بعيد عن علامة التعجب الصفرا */
      '#ga .ga-banner{position:absolute;left:160px;top:560px;width:640px;height:120px;z-index:7;opacity:0;transform:scale(.8);transition:opacity .25s,transform .25s;pointer-events:none}#ga .ga-banner img{position:absolute;inset:0;width:640px;height:120px}' +
      '#ga .ga-banner span{position:absolute;top:0;bottom:0;right:150px;left:44px;display:flex;align-items:center;justify-content:center;overflow:hidden;color:#fff;font-size:40px;font-weight:800;text-shadow:0 2px 8px #000;white-space:nowrap}#ga .ga-banner.ga-on{opacity:1;transform:none}' +
      '#ga .ga-x{position:absolute;bottom:28px;z-index:20;min-height:56px;padding:0 22px;border-radius:28px;font-size:22px;border:1px solid #ffffff55;background:#000000aa;color:#fff;font:700 20px ' + F + ';cursor:pointer}' +
      '#ga .ga-x.ga-ex{left:110px}#ga .ga-x.ga-snd{left:28px}#ga .ga-x.ga-skip{right:28px}#ga .ga-x:hover{background:#eb2027;border-color:#eb2027}' +
      '#ga .ga-ring{position:absolute;left:0;top:0;width:960px;height:1080px;z-index:4;display:none;align-items:center;justify-content:center;background:#000000a0;color:#fff;font-size:40px;font-weight:800}#ga .ga-ring.ga-on{display:flex}#ga .ga-ring span{animation:gablink 1s infinite}@keyframes gablink{50%{opacity:.4}}' +
      '#ga .ga-big{position:absolute;left:960px;top:540px;z-index:15;pointer-events:none;transform:translate(-50%,-50%) scale(.3);animation:gabig 1.6s ease-out forwards}@keyframes gabig{0%{transform:translate(-50%,-50%) scale(.3)}25%{transform:translate(-50%,-50%) scale(2.6)}70%{opacity:1}100%{transform:translate(-50%,-50%) scale(2.9);opacity:0}}' +
      '#ga .ga-flash{position:absolute;inset:0;z-index:14;background:#fff;pointer-events:none;animation:gaflash .5s ease-out forwards}@keyframes gaflash{to{opacity:0}}' +
      /* الكروت */
      '#ga .ga-ov{position:absolute;inset:0;z-index:12;display:flex;align-items:center;justify-content:center;background:#000000b0}' +
      '#ga .ga-card{position:relative;width:1000px;max-height:1000px;border-radius:34px;background:#0a1a30f2;border:2px solid #5fb4ff80;box-shadow:0 20px 60px #000c;color:#fff;padding:36px 44px}' +
      '#ga .ga-card h1{margin:0 0 6px;font-size:54px;color:#fff;font-weight:800;line-height:1.3}#ga .ga-card h1 small{display:block;font-size:24px;color:#ffd60a;font-weight:700;margin-top:4px}' +
      '#ga .ga-sk{display:flex;gap:12px;flex-wrap:wrap;margin:14px 0}#ga .ga-sk span{background:#ffffff1c;border:1px solid #ffffff40;border-radius:24px;padding:6px 18px;font-size:22px;font-weight:700}' +
      '#ga .ga-card h3{margin:16px 0 8px;font-size:26px;color:#ffd60a}#ga .ga-card ul,#ga .ga-card ol{margin:0;padding:0 30px 0 0;font-size:23px;line-height:1.75}#ga .ga-card li{margin:3px 0}' +
      '#ga .ga-rules{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px}#ga .ga-rules div{display:flex;align-items:center;gap:10px;background:#ffffff10;border-radius:16px;padding:10px 12px;font-size:20px;font-weight:700}#ga .ga-rules img{flex:none;width:64px;height:62px;object-fit:contain}' +
      '#ga .ga-btns{display:flex;gap:18px;margin-top:24px}#ga .ga-gbtn{position:relative;flex:1;height:96px;border:0;border-radius:50px;background:linear-gradient(#21b779,#0e7a4f);box-shadow:inset 0 2px 0 #ffffff55,0 6px 18px #0009;color:#fff;font:800 32px ' + F + ';cursor:pointer;text-shadow:0 2px 6px #0008}' +
      '#ga .ga-gbtn.ga-sec{background:#ffffff14;border:2px solid #ffffff55;box-shadow:none}#ga .ga-gbtn:hover{filter:brightness(1.15)}' +
      '#ga .ga-res{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:14px 0}#ga .ga-res div{background:#ffffff10;border-radius:18px;padding:14px;text-align:center}#ga .ga-res b{display:block;font-size:46px}#ga .ga-res span{font-size:20px;color:#ddd}' +
      '#ga .ga-calls{display:grid;gap:10px;margin-top:6px}#ga .ga-calls div{display:flex;justify-content:space-between;background:#ffffff10;border-radius:14px;padding:10px 16px;font-size:22px}#ga .ga-calls .ga-w{color:#3be0a0}#ga .ga-calls .ga-l{color:#ff6b6b}' +
      '#ga .ga-note{font-size:22px;line-height:1.7;background:#ffffff10;border-radius:16px;padding:12px 18px;margin-top:12px}' +
      '#ga .ga-o.ga-used{opacity:.4;cursor:default;text-decoration:line-through;text-decoration-color:#ff6b6b}#ga .ga-o.ga-used em{background:#eb202755;border-color:#ff6b6b}' +
      '#ga .ga-ivid{position:absolute;inset:0;z-index:30;background:#000}#ga .ga-ivid canvas,#ga .ga-ivid video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}#ga .ga-ivid video.ga-hid{opacity:0}#ga .ga-ivid .ga-x{z-index:31}';
    document.head.appendChild(s);
  }

  /* ---------- أصوات ---------- */
  function snd(n, vol) {
    if (muted) return; try { var a = sfx[n]; if (!a) a = sfx[n] = new Audio(S + n + '.mp3'); var c = a.cloneNode(); c.volume = vol == null ? 0.7 : vol; c.play().catch(function () {}); } catch (e) {}
  }

  /* رنّة التليفون: بتتعمل بالصوت مباشرة، وبتقف أول ما فيديو العميل يبدأ */
  var ringAC = null, ringG = null;
  /* رنّة تليفون حقيقية (جرس تليفون: ترررن ترررن) بتتكرر لحد ما العميل يرد */
  var ringA = null;
  function ringStart() {
    ringStop(); if (muted) return;
    try { ringA = ringA || new Audio(S + 'phone_ring.mp3?v=1'); ringA.loop = true; ringA.volume = 0.55; ringA.currentTime = 0; var p = ringA.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
  }
  function ringStop() {
    if (!ringA) return; try { ringA.pause(); ringA.currentTime = 0; } catch (e) {}
  }

  /* ---------- بناء الشاشة ---------- */
  function el(tag, cls, html, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
  function fit() {
    if (!st) return; var k = Math.min(innerWidth / 1920, innerHeight / 1080);
    st.style.transformOrigin = '50% 50%'; st.style.transform = 'translate(-50%,-50%) scale(' + k + ')';
  }
  function build() {
    if (root) return;
    if (!document.getElementById('gacss')) css();
    root = el('div', '', null, document.body); root.id = 'ga';
    st = el('div', 'ga-st', null, root);
    G = { els: {} };
    var E = G.els;
    E.c = el('div', 'ga-half ga-c', null, st); E.cw = el('div', 'ga-wave ga-calmw', null, E.c); E.cs = el('div', 'ga-wave ga-smoke', null, E.c);
    E.e = el('div', 'ga-half ga-e', null, st);
    E.estill = el('img', 'ga-on', null, E.e); E.estill.src = V + 'emp_still.jpg'; E.estill.alt = '';
    el('div', 'ga-div', null, st);
    E.ring = el('div', 'ga-ring', '<span>📞 مكالمة جديدة…</span>', st);
    E.meter = el('div', 'ga-meter', '<img src="' + U + 'anger_frame.png" alt=""><div class="ga-fill"><img alt=""></div>', st);
    E.fill = E.meter.querySelector('.ga-fill'); E.fimg = E.fill.querySelector('img');
    var l1 = el('div', 'ga-lbl', 'غضب العميل', st); l1.style.cssText = 'left:40px;top:124px;width:760px;text-align:right;font-size:24px';
    E.pulse = el('div', 'ga-pulse', '<img src="' + U + 'pulse.png" alt="">', st);
    E.seg = []; for (var j = 0; j < 8; j++) { var d = el('i', '', null, E.pulse); d.style.top = Math.round(0.78 * (105 + j * 40 + 1)) + 'px'; E.seg.push(d); }
    var l2 = el('div', 'ga-lbl', 'نبضك', st); l2.style.cssText = 'left:1800px;top:394px;width:118px;text-align:center;font-size:26px';
    E.top = el('div', 'ga-top', '', st);
    E.bub = el('div', 'ga-bub', '<b></b><span></span>', st);
    E.opts = el('div', 'ga-opts', '', st);
    E.brth = el('button', 'ga-brth', '<img src="' + U + 'breathe.png" alt=""><svg viewBox="0 0 140 140"><circle cx="70" cy="70" r="64" fill="none" stroke="#1db88e" stroke-width="9" stroke-dasharray="402" stroke-dashoffset="402" stroke-linecap="round"/></svg><div class="ga-t">اتنفّس</div>', st);
    E.brth.type = 'button'; E.brth.setAttribute('aria-label', 'اضغط مطوّل علشان تتنفّس وتهدّي نبضك'); E.arc = E.brth.querySelector('circle');
    var sp = el('img', 'ga-strip', null, st); sp.src = U + 'strip.png'; sp.alt = '';
    E.mines = []; for (var i = 0; i < 4; i++) { var m = el('img', 'ga-mine', null, st); m.style.left = (MX[i] + 65) + 'px'; m.style.top = (MY + 63) + 'px'; m.alt = ''; m.src = U + 'mine_armed.png'; E.mines.push(m); }
    E.banner = el('div', 'ga-banner', '<img src="' + U + 'banner.png" alt=""><span></span>', st);
    var x = el('button', 'ga-x ga-ex', '✕ خروج', st); x.type = 'button'; x.onclick = quit;
    var sb = el('button', 'ga-x ga-snd', '🔊', st); sb.type = 'button'; sb.onclick = function () { muted = !muted; sb.textContent = muted ? '🔇' : '🔊'; if (muted) ringStop(); for (var k in vids) if (!vids[k].__silent) vids[k].muted = muted; };
    function dn(e) { e.preventDefault(); if (G.state) { G.state.breathing = true; E.brth.classList.add('ga-dn'); snd('breath', 0.2); } }
    function up() { if (G && G.state) G.state.breathing = false; E.brth.classList.remove('ga-dn'); }
    E.brth.addEventListener('pointerdown', dn); addEventListener('pointerup', up); E.brth.addEventListener('pointerleave', up);
    E.brth.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') dn(e); }); E.brth.addEventListener('keyup', up);
    addEventListener('keydown', function (e) {
      if (!G || !G.state || !G.state.asking) return; var n = { '1': 0, '2': 1, '3': 2, 'أ': 0, 'ب': 1, 'ج': 2 }[e.key];
      if (n != null) { var b = G.els.opts.querySelectorAll('.ga-o')[n]; if (b) b.click(); }
    });
    addEventListener('resize', fit); fit();
    document.documentElement.style.overflow = 'hidden';
  }
  function destroy() {
    ringStop(); active = false; if (G && G.raf) cancelAnimationFrame(G.raf); if (G) clearInterval(G.capT);
    for (var k in vids) { try { vids[k].pause(); } catch (e) {} }
    vids = {}; if (root) root.remove(); root = st = null; G = null; document.documentElement.style.overflow = '';
  }
  function quit() { destroy(); try { location.hash = 'library'; } catch (e) {} }

  /* ---------- فيديو ---------- */
  function vid(key, src, parent, loop, silent) {
    var v = vids[key];
    if (!v) { v = vids[key] = document.createElement('video'); v.playsInline = true; v.preload = 'auto'; v.src = V + src + '?v=' + VBUST; v.loop = !!loop; v.__silent = !!silent; v.muted = silent ? true : muted; parent.appendChild(v); }
    return v;
  }
  /* الجديد بيظهر فوق القديم، والقديم بيفضل ظاهر تحته لحد ما الجديد يكمّل ظهوره، فالشاشة مابتضلمش في النص */
  var ZI = 1;
  function showOnly(parent, v) {
    parent.__cur = v; v.style.zIndex = ++ZI; v.classList.add('ga-on');
    [].forEach.call(parent.querySelectorAll('video,img'), function (x) { if (x !== v && x.tagName === 'VIDEO') try { x.pause(); } catch (e) {} });
    setTimeout(function () { if (parent.__cur !== v) return; [].forEach.call(parent.querySelectorAll('video,img'), function (x) { if (x !== v) x.classList.remove('ga-on'); }); }, 260);
  }
  function playV(v, parent, onEnd) {
    var fired = false, safety, guard;
    function fin() { if (fired) return; fired = true; clearTimeout(safety); clearInterval(guard); v.onended = null; onEnd && onEnd(); }
    try { v.currentTime = 0; } catch (e) {}
    if (!v.__silent) v.muted = muted;
    var shown = false;
    function show() { if (shown) return; shown = true; showOnly(parent, v); }
    v.addEventListener('playing', show, { once: true });
    v.onended = fin;
    var p = v.play();
    if (p && p.catch) p.catch(function (e) { if (e && e.name === 'NotAllowedError') { v.muted = true; v.play().catch(function () { show(); setTimeout(fin, 3000); }); } else { show(); setTimeout(fin, 2500); } });
    /* مانظهرش الفيديو قبل ما أول فريم يجهز، علشان الشاشة ماتسودّش */
    safety = setTimeout(function chk() { if (shown) return; if (v.readyState >= 2) show(); else safety = setTimeout(chk, 250); }, 1500);
    setTimeout(show, 6000);
    guard = setInterval(function () { if (fired) return clearInterval(guard); if (v.duration && v.currentTime >= v.duration - 0.06) fin(); }, 200);
  }
  function custV(cid, n) { return vid(cid + '_' + n, 'c2/' + cid + '_' + n + '.mp4', G.els.c); }
  function preloadCust(cid) { var c = CUSTS.filter(function (x) { return x.id === cid; })[0] || { lines: {} }; ['01', '02', '03', '04', 'worse', 'calm', 'manager', 'promise', 'promise_cb', 'silence_1', 'silence_2', 'hangup'].forEach(function (n) { if (c.lines[n]) custV(cid, n); }); }

  /* الموظف: كل حالة ليها فيديو ثابت مش عشوائي
     - العميل بيتكلم ← الموظف ساكت ومركّز (الصورة الثابتة)
     - الردود ظاهرة ← بيفكّر (إيده على دقنه)
     - رد غلط / انفجار ← اتخض
     - رد صح أو وعد ← رجع هادي */
  /* G.emp بيتغير مع كل حالة جديدة، فأي فيديو قديم يخلص متأخر مايرجّعش حالة غلط */
  /* صورة الموظف الثابتة: متوتر وعرقان في كل المكالمات، إلا بعد آخر رد صح لما العميل يبقى راضي */
  function empIdle() {
    G.emp = (G.emp || 0) + 1; var E = G.els, c = CUSTS[G.ci] || {}, st = G.state || {};
    var want = V + (!st.relaxed ? 'emp_still_tense.jpg?v=1' : 'emp_still.jpg');
    if (E.estill.getAttribute('src') !== want) E.estill.src = want;
    showOnly(E.e, E.estill);
  }
  /* الموظف وهو بيفكر: متوتر وعرقان، وبيفكر وهو مبتسم بس لو آخر رد ليه كان صح والعميل رد رد حلو */
  function empThink() {
    var calm = G.state && G.state.lastOk, E = G.els, v = calm ? vid('think', 'emp_think_1.mp4', E.e, true, true) : vid('thinkT', 'emp_think_tense.mp4', E.e, true, true), tok = G.emp = (G.emp || 0) + 1;
    try { v.currentTime = 0; } catch (e) {} v.play().then(function () { if (G && G.emp === tok && G.state && G.state.asking) showOnly(E.e, v); }).catch(function () {});
  }
  function empShock(cb) {
    var v = vid('shock', 'emp_shock_tense.mp4', G.els.e, false, true), tok = G.emp = (G.emp || 0) + 1;
    playV(v, G.els.e, function () { if (G && G.emp === tok) { if (G.state && G.state.asking) empThink(); else empIdle(); } cb && cb(); });
  }

  /* ---------- الكلام المكتوب مع النطق ---------- */
  function say(cid, n, v) {
    var E = G.els, c = CUSTS[G.ci], t = c.lines[n] || '';
    E.bub.querySelector('b').textContent = c.name; var sp = E.bub.querySelector('span'); sp.textContent = '';
    E.bub.classList.add('ga-on'); clearInterval(G.capT);
    var key = cid + '_' + n, wt = WT[key], ws = t.split(' '), sp0 = SPAN[key] || [0.05, (v.duration || 3) - 0.35];
    G.capT = setInterval(function () {
      var ct = v.currentTime, cnt;
      if (wt && wt.length === ws.length) { cnt = 0; while (cnt < wt.length && ct >= wt[cnt]) cnt++; }
      else { var k = Math.max(0, Math.min(1, (ct - sp0[0]) / Math.max(0.5, sp0[1] - sp0[0]))); cnt = Math.ceil(ws.length * k); }
      sp.textContent = ws.slice(0, cnt).join(' ');
      if (v.ended || cnt >= ws.length) { sp.textContent = t; clearInterval(G.capT); }
    }, 40);
  }
  function custSays(n, cb) {
    var c = CUSTS[G.ci], v = custV(c.id, n);
    say(c.id, n, v); G.state.talking = true;
    playV(v, G.els.c, function () { if (!G) return; G.state.talking = false; clearInterval(G.capT); G.els.bub.querySelector('span').textContent = c.lines[n]; cb && cb(); });
  }

  /* ---------- اللعبة ---------- */
  function ar(n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function newRun() { return { ci: 0, calls: [], hot: 0, breaths: 0, promises: 0, booms: 0, oks: 0 }; }
  function setAnger(a) {
    a = Math.max(0, Math.min(1, a)); if (G.state) G.state.anger = a;
    var E = G.els, w = Math.round(36 + 564 * a), k = a < 0.45 ? 'g' : a < 0.7 ? 'a' : 'r';
    E.fill.style.width = w + 'px'; var src = U + 'fill_' + k + '.png'; if (E.fimg.getAttribute('src') !== src) E.fimg.src = src;
  }
  function drawPulse() {
    var s = G.state, E = G.els, lit = Math.max(1, Math.min(8, Math.ceil(s.pulse * 8 - 0.001)));
    for (var j = 0; j < 8; j++) E.seg[j].style.opacity = j < 8 - lit ? 1 : 0;
    E.pulse.classList.toggle('ga-beat', lit >= 7);
    E.brth.classList.toggle('ga-glow', s.pulse >= 0.8 && s.asking);
    E.arc.style.strokeDashoffset = 402 * (s.breathing ? Math.max(0, s.pulse) : 1);
  }
  function loop(ts) {
    if (!G) return; var s = G.state, dt = Math.min(0.1, ((ts - (G.last || ts)) / 1000)); G.last = ts;
    if (s && s.live) {
      if (s.breathing) { s.pulse = Math.max(0.12, s.pulse - 0.28 * dt); s.breathT = (s.breathT || 0) + dt; if (s.breathT > 1.2 && !s.breathCounted) { s.breathCounted = true; G.run.breaths++; } }
      else { s.breathCounted = false; s.breathT = 0; if (s.talking) s.pulse = Math.min(0.95, s.pulse + 0.06 * dt * (0.5 + s.anger)); else if (s.asking) s.pulse = Math.min(0.95, s.pulse + 0.02 * dt); }
      /* العميل مابيكمّلش كلامه قبل ما اللاعب يختار، بس لو اتأخر قوي بيقول «ألو؟» */ if (s.asking && !s.nudging && !s.breathing) { s.wait = (s.wait || 0) + dt; if (s.wait > WAIT[Math.min(2, s.sil || 0)]) nudge(); }
      drawPulse();
    }
    G.raf = requestAnimationFrame(loop);
  }
  function banner(t, ms) { var b = G.els.banner, sp = b.querySelector('span'); sp.textContent = t; sp.style.fontSize = '40px';
    /* الكلام لازم يفضل جوه اللافتة وبعيد عن علامة التعجب: بنصغّر الخط لحد ما يدخل */
    for (var fs = 40; fs > 22 && sp.scrollWidth > sp.clientWidth + 1; fs -= 2) sp.style.fontSize = fs + 'px';
    b.classList.add('ga-on'); clearTimeout(G.banT); G.banT = setTimeout(function () { if (G) b.classList.remove('ga-on'); }, ms || 1700); }
  function mineImg(i, k) { var m = G.els.mines[i]; m.src = U + 'mine_' + k + '.png'; m.classList.remove('ga-in', 'ga-tick', 'ga-cur'); void m.offsetWidth; m.classList.add(k === 'bomb' ? 'ga-tick' : 'ga-in'); }
  function boomAt(x, y, size) { var b = el('img', 'ga-boom', null, st); b.src = U + 'explosion.png'; b.alt = ''; b.style.left = x + 'px'; b.style.top = y + 'px'; b.style.width = (size || 240) + 'px'; setTimeout(function () { b.remove(); }, 850); }
  function shake() { st.classList.remove('ga-shake'); void st.offsetWidth; st.classList.add('ga-shake'); }

  function startCall(ci) {
    var c = CUSTS[ci], E = G.els;
    G.ci = ci; G.state = { anger: c.start, pulse: 0.3, live: true, ti: 0, booms: 0, bombs: [], hot: 0, excl: [], blown: {}, talking: false, asking: false };
    for (var i = 0; i < 4; i++) { E.mines[i].src = U + 'mine_armed.png'; E.mines[i].className = 'ga-mine'; }
    setAnger(c.start); E.bub.classList.remove('ga-on'); E.opts.classList.remove('ga-on'); E.opts.innerHTML = '';
    E.top.innerHTML = c.name + '<small>مكالمة ' + ['١', '٢', '٣'][ci] + ' من ٣</small>';
    preloadCust(c.id); if (CUSTS[ci + 1]) setTimeout(function () { if (G) preloadCust(CUSTS[ci + 1].id); }, 8000);
    var first = custV(c.id, '01'); try { first.currentTime = 0; } catch (e) {} showOnly(E.c, first);
    empIdle(); E.ring.classList.add('ga-on'); ringStart();
    /* الرنّة بتفضل شغالة لحد ما فيديو العميل يبدأ فعلًا، وبعدها تقف على طول */
    first.addEventListener('playing', function () { ringStop(); if (G) E.ring.classList.remove('ga-on'); }, { once: true });
    setTimeout(function () { if (!G || G.state.ti !== 0) return; turn(); }, 2600);
  }
  function turn() {
    var s = G.state, E = G.els, c = CUSTS[G.ci]; if (!G || !s.live) return;
    E.mines.forEach(function (m, i) { m.classList.toggle('ga-cur', i === s.ti && m.src.indexOf('armed') > 0); });
    E.opts.classList.remove('ga-on'); empIdle(); preloadTurn(s.ti);
    /* لو رد العميل اللي فات كان فيديو واحد فيه رده + السؤال الجاي، مانعيدش فيديو السؤال القديم */
    if (s.skipPrompt) { s.skipPrompt = false; E.bub.classList.add('ga-on'); return ask(); }
    s.q = '';
    s.q = c.lines['0' + (s.ti + 1)]; custSays('0' + (s.ti + 1), function () { ask(); });
  }
  function ask() {
    var s = G.state, E = G.els, c = CUSTS[G.ci], opts = c.turns[s.ti].slice();
    for (var i = opts.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = opts[i]; opts[i] = opts[j]; opts[j] = t; }
    E.opts.innerHTML = '<div class="ga-q">إيه ردّك؟</div>';
    opts.forEach(function (o, k) {
      var b = el('button', 'ga-o', '<em>' + ['أ', 'ب', 'ج'][k] + '</em><span></span>', E.opts); b.type = 'button'; b.querySelector('span').textContent = o[0]; if ((s.excl || []).indexOf(o) >= 0) { b.disabled = true; b.classList.add('ga-used'); b.querySelector('em').textContent = '✖'; }
      b.onclick = function () { if (!s.asking || G.state !== s || b.disabled) return; answer(o); };
    });
    s.asking = true; s.wait = 0; E.opts.classList.remove('ga-hold'); E.opts.classList.add('ga-on'); empThink();
  }
  /* لو اللاعب اتأخر في الرد: العميل يقول «ألو؟ حضرتك سامعني؟»، وبعدها «ألو؟!…»، والتالتة يقفل السكة */
  var WAIT = [12, 10, 10];
  function nudge() {
    var s = G.state, E = G.els, c = CUSTS[G.ci]; s.sil = (s.sil || 0) + 1; G.run.sil = (G.run.sil || 0) + 1;
    s.asking = false; s.nudging = true; setAnger(s.anger + 0.06);
    E.opts.classList.add('ga-hold'); empIdle();
    if (s.sil >= 3) { E.opts.classList.remove('ga-on'); custSays('hangup', function () { if (G && G.state === s) endCall('hangup'); }); return; }
    custSays('silence_' + s.sil, function () {
      if (!G || G.state !== s) return; s.nudging = false;
      /* يرجع كلام السؤال في الفقاعة علشان اللاعب يفتكر هو بيرد على إيه */
      E.bub.querySelector('span').textContent = s.q || c.lines['0' + (s.ti + 1)];
      s.asking = true; s.wait = 0; E.opts.classList.remove('ga-hold'); empThink();
    });
  }
  /* بعد رد غلط: العميل بيتضايق (فيديو worse) وبيستنى رد تاني على نفس الجملة، والرد الغلط مابيظهرش تاني.
     كده الجملة الجاية من العميل دايمًا مبنية على رد اتقبل، ومفيش فيديو يطلع مش على مقاس الاختيار */
  function reAsk() {
    var s = G.state, E = G.els, c = CUSTS[G.ci];
    E.bub.querySelector('b').textContent = c.name; E.bub.querySelector('span').textContent = s.q || c.lines['0' + (s.ti + 1)];
    E.bub.classList.add('ga-on'); E.mines[s.ti].classList.add('ga-cur'); ask();
  }
  /* بعد الاختيار: اللوحة نفسها بتعرض ردّك ونتيجته، ومفيش أي كلام تاني فوقها */
  function feedback(o, cls, why) {
    var E = G.els; E.opts.innerHTML = '<div class="ga-fb"><div class="ga-q">ردّك:</div><div class="ga-pk ' + cls + '"></div><div class="ga-why ' + cls + '"></div></div>';
    E.opts.querySelector('.ga-pk').textContent = o[0]; E.opts.querySelector('.ga-why').textContent = why;
  }
  /* مجدي: كل اختيار ليه فيديو للموظف وهو بيقوله، وبعده رد العميل الخاص بالاختيار ده بالظبط */
  var MERGED = { r1a: 1, r2a: 1, r2b: 1, r3a: 1, r3b: 1 };
  function preloadTurn(ti) {
    var c = CUSTS[G.ci]; if (!c.turns[ti]) return;
    c.turns[ti].forEach(function (o) { if (o[3]) { vid(o[3], 'e/' + o[3] + '.mp4', G.els.e, false, false); if (o[4]) custV(c.id, o[4]); } });
  }
  function answerV(o) {
    var c = CUSTS[G.ci], s = G.state, E = G.els, kind = o[1], hot = s.pulse >= 0.8, i = s.ti;
    s.asking = false; snd('click', 0.6); E.bub.classList.remove('ga-on'); E.mines[i].classList.remove('ga-cur');
    if (hot) { s.hot++; G.run.hot++; }
    if (kind === 'ok') feedback(o, 'ga-ok', hot ? '✔ رد صح، بس وإنت منفعل. اتنفّس قبل ما ترد.' : '✔ ' + o[2]);
    else if (kind === 'promise') feedback(o, 'ga-pro', '⏱ ' + o[2]);
    else feedback(o, 'ga-bad', '✖ ' + o[2]);
    var ev = vid(o[3], 'e/' + o[3] + '.mp4', E.e, false, false); G.emp = (G.emp || 0) + 1;
    /* بيبتسم بس لو المكالمة هتخلص بهدوء: آخر رد صح ومفيش وعود مستنية تنفجر */
    if (kind === 'ok' && i === 3 && !s.bombs.length) s.relaxed = true;
    playV(ev, E.e, function () { if (!G || G.state !== s) return; empIdle(); after(); });
    function react(n, cb) { setTimeout(function () { if (G && G.state === s) custSays(n, cb); }, 450); }
    function done(fn) { if (G && G.state === s) { E.opts.classList.remove('ga-on'); fn(); } }
    function after() {
      if (kind === 'ok') {
        s.lastBad = false; s.lastOk = true; if (!s.blown[i]) { mineImg(i, 'ok'); G.run.oks++; }
        snd('good', 0.7); E.cw.classList.remove('ga-go'); void E.cw.offsetWidth; E.cw.classList.add('ga-go');
        setAnger(s.anger - (hot ? 0.08 : 0.16));
        if (o[4]) react(o[4], function () { if (MERGED[o[4]]) { s.skipPrompt = true; s.q = c.lines[o[4]]; } done(function () { next(250); }); });
        else setTimeout(function () { done(function () { next(250); }); }, 600);
      } else if (kind === 'promise') {
        mineImg(i, 'bomb'); snd('tick', 0.6); s.bombs.push(i); G.run.promises++; s.lastOk = false;
        setAnger(s.anger - 0.06);
        react(o[4], function () { if (MERGED[o[4]]) { s.skipPrompt = true; s.q = c.lines[o[4]]; } done(function () { next(250); }); });
      } else {
        mineImg(i, 'boom'); boomAt(MX[i] + 65, MY + 55, 240); snd('boom', 0.8); shake(); E.cs.classList.remove('ga-go'); void E.cs.offsetWidth; E.cs.classList.add('ga-go');
        s.blown[i] = true; s.booms++; G.run.booms++; s.lastOk = false; setAnger(s.anger + 0.16); banner('اللغم انفجر!');
        empShock();
        if (s.booms >= 3) { setTimeout(function () { done(function () { endCall('manager'); }); }, 1800); return; }
        s.excl.push(o);
        react(o[4], function () { done(function () { setTimeout(function () { if (G && G.state === s) reAsk(); }, 300); }); });
      }
    }
  }
  function answer(o) {
    var s = G.state, E = G.els, kind = o[1], hot = s.pulse >= 0.8, i = s.ti;
    if (o[3]) return answerV(o);
    s.asking = false; snd('click', 0.6); E.bub.classList.remove('ga-on'); E.mines[i].classList.remove('ga-cur');
    if (hot) { s.hot++; G.run.hot++; }
    if (kind === 'ok') {
      empIdle();
      feedback(o, 'ga-ok', hot ? '✔ رد صح، بس وإنت منفعل. اتنفّس قبل ما ترد.' : '✔ ' + o[2]);
      s.lastBad = false; s.lastOk = true; if (!s.blown[i]) { mineImg(i, 'ok'); G.run.oks++; }
      snd('good', 0.7); E.cw.classList.remove('ga-go'); void E.cw.offsetWidth; E.cw.classList.add('ga-go');
      setAnger(s.anger - (hot ? 0.08 : 0.16));
      setTimeout(function () { if (G && G.state === s) { E.opts.classList.remove('ga-on'); next(450); } }, 2200);
    } else if (kind === 'promise') {
      empIdle();
      feedback(o, 'ga-pro', '⏱ ' + o[2]);
      mineImg(i, 'bomb'); snd('tick', 0.6); s.bombs.push(i); G.run.promises++;
      setAnger(s.anger - 0.06);
      setTimeout(function () { if (G && G.state === s) { E.opts.classList.remove('ga-on'); next(450); } }, 2400);
    } else {
      feedback(o, 'ga-bad', '✖ ' + o[2]);
      mineImg(i, 'boom'); boomAt(MX[i] + 65, MY + 55, 240); snd('boom', 0.8); shake(); E.cs.classList.remove('ga-go'); void E.cs.offsetWidth; E.cs.classList.add('ga-go');
      s.blown[i] = true; s.booms++; G.run.booms++; setAnger(s.anger + 0.16); banner('اللغم انفجر!');
      empShock();
      if (s.booms >= 3) { setTimeout(function () { if (G && G.state === s) { E.opts.classList.remove('ga-on'); endCall('manager'); } }, 2200); return; }
      s.excl.push(o);
      setTimeout(function () {
        if (!G || G.state !== s) return; E.opts.classList.remove('ga-on');
        custSays('worse', function () { setTimeout(function () { if (G && G.state === s) reAsk(); }, 300); });
      }, 2400);
    }
  }
  function next(ms) {
    setTimeout(function () { if (!G) return; var s = G.state; s.ti++; s.excl = []; if (s.ti >= 4) return finishTurns(); turn(); }, ms);
  }
  var PB = {
    emp_magdy_t2b: [3, 'بعد أسبوع… والتعويض ماوصلش'], emp_magdy_t3b: [1, 'الساعة خمسة عدّت… والفني ماجاش'], emp_magdy_t4b: [1, 'الساعة خمسة عدّت… والنت لسه فاصل'],
    emp_hala_t2b: [1, 'بعد نص ساعة… والنت لسه فاصل'], emp_hala_t3b: [3, 'أول الشهر… والفاتورة جت كاملة'], emp_hala_t4b: [4, 'بعد أسبوع… والعطل رجع تاني'],
    emp_karim_t2b: [1, 'آخر النهارده… ومفيش حاجة اتحلت'], emp_karim_t3b: [2, 'تاني يوم الصبح… ولسه مفيش حاجة'], emp_karim_t4b: [2, 'تاني يوم… ولا حاجة اتحلت'] };
  function finishTurns() {
    var s = G.state, c = CUSTS[G.ci];
    if (s.bombs.length) {
      /* الوعد بيتحاسب عليه بعدين: نقفز في الوقت، العميل يتصل تاني ويقول إن الوعد ماحصلش، وبعدها القنابل تنفجر */
      var cb = c.lines.promise_cb ? 'promise_cb' : null;
      G.els.opts.classList.remove('ga-on'); empIdle();
      /* اللافتة على حسب الوعد اللي اتقال: أقرب ميعاد وعد بيه الموظف */
      var pb = s.bombs.map(function (k) { var o = c.turns[k].filter(function (x) { return x[1] === 'promise'; })[0]; return PB[o && o[3]] || [9, 'بعد شوية… الوعد ماتنفّذش']; }).sort(function (a, b) { return a[0] - b[0]; })[0];
      banner(pb[1], 2600);
      setTimeout(function () {
        if (!G || G.state !== s) return;
        if (!cb) return blowAll();
        snd('tick', 0.6); custSays(cb, blowAll);
      }, 2800);
      function blowAll() {
        var k = 0;
        (function blow() {
          if (!G || G.state !== s) return; if (k >= s.bombs.length) {
            setAnger(s.anger + 0.12);
            if (cb) return setTimeout(function () { if (G && G.state === s) endCall('promise'); }, 600);
            return custSays('promise', function () { endCall(s.booms >= 3 ? 'manager' : 'promise'); });
          }
          var i = s.bombs[k++]; mineImg(i, 'boom'); boomAt(MX[i] + 65, MY + 55, 260); snd('boom', 0.9); shake(); s.booms++; G.run.booms++;
          if (k === 1) empShock();
          banner('القنبلة الموقوتة انفجرت!', 1500); setTimeout(blow, 1200);
        })();
      }
      return;
    }
    custSays('calm', function () { endCall('calm'); });
  }
  function endCall(r) {
    var s = G.state, E = G.els, c = CUSTS[G.ci]; s.asking = false; s.live = false; E.opts.classList.remove('ga-on');
    if (r !== 'calm') s.relaxed = false;
    G.run.calls.push({ name: c.name, r: r, hot: s.hot });
    function after(ms) { setTimeout(function () { if (G) callCard(r); }, ms || 700); }
    if (r !== 'calm') setAnger(1);
    /* بعد ما الوعد يتكشف العميل بيطلب المدير، ويحصل الانفجار الكبير */
    if (r === 'manager' || r === 'promise' || r === 'hangup' || r === 'rude') {
      var go = function () {
        var f = el('div', 'ga-flash', null, st); setTimeout(function () { f.remove(); }, 600);
        var bg = el('img', 'ga-big', null, st); bg.src = U + 'explosion.png'; bg.alt = ''; bg.style.width = '640px'; setTimeout(function () { bg.remove(); }, 1700);
        E.mines.forEach(function (m, k) { if (m.src.indexOf('mine_boom') < 0) mineImg(k, 'boom'); });
        snd('boom', 1); shake(); banner(r === 'manager' || r === 'promise' ? 'العميل طلب المدير!' : 'العميل قفل السكة!', 2400);
        empShock(); after(2000);
      };
      if (r === 'manager' || r === 'promise') custSays('manager', go); else go();
      return;
    }
    if (r === 'calm') { E.cw.classList.remove('ga-go'); void E.cw.offsetWidth; E.cw.classList.add('ga-go'); banner('العميل هدي ✔', 1900); }
    empIdle(); after(r === 'calm' ? 1500 : 700);
  }
  function callCard(r) {
    var c = CUSTS[G.ci], last = G.ci >= CUSTS.length - 1;
    G.els.bub.classList.remove('ga-on');
    var F = c.id === 'hala', cu = F ? 'العميلة' : 'العميل';
    var msg = r === 'calm' ? ['هدّيت ' + c.name + ' ✔', 'رديت على ' + (F ? 'إحساسها' : 'إحساسه') + ' وقدّمت حل حقيقي.'] :
      r === 'promise' ? ['الوعد رجّع الغضب', 'الوعد اللي مش في إيدك بيهدّي دلوقتي وبيفجّر المكالمة في الآخر.'] :
        r === 'rude' ? [F ? 'العميلة قفلت السكة' : 'العميل قفل السكة', F ? 'آخر رد كان دفاعي أو هجومي، فالعميلة قفلت وهي متضايقة. آخر جملة بتفضل في دماغها.' : 'آخر رد كان دفاعي أو هجومي، فالعميل قفل وهو متضايق. آخر جملة بتفضل في دماغه.'] :
        r === 'hangup' ? [F ? 'العميلة قفلت السكة' : 'العميل قفل السكة', 'سبت ' + cu + (F ? ' مستنية' : ' مستني') + ' من غير رد. حتى لو محتاج تفكّر، قول «معاك يا فندم» الأول.'] :
        [F ? 'العميلة طلبت المدير' : 'العميل طلب المدير', 'تلات ألغام انفجرت في المكالمة. ابدأ بالتعاطف، وبعدها الحل.'];
    var ov = el('div', 'ga-ov', '<div class="ga-card"><h1></h1><div class="ga-note"></div><div class="ga-btns"><button type="button" class="ga-gbtn"></button></div></div>', st);
    ov.querySelector('h1').textContent = msg[0]; ov.querySelector('.ga-note').textContent = msg[1];
    var b = ov.querySelector('.ga-gbtn'); b.textContent = last ? 'شوف نتيجتك' : 'المكالمة اللي بعدها';
    b.onclick = function () { ov.remove(); if (last) debrief(); else startCall(G.ci + 1); };
    b.focus();
  }
  function pick() {
    var r = G.run, calm = r.calls.filter(function (c) { return c.r === 'calm'; }).length;
    if (calm === 3 && r.hot === 0 && r.promises === 0 && r.booms === 0) return 'good';
    if (r.promises > 0) return 'promise';
    if (r.hot >= 2) return 'hot';
    return 'word';
  }
  function debrief() {
    var r = G.run, calm = r.calls.filter(function (c) { return c.r === 'calm'; }).length;
    window.__gmAng = pick();
    var play = window.__gmPlay, seq = window.__gmSeq;
    function card() {
      if (!G) return;
      var ov = el('div', 'ga-ov', '<div class="ga-card"><h1>نتيجة الوردية<small>التنظيم الذاتي · التعاطف</small></h1><div class="ga-res"></div><div class="ga-calls"></div><div class="ga-note"></div><div class="ga-btns"><button type="button" class="ga-gbtn">العب تاني</button><button type="button" class="ga-gbtn ga-sec">رجوع للمكتبة</button></div></div>', st);
      ov.querySelector('.ga-res').innerHTML = '<div><b>' + ar(calm) + '/٣</b><span>عملاء هدّيتهم</span></div><div><b>' + ar(r.oks) + '/١٢</b><span>ألغام فكّيتها</span></div><div><b>' + ar(r.hot) + '</b><span>ردود وإنت منفعل</span></div>';
      var cl = ov.querySelector('.ga-calls');
      r.calls.forEach(function (c) { var d = el('div', '', '<span></span><span></span>', cl); d.firstChild.textContent = c.name; d.lastChild.textContent = c.r === 'calm' ? 'هدي ✔' : c.r === 'promise' ? 'الوعد انفجر ✖' : (c.r === 'hangup' || c.r === 'rude') ? 'قفل السكة ✖' : 'طلب المدير ✖'; d.lastChild.className = c.r === 'calm' ? 'ga-w' : 'ga-l'; });
      ov.querySelector('.ga-note').textContent = r.promises ? 'خلي بالك: ' + ar(r.promises) + ' وعد مش في إيدك. الوعد بيهدّي دلوقتي وبيرجع ينفجر.' : r.hot ? 'اتنفّست ' + ar(r.breaths) + ' مرة. كل ما تهدّي نبضك قبل الرد، الرد الصح بيبان أوضح.' : r.booms ? 'فجّرت ' + ar(r.booms) + ' لغم برد دفاعي أو هجومي. ابدأ بالتعاطف، وبعدها الحل.' : 'ممتاز: هدّيت نفسك الأول، ورديت على الإحساس قبل الحل.';
      var bs = ov.querySelectorAll('.ga-gbtn');
      bs[0].onclick = function () { ov.remove(); G.run = newRun(); startCall(0); };
      bs[1].onclick = quit; bs[0].focus();
    }
    if (play && seq) { G.els.opts.classList.remove('ga-on'); hideForVideo(true); play(seq('anger', window.__gmAng, false), function () { hideForVideo(false); card(); }); }
    else card();
  }
  function hideForVideo(on) { if (root) root.style.visibility = on ? 'hidden' : ''; for (var k in vids) try { vids[k].pause(); } catch (e) {} }

  /* ---------- شاشة البداية ---------- */
  function startScreen() {
    build(); var E = G.els;
    G.run = newRun(); G.state = null;
    var c0 = custV('magdy', '01'); c0.preload = 'auto'; showOnly(E.c, c0); empIdle(); setAnger(0.6);
    E.top.innerHTML = '';
    var ov = el('div', 'ga-ov', '<div class="ga-card"><h1>خط الغضب<small>شركة إنترنت · ٣ مكالمات · ٨–١٠ دقائق</small></h1>' +
      '<div class="ga-sk"><span>التعاطف · Empathy</span><span>التنظيم الذاتي · Self-Regulation</span><span>L2–L3</span></div>' +
      '<h3>هتتعلّم إزاي</h3><ul><li>تهدّي نفسك قبل ما ترد، حتى والعميل بيعلّي صوته.</li><li>ترد على الإحساس اللي ورا كلام العميل قبل الحل.</li><li>تقدّم حل حقيقي بخطوة وميعاد، من غير وعود مش في إيدك.</li></ul>' +
      '<h3>إزاي هتلعب</h3><ol><li>العميل بيتكلم على الشمال، والردود بتظهر بعد ما يخلص كلامه.</li><li>لو نبضك أحمر: اضغط مطوّل «اتنفّس» الأول.</li><li>كل جملة = لغم. ٣ انفجارات = العميل يطلب المدير.</li></ol>' +
      '<div class="ga-rules"><div><img src="' + U + 'mine_ok.png" alt="">رد صح = يتفك</div><div><img src="' + U + 'mine_boom.png" alt="">رد غلط = ينفجر</div><div><img src="' + U + 'mine_bomb.png" alt="">وعد = قنبلة موقوتة</div></div>' +
      '<div class="ga-btns"><button type="button" class="ga-gbtn">ابدأ الوردية</button><button type="button" class="ga-gbtn ga-sec">▶ شاهد شرح المنتور</button></div></div>', st);
    var bs = ov.querySelectorAll('.ga-gbtn');
    bs[0].onclick = function () { ov.remove(); go(); };
    bs[1].onclick = function () { ov.remove(); intro(go); };
    bs[0].focus();
    function go() { if (!G.raf) G.raf = requestAnimationFrame(loop); startCall(0); }
  }

  /* ---------- فيديو المقدمة ----------
     في الفيديو كارت «التحكم في الأعصاب» بيظهر (ثانية ~١٦) قبل كارت «التعاطف» (ثانية ~٢٢)، والمنتور بيقول العكس.
     الحل: بنعرض الفيديو على كانفاس، ونلقط الكارتين من الفيديو نفسه، ونبدّل أماكنهم ومواعيدهم. */
  var IV = { src: 'anger_intro.mp4?v=12', T1: 15.72, T2: 21.62, END: 29.05, BG: 14.8, FULL: 23.2 };
  function introPrep(done) {
    var h = document.createElement('video'), P = {}; h.muted = true; h.preload = 'auto'; h.src = V + IV.src; h.playsInline = true;
    var c = document.createElement('canvas'); c.width = 1920; c.height = 1080; var g = c.getContext('2d', { willReadFrequently: true });
    function grab(t, cb) { h.onseeked = function () { h.onseeked = null; var k = document.createElement('canvas'); k.width = 1920; k.height = 1080; k.getContext('2d').drawImage(h, 0, 0, 1920, 1080); cb(k); }; h.currentTime = t; }
    h.addEventListener('loadeddata', function () {
      grab(IV.BG, function (bg) {
        grab(IV.FULL, function (full) {
          /* مكان الكارتين في الفيديو (متقاس من فريمات الفيديو نفسه، بكسل 1920×1080) */
          P.r1 = { x: 1094, y: 684, w: 800, h: 164 };
          P.r2 = { x: 1094, y: 859, w: 800, h: 164 };
          window.__gaIV = { r1: P.r1, r2: P.r2, ok: true };
          P.bg = bg; P.full = full; done(P);
        });
      });
    });
    h.addEventListener('error', function () { done(null); });
  }
  function introDraw(g, v, t, P) {
    g.drawImage(v, 0, 0, 1920, 1080);
    if (!P || t < IV.T1 - 0.05 || t > IV.END + 0.3) return;
    var fade = t > IV.END ? Math.max(0, 1 - (t - IV.END) / 0.25) : 1;
    function slot(dst, src, t0) {
      /* امسح الكارت الأصلي بالخلفية، وحط مكانه الكارت التاني */
      g.globalAlpha = fade; g.drawImage(P.bg, dst.x, dst.y, dst.w, dst.h, dst.x, dst.y, dst.w, dst.h);
      var k = Math.max(0, Math.min(1, (t - t0) / 0.35)), e = 1 - Math.pow(1 - k, 3);
      if (k > 0) { g.globalAlpha = fade * e; var dx = (1 - e) * 40; g.drawImage(P.full, src.x, src.y, src.w, src.h, dst.x + dx, dst.y, dst.w, dst.h); }
      g.globalAlpha = 1;
    }
    slot(P.r1, P.r2, IV.T1 + 0.08);                 /* أول كارت يظهر = التعاطف */
    if (t >= IV.T2 - 0.05) slot(P.r2, P.r1, IV.T2 + 0.08); /* تاني كارت = التحكم في الأعصاب */
  }
  function intro(cb) {
    /* الفيديو نفسه بيتعرض على طول (من غير رسم على كانفاس)، فالصوت والشفايف والكروت بيفضلوا مع بعض */
    var w = el('div', 'ga-ivid', '<video playsinline preload="auto" src="' + V + IV.src + '"></video>', root);
    var v = w.querySelector('video'), x = el('button', 'ga-x ga-skip', 'تخطّى ⏭', w), ended = false;
    x.type = 'button';
    function end() { if (ended) return; ended = true; try { v.pause(); } catch (e) {} w.remove(); cb(); }
    x.onclick = end; v.onended = end; v.muted = muted;
    v.play().catch(function () { v.muted = true; v.play().catch(end); });
  }
  /* صفحة فحص داخلية: #anger-dbg=بداية,خطوة[,x:y:w:h][,fix] */
  function dbgSheet(h) {
    var a = (h.split('=')[1] || '0,1').split(','), t0 = +a[0], stp = +a[1], cx = a[2] && a[2] !== 'fix' ? a[2].split(':').map(Number) : null, fix = a.indexOf('fix') > 0;
    var cv = document.createElement('canvas'); cv.width = 1920; cv.height = 1080; cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:99999;background:#111;direction:ltr';
    document.body.appendChild(cv); var g = cv.getContext('2d'), v = document.createElement('video'); v.muted = true; v.preload = 'auto'; v.src = V + IV.src;
    var tmp = document.createElement('canvas'); tmp.width = 1920; tmp.height = 1080; var tg = tmp.getContext('2d');
    function run(P) {
      var k = 0, N = 16; g.direction = 'ltr'; g.textAlign = 'left'; g.fillStyle = '#ff0'; g.font = 'bold 30px monospace';
      g.fillText('dur ' + v.duration.toFixed(2) + (window.__gaIV ? ' r1 ' + [__gaIV.r1.x, __gaIV.r1.y, __gaIV.r1.w, __gaIV.r1.h].join(':') + ' r2 ' + [__gaIV.r2.x, __gaIV.r2.y, __gaIV.r2.w, __gaIV.r2.h].join(':') + ' ok=' + __gaIV.ok : ' noP'), 10, 1070);
      (function nx() {
        if (k >= N) return; var t = t0 + k * stp; if (t > v.duration) return; v.currentTime = t;
        v.onseeked = function () {
          var X = (k % 4) * 480, Y = Math.floor(k / 4) * 262; introDraw(tg, v, fix ? t : -1, fix ? P : null);
          if (cx) g.drawImage(tmp, cx[0], cx[1], cx[2], cx[3], X, Y, 476, 240); else g.drawImage(tmp, X, Y, 476, 240);
          g.fillStyle = '#ff0'; g.fillText(t.toFixed(2), X + 6, Y + 258); k++; nx();
        };
      })();
    }
    v.addEventListener('loadeddata', function () { if (fix) introPrep(run); else run(null); });
  }

  /* ---------- تشغيل حسب الصفحة ---------- */
  function check() {
    var h = (location.hash || '').replace('#', '');
    if (h.indexOf('anger-dbg') === 0) { if (!window.__gaDbg) { window.__gaDbg = 1; dbgSheet(h); } return; }
    if (h === 'anger-line') { if (!active) { active = true; window.__gmAngerOwn = true; setTimeout(function () { if (active && !root) startScreen(); }, 50); } }
    else if (active) { destroy(); window.__gmAngerOwn = false; }
  }
  addEventListener('hashchange', check);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', check); else check();
  setInterval(check, 700);
})();
