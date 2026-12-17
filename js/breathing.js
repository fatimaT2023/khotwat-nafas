(function () {
  "use strict";
  const lessons = [
  {
    "id": "pursed-lip",
    "title": "التنفّس مع ضمّ الشفتين",
    "en": "Pursed-Lip Breathing",
    "image": "assets/breathing/pursed-lip.jpg",
    "imageAlt": "رجل يجلس براحة ويخرج الهواء ببطء من خلال الشفتين المضمومتين",
    "intro": "طريقة لإخراج الهواء ببطء عبر فتحة صغيرة بين الشفتين.",
    "goal": "تعلّم إبطاء الزفير وإرخاء الكتفين عند الشعور بضيق النفس.",
    "steps": [
      "اجلس براحة وأرخِ كتفيك.",
      "خذ شهيقاً لطيفاً من الأنف.",
      "ضمّ شفتيك كأنك تطفئ شمعة، وأخرج الهواء بهدوء دون دفع."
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
    "image": "assets/breathing/diaphragmatic.jpg",
    "imageAlt": "رجل يجلس براحة ويضع يداً على الصدر وأخرى على البطن لملاحظة حركة التنفس",
    "intro": "تقنية تلاحظ فيها حركة البطن مع التنفّس وتُبقي أعلى الصدر مسترخيًا قدر الإمكان.",
    "goal": "التعرّف إلى حركة الحجاب الحاجز وتقليل الجهد الزائد في الكتفين.",
    "steps": [
      "اجلس مستنداً، وضع يداً على الصدر وأخرى على البطن.",
      "خذ شهيقاً لطيفاً ولاحظ حركة البطن.",
      "أخرج الهواء بهدوء ودع البطن يعود لوضعه. تعلّم التقنية بتوجيه الأخصائي."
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
    return '<div class="grid grid-2 breathing-technique-grid">' + lessons.map(t => '<a class="panel breathing-technique-card" href="#/breathing/' + t.id + '"><img src="' + t.image + '" alt="' + t.imageAlt + '" loading="lazy" decoding="async"><div><h2 class="font-display h-sub">' + t.title + '</h2><p class="breathing-technique-en" lang="en" dir="ltr">' + t.en + '</p><p class="mt-sm">' + t.intro + '</p></div></a>').join('') + '</div>';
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
  function diagram(t, belly) {
    return '<div class="lab-lung-scene" data-technique="' + t.id + '" aria-label="صورة تشريحية واقعية للرئتين مع حركة توضيحية للهواء أثناء ' + t.title + '">' +
      '<img class="lab-lung-photo" src="assets/breathing/lung-anatomy-realistic.png" alt="رئتان وشعب هوائية بمنظور تشريحي واقعي" loading="lazy" decoding="async">' +
      '<svg class="lab-lung-svg" viewBox="0 0 360 360" aria-hidden="true" focusable="false"><defs>' +
      '<marker id="lab-air-in-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 8 4 0 8Z" fill="#3189a9"/></marker>' +
      '<marker id="lab-air-out-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 8 4 0 8Z" fill="#dc9855"/></marker></defs>' +
      '<path class="lab-airflow lab-air-in" d="M180 24V125C180 140 163 145 150 160L125 191" marker-end="url(#lab-air-in-arrow)"/>' +
      '<path class="lab-airflow lab-air-in" d="M180 125C180 140 197 145 210 160L235 191" marker-end="url(#lab-air-in-arrow)"/>' +
      '<path class="lab-airflow lab-air-out" d="M125 245C135 205 151 174 170 156C178 148 180 139 180 125V24" marker-end="url(#lab-air-out-arrow)"/>' +
      '<path class="lab-airflow lab-air-out" d="M235 245C225 205 209 174 190 156C182 148 180 139 180 125V24" marker-end="url(#lab-air-out-arrow)"/>' +
      '</svg><div class="lab-air-legend"><span><i class="air-legend-in"></i> يدخل الهواء</span><span><i class="air-legend-out"></i> يخرج الهواء</span></div>' +
      '<span class="lab-photo-caption" aria-hidden="true">' + (belly ? 'لاحظ حركة البطن مع الشهيق والزفير' : 'شهيق من الأنف · زفير ببطء من الشفتين') + '</span></div>';
  }
  function page(t) {
    const belly = t.id === 'diaphragmatic';
    return '<article class="lab breathing-experience" data-technique="' + t.id + '">' +
      '<a class="text-link lab-back" href="#/breathing">مختبر التنفّس</a>' +
      '<header class="lab-hero"><p lang="en" dir="ltr" class="small">' + t.en + '</p><h1 class="font-display">' + t.title + '</h1>' +
      '<p>' + (belly ? 'لاحظ حركة بطنك مع التنفّس، من دون إجبار أو حبس للنفس.' : 'شهيق مريح من الأنف، ثم زفير هادئ عبر الشفتين المضمومتين.') + '</p></header>' +
      '<div class="lab-workspace">' +
      '<section class="panel lab-steps-panel"><div class="lab-panel-heading"><h2 class="h-sub">خطوات التمرين</h2><div class="lab-text-size"><button type="button" data-lab="smaller" aria-label="تصغير الخط">A−</button><button type="button" data-lab="larger" aria-label="تكبير الخط">A+</button></div></div>' +
      '<ol class="lab-steps">' + t.steps.map((step,i)=>'<li><span class="lab-step-number" aria-hidden="true">'+(i+1)+'</span><span class="lab-step-copy">' + step + '</span><button type="button" class="lab-step-audio" data-lab="listen-'+i+'" aria-label="استمع للخطوة '+(i+1)+'">♪</button></li>').join('') + '</ol>' +
      '</section>' +
      '<section class="panel lab-simulation"><div class="lab-panel-heading"><div><p class="eyebrow">شاهد الحركة</p><h2 class="h-sub">محاكاة التنفّس</h2></div><span class="lab-phase-pill" data-phase-label aria-live="polite">جاهز</span></div>' +
      '<div class="lab-stage"><div class="lab-scene">' + diagram(t, belly) + '</div><p class="lab-caption" data-caption aria-live="polite">اضغط «ابدأ» لمشاهدة الشهيق والزفير.</p></div>' +
      '<div class="lab-controls"><button type="button" class="btn-primary" data-lab="toggle">ابدأ المحاكاة</button><button type="button" class="btn-outline" data-lab="restart">إعادة</button></div>' +
      '<div class="lab-manual-phase" role="group" aria-label="اختيار مرحلة التنفس">' + button('inhale','شهيق') + button('exhale','زفير') + '<button type="button" class="lab-sound-toggle" data-lab="sound" aria-pressed="false">♫ الصوت: متوقف</button></div>' +
      '<p class="small muted lab-audio-note" data-audio role="status" hidden></p></section>' +
      '</div>' +
      '<div class="lab-bottom-row"><aside class="lab-safety"><strong>تذكّر:</strong> أوقف التجربة إذا شعرت بدوار أو زاد ضيق النفس. ' + (belly ? 'التنفّس الحجابي لا يناسب الجميع؛ تعلّمه بتوجيه الأخصائي.' : 'لا تدفع الهواء ولا تلتزم بزمن محدد.') + '</aside>' +
      '<details class="lab-review"><summary>اختبر فهمك <span>سؤال واحد</span></summary><p>' + t.question + '</p><div class="lab-answers">' + t.answers.map((a,i)=>button('answer-'+i,a)).join('') + '</div><p role="status" data-feedback></p></details></div>' +
      '<div class="lab-finish">' + button('complete',window.KN_STORE.data.completedLessons.includes(t.id) ? 'اكتمل الدرس ✓' : 'أكملت الدرس') + '<a class="text-link" href="#/progress">عرض تقدّمي</a><a class="text-link lab-source" href="'+source+'" target="_blank" rel="noopener noreferrer">المصدر</a></div></article>';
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
    const toggle = lab.querySelector('[data-lab="toggle"]');
    let timer, audible = false, phase = -1, size = 1, running = false;
    function silence() { audio.onended = audio.onerror = null; audio.pause(); }
    function stop() {
      clearTimeout(timer); silence(); running = false; stage.classList.remove('moving');
      if (toggle) { toggle.textContent = 'ابدأ المحاكاة'; toggle.setAttribute('aria-pressed','false'); }
    }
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
      if (toggle && auto) { toggle.textContent = 'إيقاف مؤقت'; toggle.setAttribute('aria-pressed','true'); }
      stage.dataset.phase = i;
      stage.classList.add('moving');
      lab.querySelector('[data-phase-label]').textContent = ['الاستعداد','الشهيق','الزفير'][i];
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
      audible = value; sound.textContent = audible ? '♫ الصوت: يعمل' : '♫ الصوت: متوقف';
      sound.setAttribute('aria-pressed',String(audible)); audioNote.hidden = !audible;
      audioNote.textContent = audible ? 'التوجيه الصوتي مفعّل.' : '';
    }
    setSound(false);
    lab.onclick = e => {
      const btn = e.target.closest('[data-lab]');
      if (!btn) return;
      const action = btn.dataset.lab;
      if (action.startsWith('listen-')) { setSound(true); show(Number(action.slice(7)),false); }
      else if (action==='sound') { setSound(!audible); if(phase>=0) show(phase,running); }
      else if (action==='toggle') {
        if (running) { stop(); lab.querySelector('[data-phase-label]').textContent='متوقف'; }
        else show(0,true);
      }
      else if (action==='restart') show(0,true);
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
