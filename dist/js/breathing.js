(function () {
  "use strict";
  const lessons = [
  {
    "id": "pursed-lip",
    "title": "التنفّس مع ضمّ الشفتين",
    "en": "Pursed-Lip Breathing",
    "intro": "طريقة لإخراج الهواء ببطء عبر فتحة صغيرة بين الشفتين.",
    "goal": "تعلّم إبطاء الزفير وإرخاء الكتفين عند الشعور بضيق النفس.",
    "steps": [
      "اجلس بوضع مريح، وأسند ظهرك وأرخِ الرقبة والكتفين.",
      "أغلق فمك برفق ودع الهواء يدخل من الأنف براحة.",
      "ضُمّ شفتيك بخفة كأنك على وشك التصفير. دع الهواء يخرج ببطء دون دفع."
    ],
    "question": "كيف يخرج الهواء في هذه التقنية؟",
    "answers": [
      "بهدوء عبر فتحة صغيرة بين الشفتين",
      "بدفع قوي عبر فم مفتوح"
    ],
    "correct": 0
  },
  {
    "id": "diaphragmatic",
    "title": "التنفّس الحجابي",
    "en": "Diaphragmatic Breathing",
    "intro": "تقنية تلاحظ فيها حركة البطن مع التنفّس وتُبقي أعلى الصدر مسترخيًا قدر الإمكان.",
    "goal": "التعرّف إلى حركة الحجاب الحاجز وتقليل الجهد الزائد في الكتفين.",
    "steps": [
      "اجلس مستندًا براحة. ضع يدًا على أعلى الصدر، والأخرى على البطن أسفل الأضلاع.",
      "دع الهواء يدخل بلطف من الأنف. لاحظ ارتفاع يد البطن، مع حركة أقلّ في يد الصدر.",
      "ازفر برفق من الفم ودع البطن يعود إلى وضعه الطبيعي، دون ضغط بيدك."
    ],
    "question": "ما الحركة المتوقّعة أثناء الشهيق الحجابي؟",
    "answers": [
      "ارتفاع الكتفين ودخول البطن للداخل",
      "تحرّك البطن للخارج مع بقاء أعلى الصدر هادئًا نسبيًا"
    ],
    "correct": 1
  }
];
  const button = (action, label) => '<button type="button" class="btn-lg btn-outline" data-lab="' + action + '">' + label + '</button>';
  const source = 'https://www.lung.org/lung-health-diseases/wellness/breathing-exercises';
  function index() {
    return '<div class="grid grid-2">' + lessons.map(t => '<a class="panel" href="#/breathing/' + t.id + '"><h2 class="font-display h-sub">' + t.title + '</h2><p lang="en" dir="ltr">' + t.en + '</p><p class="mt-sm">' + t.intro + '</p></a>').join('') + '</div>';
  }
  function posture(belly) {
    return `<svg viewBox="0 0 300 225" role="img" aria-label="جلوس مع إسناد الظهر والقدمين على الأرض${belly ? ' ويد على الصدر وأخرى على البطن' : ' وكتفين مسترخيين'}">
      <rect width="300" height="225" rx="20" fill="#edf3e7"/>
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M72 73l12 82h85m-79 0-5 52m72-53 9 53" stroke="#537261" stroke-width="9"/>
      <path d="M115 145l62 6 6 49h21" stroke="#2c5149" stroke-width="16"/>
      <path d="M109 147l48 13 2 43h22" stroke="#487466" stroke-width="16"/>
      <path d="M111 68q-17 10-20 34l3 40q18 10 42 1l-4-51q-2-18-21-24" fill="#70a791" stroke="#426d5d" stroke-width="3"/>
      <path d="M107 72l1-15m12 8 1 9" stroke="#ca936b" stroke-width="9"/>
      <path d="M102 28q10-12 27-2 9 6 7 17l5 9-7 2q-1 13-13 13-20-4-21-23z" fill="#deae85" stroke="#805a43" stroke-width="2"/>
      <path d="M101 46q-10-25 14-27 15-1 21 12-13-2-22 5l-4 11z" fill="#394f46" stroke="none"/>
      <path d="${belly ? 'M111 84l9 31 17-21M105 88l-2 41 30-7' : 'M109 86l8 37 36 20'}" stroke="#deae85" stroke-width="10"/>
      <path d="M67 211h156" stroke="#899e87" stroke-width="3"/></g></svg>`;
  }
  function diagram(belly) {
    const art = belly ? `<path d="M117 40q-24 11-26 45l-4 100h76" fill="#416e60" stroke="#a7d0b3" stroke-width="3"/>
      <path class="lab-chest" d="M117 40q42 4 50 43l-2 20h-52z" fill="#639783" stroke="#b3d8c0" stroke-width="3"/>
      <path class="lab-belly" d="M113 103h52q14 37-2 82h-51z" fill="#8abd99" stroke="#d4edc1" stroke-width="3"/>
      <path class="lab-diaphragm" d="M100 106q29-25 62 0" fill="none" stroke="#ffe6a1" stroke-width="5"/>
      <g stroke="#c3dfcb" stroke-width="1.5"><path d="M166 78h30"/><path d="M175 145h21"/></g>
      <g fill="white" text-anchor="middle" font-size="15"><text x="219" y="82">الصدر</text><text x="219" y="150">البطن</text></g>` :
      `<path d="M65 183q22-15 24-42V120Q48 96 56 63q4-41 49-43 45 1 48 48l13 23-14 5 1 10q1 8-2 13 1 20-24 21v20l32 23" fill="#b98d70" stroke="#f3d2ae" stroke-width="3"/>
      <path d="M58 78q-18-38 17-57 38-20 64 5-29-2-51 15l-12 34z" fill="#38534b"/>
      <path d="M133 66l8 1m12 29-6 1" fill="none" stroke="#392f29" stroke-width="3"/>
      <path class="lab-lip-rest" d="M139 111h15" stroke="#573d33" stroke-width="3"/>
      <path class="lab-lip-purse" d="M141 107q12 0 19 4-9 6-18 6" fill="#c77567" stroke="#643e36" stroke-width="2"/>
      <g class="lab-in" fill="none" stroke="#c7efdc" stroke-width="4"><path class="lab-stream" d="M252 60Q197 62 163 90"/><path d="m169 78-9 14 16-4"/></g>
      <g class="lab-out" fill="none" stroke="#ffe3a2" stroke-width="4"><path class="lab-stream" d="M166 112q44 1 85 23"/><path d="m245 123 10 14-17-1"/></g>`;
    return '<svg class="lab-diagram" viewBox="0 0 280 210" role="img" aria-label="' + (belly ? 'حركة الصدر والبطن والحجاب الحاجز' : 'اتجاه الهواء عند الأنف والشفتين') + '"><rect width="280" height="210" rx="16" fill="#173e33"/>' + art + '</svg>';
  }
  function page(t) {
    const belly = t.id === 'diaphragmatic';
    return '<article class="lab stack-lg" data-technique="' + t.id + '"><a class="text-link" href="#/breathing">كل تقنيات المختبر</a>' +
      '<header><p lang="en" dir="ltr" class="small">' + t.en + '</p><h1 class="font-display h-page">' + t.title + '</h1><p>' + t.intro + '</p><p><strong>هدف التعلّم</strong> · ' + t.goal + '</p></header>' +
      '<div class="btn-row">' + button('larger','تكبير الخط') + button('smaller','تصغير الخط') + '</div>' +
      '<aside class="safety"><div><strong>قبل التجربة</strong><p>' + (belly ? 'قد لا يناسب التنفّس الحجابي جميع مرضى COPD. تعلّمه بتوجيه أخصائي التأهيل بعد التأكد من ملاءمته لك. ' : '') +
      'المشهد للتعلّم فقط؛ لا يقيس تنفّسك أو إتقانك. لا تحبس النفس أو تجبر نفسك على نفس عميق. توقّف إذا شعرت بدوار أو زاد ضيق النفس، واتبع خطة فريقك الطبي. اطلب المساعدة العاجلة عند ضيق شديد أو غير معتاد.</p></div></aside>' +
      '<section class="panel"><h2 class="h-sub">الوضعية والخطوات</h2><div class="grid grid-2 mt-sm"><ol class="lab-steps">' +
      t.steps.map((step,i)=>'<li>' + step + '<div>' + button('listen-'+i,'استمع للخطوة '+(i+1)) + '</div></li>').join('') + '</ol><figure>' + posture(belly) + '<figcaption>اجلس براحة، وأرخِ الرقبة والكتفين.</figcaption></figure></div></section>' +
      '<section class="panel"><h2 class="h-sub">شاهد واستمع</h2><p>شاهد شرحًا للحركة أو اختر المرحلة بنفسك. سرعة الرسم للعرض فقط. تنفّس بالوتيرة التي تناسبك.</p>' +
      '<div class="btn-row mt-sm">' + button('sound','تفعيل التوجيه الصوتي') + button('stop-audio','إيقاف الصوت') + '</div><p class="small muted" data-audio role="status"></p>' +
      '<div class="lab-stage grid grid-2 mt-md"><div>' + diagram(belly) + '</div><div aria-live="polite"><h3 class="h-small" data-phase-label>جاهز للمشاهدة</h3><p data-caption>ابدأ العرض أو اختر الشهيق أو الزفير.</p></div></div>' +
      '<div class="btn-row mt-md">' + button('start','بدء المحاكاة') + button('stop','إيقاف المحاكاة') + button('restart','إعادة العرض') +
      button('inhale','عرض الشهيق') + button('exhale','عرض الزفير') + '</div></section>' +
      '<section class="panel"><h2 class="h-sub">اختبر فهمك</h2><p>' + t.question + '</p><div class="btn-row mt-sm">' +
      t.answers.map((a,i)=>button('answer-'+i,a)).join('') + '</div><p role="status" data-feedback></p></section>' +
      '<div class="btn-row">' + button('complete',window.KN_STORE.data.completedLessons.includes(t.id) ? 'مكتمل · إلغاء علامة الإنجاز' : 'أكملت الدرس') + '<a class="btn-lg btn-outline" href="#/progress">عرض تقدّمي</a></div>' +
      '<p class="small"><a class="text-link" href="'+source+'">المصدر التعليمي · جمعية الرئة الأمريكية</a></p></article>';
  }
  let cleanup = () => {};
  function mount(root) {
    const lab = root.querySelector('.lab');
    if (!lab) return;
    const t = lessons.find(item => item.id === lab.dataset.technique);
    const audio = new Audio();
    const stage = lab.querySelector('.lab-stage');
    const sound = lab.querySelector('[data-lab="sound"]');
    const audioNote = lab.querySelector('[data-audio]');
    let timer, audible = false, phase = -1, size = 1, running = false;
    function silence() { audio.onended = audio.onerror = null; audio.pause(); }
    function stop() { clearTimeout(timer); silence(); running = false; stage.classList.remove('moving'); }
    function speak(i, done) {
      silence();
      audio.src = 'assets/breathing/' + t.id + '-' + i + '.mp3';
      const expected = audio.src;
      function failed() {
        if (!lab.isConnected || expected !== audio.src) return;
        audioNote.textContent = 'تعذّر تشغيل الصوت. يمكنك متابعة الشرح المكتوب واختيار المرحلة يدويًا.';
        stop();
      }
      audio.onended = done || null;
      audio.onerror = failed;
      audio.play().catch(error => { if (error.name !== 'AbortError') failed(); });
    }
    function show(i, auto) {
      stop(); phase = i; running = auto;
      stage.dataset.phase = i;
      stage.classList.add('moving');
      lab.querySelector('[data-phase-label]').textContent = ['الوضعية','الشهيق','الزفير'][i];
      lab.querySelector('[data-caption]').textContent = t.steps[i];
      lab.querySelectorAll('.lab-steps li').forEach((li,n)=>li.classList.toggle('current',n===i));
      function next() {
        if (auto && i < 2) show(i+1,true);
        else { stop(); if(auto) lab.querySelector('[data-phase-label]').textContent = 'اكتمل العرض'; }
      }
      if (audible) speak(i,next);
      else timer = setTimeout(next, i===2 ? 4800 : 3200);
    }
    function setSound(value) {
      audible = value; sound.textContent = audible ? 'كتم التوجيه الصوتي' : 'تفعيل التوجيه الصوتي';
      sound.setAttribute('aria-pressed',String(audible)); audioNote.textContent = audible ? 'الوضع الصوتي مفعّل.' : 'الوضع البصري الصامت.';
    }
    setSound(false);
    lab.onclick = e => {
      const btn = e.target.closest('[data-lab]');
      if (!btn) return;
      const action = btn.dataset.lab;
      if (action.startsWith('listen-')) { setSound(true); show(Number(action.slice(7)),false); }
      else if (action==='sound') { setSound(!audible); if(phase>=0) show(phase,running); }
      else if (action==='stop-audio') { setSound(false); if(running) show(phase,true); else silence(); }
      else if (action==='start' || action==='restart') show(0,true);
      else if (action==='stop') {stop(); lab.querySelector('[data-phase-label]').textContent='العرض متوقّف';}
      else if (action==='inhale' || action==='exhale') show(action==='inhale'?1:2,false);
      else if (action==='larger' || action==='smaller') {
        size=Math.max(1,Math.min(1.6,size+(action==='larger'?.15:-.15))); lab.style.setProperty('--lab-size',size+'rem');
      } else if(action.startsWith('answer-')) {
        lab.querySelector('[data-feedback]').textContent=(Number(action.slice(7))===t.correct?'إجابة صحيحة. ':'الإجابة الصحيحة هي: ')+t.answers[t.correct]+'.';
      } else if(action==='complete') window.KN_STORE.toggleLesson(t.id);
    };
    cleanup = () => { stop(); audio.removeAttribute('src'); audio.load(); lab.onclick=null; };
  }
  window.KN_LAB = {lessons,index,page,mount,dispose(){cleanup();cleanup=()=>{};}};
})();
