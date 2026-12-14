/* =====================================================================
   خطوة نفس — التطبيق: التوجيه (hash) والصفحات والتفاعلات
   يعمل بدون أي مكتبة أو خطوة بناء.
   الروابط بالشكل: #/journey/pulmonary-rehab
   ===================================================================== */
(function () {
  "use strict";

  var K = window.KN_CONTENT;
  var A = window.KN_ART;
  var S = window.KN_STORE;
  var icon = A.icon;

  /* ---------- أدوات ---------- */

  /* تهريب كل نص ديناميكي قبل إدخاله في HTML */
  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function has(list, id) { return list.indexOf(id) >= 0; }
  function link(path) { return "#" + path; }

  var NAV = [
    { href: "/", label: "الرئيسية" },
    { href: "/focus", label: "اكتشف ما يهمك" },
    { href: "/cat", label: "تقييم CAT" },
    { href: "/journey", label: "رحلتي التعليمية" },
    { href: "/breathing", label: "مختبر التنفس" },
    { href: "/nutrition", label: "التغذية" },
    { href: "/goal", label: "هدفي" },
    { href: "/progress", label: "خطواتي" },
    { href: "/family", label: "العائلة والدعم" },
    { href: "/references", label: "المراجع" }
  ];

  /* ---------- تحويل المسارات القديمة (مثل /journey/pulmonary-rehab) إلى hash ---------- */
  (function normalizeLegacyPath() {
    if (location.protocol === "file:") return;
    var h = location.hash;
    if (h && h.indexOf("#/") === 0) return;
    var m = location.pathname.match(/^(.*?)\/(focus|journey(?:\/[^\/]+)?|goal|progress|nutrition|family|references|about)\/?$/);
    if (m) {
      location.replace(m[1] + "/" + location.search + "#/" + m[2]);
    }
  })();

  function currentPath() {
    var h = location.hash || "";
    if (h.indexOf("#/") !== 0) return "/";
    var p = h.slice(1).split("?")[0];
    try { p = decodeURIComponent(p); } catch (e) { /* اتركه كما هو */ }
    if (p.length > 1) p = p.replace(/\/+$/, "");
    return p || "/";
  }

  /* ---------- SEO ---------- */
  function setMeta(sel, attr, key, val) {
    var el = document.head.querySelector(sel);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute("content", val);
  }
  function seo(title, description) {
    var full = title + " | خطوة نفس";
    document.title = full;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", full);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:locale"]', "property", "og:locale", "ar_AR");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", full);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
  }

  /* ---------- مكونات مشتركة ---------- */
  function pageHeader(eyebrow, title, bodyHtml) {
    return '<header class="page-header rise"><p class="eyebrow">' + esc(eyebrow) + "</p>" +
      '<h1 class="font-display h-page">' + esc(title) + "</h1>" +
      (bodyHtml ? '<div class="page-lead">' + bodyHtml + "</div>" : "") + "</header>";
  }

  function safetyNote(compact) {
    return '<aside class="safety print-card" aria-label="تنبيه سلامة">' + icon("shield", "safety-icon") + "<div>" +
      '<p class="strong">للتثقيف فقط، وليس بديلاً عن فريقك الطبي.</p>' +
      (compact ? "" : "<p>لا يشخّص هذا الموقع ولا يقدّم علاجاً أو برامج تمارين أو تعديلاً للأدوية أو الأكسجين. أي نشاط فعلي يحتاج تقييماً وخطة من فريقك المعالج.</p>") +
      "<p>أوقف أي نشاط واطلب المساعدة العاجلة عند <strong>ألم الصدر، أو الإغماء، أو ضيق النفس الشديد أو غير المعتاد</strong>، واتبع خطة الطوارئ الخاصة بك.</p>" +
      "</div></aside>";
  }

  function lessonCard(l) {
    var done = has(S.data.completedLessons, l.id);
    return '<a href="' + link("/journey/" + esc(l.id)) + '" class="lesson-card" data-testid="card-lesson-' + esc(l.id) + '">' +
      '<div class="lesson-card-art">' + A.lessonArt(l.illustration, "art") +
      (done ? '<span class="done-badge">' + icon("checkCircle") + " مكتمل</span>" : "") + "</div>" +
      '<div class="lesson-card-body"><span class="muted small">' + esc(K.getDomain(l.domain).title) + "</span>" +
      '<span class="font-display card-title">' + esc(l.title) + "</span>" +
      '<span class="muted grow">' + esc(l.intro) + "</span>" +
      '<span class="meta-row muted small"><span>' + icon("clock") + " " + esc(l.minutes) + " دقائق</span>" +
      (l.quiz ? "<span>" + icon("help") + " سؤال قصير</span>" : "") + "</span></div></a>";
  }

  function lessonGrid(list, cols) {
    return '<ul class="grid ' + (cols || "grid-3") + '">' + list.map(function (l) { return "<li>" + lessonCard(l) + "</li>"; }).join("") + "</ul>";
  }

  /* ---------- الصفحات ---------- */
  var STEPS = [
    { icon: "compass", title: "اكتشف ما يهمك", text: "اختر المجالات الأقرب لقلبك، ويمكنك تغييرها متى شئت.", href: "/focus" },
    { icon: "book", title: "تعلّم بهدوء", text: "دروس قصيرة بلغة سهلة، مع خلاصة واضحة وأسئلة اختيارية.", href: "/journey" },
    { icon: "footprints", title: "حدّد خطوتك القادمة", text: "اختر هدفاً يهمك وجهّز أسئلتك لفريقك الطبي.", href: "/goal" },
    { icon: "users", title: "أشرك من تحب", text: "أفكار للعائلة تدعم استقلاليتك دون حماية زائدة.", href: "/family" }
  ];

  var heroMotionPaused = false;

  function heroMotionLabel() {
    return icon(heroMotionPaused ? "play" : "pause", "icon-sm") +
      (heroMotionPaused ? "تشغيل الحركة" : "إيقاف الحركة");
  }

  function pageHome() {
    seo("الرئيسية", "خطوة نفس: رفيق تعليمي عربي لمرضى الانسداد الرئوي المزمن وعائلاتهم، يساعدك تفهم وتخطط للعودة إلى الأشياء التي تحبها. للتثقيف فقط.");
    var progress = S.progress();
    var nextLesson = S.allLessons.find(function (lesson) { return !has(S.data.completedLessons, lesson.id); });
    var hasProgress = progress.lessonsDone > 0;
    var nextLink = nextLesson ? link("/journey/" + nextLesson.id) : link("/progress");
    var nextLabel = nextLesson ? (hasProgress ? "تابع التعلّم" : "اقرأ أول درس") : "عرض تقدّمي";
    return '<div class="home stack-xl">' +
      '<section class="hero">' +
        '<div class="hero-copy rise">' +
          '<p class="eyebrow">دليل عربي للانسداد الرئوي المزمن</p>' +
          '<h1 class="font-display hero-title">افهم حالتك.<br><span>وخطّط لما تحبّ.</span></h1>' +
          '<p class="lead">دروس قصيرة لك ولعائلتك. تعلّم على مهلك، واختر هدفًا يهمّك، وجهّز أسئلتك لفريقك الطبي.</p>' +
          '<div class="btn-row">' +
            '<a href="#/focus" class="btn-lg btn-primary" data-testid="button-start-journey">ابدأ رحلتك</a>' +
            '<a href="#/journey" class="btn-lg btn-outline" data-testid="link-browse-lessons">تصفّح الدروس</a>' +
          "</div>" +
          '<p class="hero-details small">' + icon("lock", "icon-sm") + ' بدون تسجيل أو إنشاء حساب.</p>' +
        "</div>" +
        '<figure class="hero-art' + (heroMotionPaused ? ' is-paused' : '') + '" aria-labelledby="hero-art-caption">' +
          '<div class="hero-art-body">' + A.heroScene("hero-art-svg") + '</div>' +
          '<figcaption id="hero-art-caption" class="hero-art-caption">' +
            '<div><p class="font-display strong">مسار الهواء في الرئتين</p><p class="small">رسم توضيحي مبسّط</p></div>' +
            '<button type="button" class="hero-motion-btn" data-action="toggle-hero-motion" data-fk="hero-motion" data-testid="button-hero-motion">' +
              heroMotionLabel() + '</button></figcaption></figure>' +
      "</section>" +

      '<section class="home-explore" aria-labelledby="domains">' +
        '<div class="section-heading"><h2 id="domains" class="font-display h-section">تعلّم بما يناسبك</h2>' +
        '<p class="muted">اختر ما يهمّك من المجالات، أو افتح الدرس التالي مباشرة.</p></div>' +
        '<div class="home-library">' +
        '<ul class="grid domains-grid">' +
          K.DOMAINS.map(function (d) {
            return '<li><a href="#/focus?domain=' + esc(d.id) + '" class="domain-card domain-' + esc(d.hue) + '" data-testid="card-domain-' + esc(d.id) + '">' +
              A.domainGlyph(d.id, "glyph-lg") +
              '<span><span class="font-display card-title">' + esc(d.title) + '</span><span class="muted block mt-xs">' + esc(d.description) + "</span></span></a></li>";
          }).join("") +
        "</ul>" +
        '<aside class="home-lesson" aria-labelledby="home-lesson-title">' +
          '<span class="home-lesson-icon">' + icon("book") + '</span>' +
          '<div><p class="small strong">' + (hasProgress ? "رحلتك التعليمية" : "ابدأ من هنا") + '</p>' +
          '<h3 id="home-lesson-title" class="font-display h-small mt-xs">' + esc(nextLesson ? nextLesson.title : "أكملت كل الدروس") + '</h3></div>' +
          (hasProgress ? '<div><label for="home-progress" class="small muted">أكملت ' + progress.lessonsDone + ' من ' + progress.lessonsTotal + ' دروس</label>' +
            '<progress id="home-progress" value="' + progress.lessonsDone + '" max="' + progress.lessonsTotal + '"></progress></div>' :
            '<p class="small muted">' + icon("clock", "icon-sm") + ' ' + nextLesson.minutes + ' دقائق قراءة</p>') +
          '<a href="' + nextLink + '" class="btn-lg btn-primary" data-testid="link-home-resume">' + nextLabel + '</a></aside>' +
        '</div>' +
      "</section>" +

      '<section aria-labelledby="how">' +
        '<div class="section-heading"><h2 id="how" class="font-display h-section">كيف تستخدم خطوة نفس؟</h2></div>' +
        '<ol class="steps">' +
          STEPS.map(function (s, i) {
            return '<li><a href="#' + s.href + '" class="step" data-testid="link-step-' + (i + 1) + '">' +
              '<span class="step-dot">' + icon(s.icon) + "</span>" +
              '<span class="font-display card-title">' + esc(s.title) + "</span>" +
              '<span class="muted block">' + esc(s.text) + "</span></a></li>";
          }).join("") +
        "</ol>" +
      "</section>" +

      '<blockquote class="quote"><p class="font-display" data-testid="text-quote">«' + esc(K.QUOTE) + "»</p></blockquote>" +

      '<section aria-labelledby="story" class="panel-sage">' +
        '<p class="small strong-500 secondary-fg">مثال توضيحي خيالي</p>' +
        '<h2 id="story" class="font-display h-section mt-xs">أحمد ومباراة يوم الجمعة</h2>' +
        '<p class="lead mt-sm measure">أحمد شخصية خيالية يحب كرة القدم. بدل أن يقرر وحده، كتب هدفه، وجهّز أسئلته لطبيبه، واتفق مع ابنه على مرافقته. هذا مجرد مثال واحد؛ هدفك قد يكون زيارة، أو نزهة، أو شيئاً يومياً بسيطاً يعني لك الكثير.</p>' +
        '<a href="#/goal" class="btn-lg btn-deep mt-md" data-testid="link-story-goal">اختر هدفك أنت</a>' +
      "</section>" +
      safetyNote() +
    "</div>";
  }

  function pageFocus() {
    seo("اكتشف ما يهمك", "اختر المجالات التي تهمك في رحلتك التعليمية مع الانسداد الرئوي المزمن، واحصل على دروس مرتبطة بها.");
    var d = S.data;
    var related = K.LESSONS.filter(function (l) { return has(d.focuses, l.domain); });
    return pageHeader("اكتشف ما يهمك", "شو أكثر إشي حابب تركز عليه في رحلتك؟",
        "اختر مجالاً أو أكثر. يمكنك تعديل اختيارك في أي وقت، وهو لا يعني شيئاً عن حالتك الصحية.") +
      '<fieldset class="plain"><legend class="sr-only">مجالات التركيز (يمكن اختيار أكثر من مجال)</legend><div class="grid grid-2">' +
        K.DOMAINS.map(function (dm) {
          var on = has(d.focuses, dm.id);
          return '<label class="choice' + (on ? " is-on" : "") + '" data-testid="option-focus-' + esc(dm.id) + '">' +
            '<input type="checkbox" class="sr-only" data-action="toggle-focus" data-id="' + esc(dm.id) + '" data-fk="focus-' + esc(dm.id) + '"' + (on ? " checked" : "") + ' data-testid="checkbox-focus-' + esc(dm.id) + '">' +
            A.domainGlyph(dm.id, "glyph-lg") +
            '<span class="grow"><span class="font-display card-title">' + esc(dm.title) + '</span><span class="muted block mt-xs">' + esc(dm.description) + "</span></span>" +
            '<span class="check-circle" aria-hidden="true">' + icon("check") + "</span></label>";
        }).join("") +
      "</div></fieldset>" +
      '<p aria-live="polite" class="muted mt-sm" data-testid="text-focus-count">' +
        (d.focuses.length ? "اخترت " + d.focuses.length + " من " + K.DOMAINS.length + " مجالات." : "لم تختر أي مجال بعد.") + "</p>" +
      '<section class="mt-xl" aria-labelledby="related"><h2 id="related" class="font-display h-section mb-md">دروس مرتبطة باختيارك</h2>' +
        (related.length ? lessonGrid(related) : '<div class="empty-dashed lead muted">اختر مجالاً من الأعلى لتظهر هنا الدروس المرتبطة به.</div>') +
        '<div class="btn-row mt-lg"><a href="#/journey" class="btn-lg btn-primary" data-testid="link-to-journey">كل الدروس</a>' +
        '<a href="#/goal" class="btn-lg btn-outline" data-testid="link-to-goal">اختر هدفك</a></div>' +
      "</section>";
  }

  var journeyFilter = "all";
  function pageJourney() {
    seo("رحلتي التعليمية", "دروس قصيرة بلغة عربية سهلة عن الانسداد الرئوي المزمن، والتأهيل الرئوي، وتنظيم الجهد، والقلق، والعائلة.");
    var d = S.data, p = S.progress();
    if (journeyFilter === "mine" && !d.focuses.length) journeyFilter = "all";
    var chips = [{ id: "all", label: "كل المجالات" }];
    if (d.focuses.length) chips.push({ id: "mine", label: "ما يهمني" });
    K.DOMAINS.forEach(function (dm) { chips.push({ id: dm.id, label: dm.short }); });
    var domains = K.DOMAINS.filter(function (dm) {
      return journeyFilter === "all" ? true : journeyFilter === "mine" ? has(d.focuses, dm.id) : dm.id === journeyFilter;
    });
    return pageHeader("رحلتي التعليمية", "دروس قصيرة، بلغة قريبة منك",
        'أكملت <strong class="fg" data-testid="text-lessons-done">' + p.lessonsDone + "</strong> من " + p.lessonsTotal + " دروس. خذ وقتك، لا يوجد ترتيب إلزامي.") +
      '<div role="group" aria-label="تصفية حسب المجال" class="chips">' +
        chips.map(function (c) {
          var on = journeyFilter === c.id;
          return '<button type="button" class="chip' + (on ? " is-on" : "") + '" aria-pressed="' + on + '" data-action="filter" data-id="' + esc(c.id) + '" data-fk="filter-' + esc(c.id) + '" data-testid="filter-' + esc(c.id) + '">' + esc(c.label) + "</button>";
        }).join("") +
      "</div>" +
      '<div class="stack-xl">' +
        domains.map(function (dm) {
          var list = K.LESSONS.filter(function (l) { return l.domain === dm.id; });
          var done = list.filter(function (l) { return has(d.completedLessons, l.id); }).length;
          return '<section aria-labelledby="dom-' + esc(dm.id) + '"><div class="domain-head">' + A.domainGlyph(dm.id, "glyph-md") +
            '<div><h2 id="dom-' + esc(dm.id) + '" class="font-display h-sub">' + esc(dm.title) + '</h2><p class="muted">' + done + " من " + list.length + " مكتمل</p></div></div>" +
            lessonGrid(list) + "</section>";
        }).join("") +
      "</div>" +
      '<div class="mt-xl">' + safetyNote() + "</div>";
  }

  var quizPicked = null; /* يُعاد ضبطه عند تغيير الصفحة */
  function quizBox(lesson) {
    var q = lesson.quiz, answered = quizPicked !== null;
    var opts = q.options.map(function (o, i) {
      var state = !answered ? "idle" : i === q.correct ? "correct" : quizPicked === i ? "wrong" : "idle";
      return '<button type="button" class="quiz-opt is-' + state + '"' +
        (answered ? ' disabled' : "") +
        ' data-action="quiz-pick" data-index="' + i + '" data-fk="quiz-' + i + '" data-testid="quiz-option-' + esc(lesson.id) + "-" + i + '">' +
        "<span>" + esc(o) + "</span>" +
        (state === "correct" ? '<span class="quiz-mark ok" role="img" aria-label="الإجابة الصحيحة">' + icon("checkCircle") + "</span>" : "") +
        (state === "wrong" ? '<span class="quiz-mark bad" role="img" aria-label="إجابة غير صحيحة">' + icon("xCircle") + "</span>" : "") +
        "</button>";
    }).join("");
    return '<section aria-labelledby="quiz-h" class="quiz"><p class="small muted">سؤال اختياري للمراجعة</p>' +
      '<h2 id="quiz-h" class="font-display h-sub mt-xs">' + esc(q.question) + "</h2>" +
      '<div class="quiz-opts" role="group" aria-labelledby="quiz-h">' + opts + "</div>" +
      '<div>' +
        (answered ? '<div class="rise quiz-exp" tabindex="-1" data-fk="quiz-feedback" data-testid="text-quiz-explanation"><p class="strong">' +
          (quizPicked === q.correct ? "إجابة صحيحة." : "الإجابة الصحيحة: " + esc(q.options[q.correct])) + "</p>" +
          '<p class="mt-xs">' + esc(q.explanation) + "</p>" +
          '<button type="button" class="link-btn mt-sm" data-action="quiz-retry" data-fk="quiz-retry" data-testid="button-quiz-retry">أعد المحاولة</button></div>' : "") +
      "</div></section>";
  }

  function pageLesson(id) {
    var lesson = K.getLesson(id);
    if (!lesson) return pageNotFound();
    seo(lesson.title, lesson.intro);
    var done = has(S.data.completedLessons, lesson.id);
    var idx = K.LESSONS.indexOf(lesson);
    var prev = K.LESSONS[idx - 1], next = K.LESSONS[idx + 1];
    return '<article class="article">' +
      '<a href="#/journey" class="back-link" data-testid="link-back-journey">' + icon("arrowRight") + " كل الدروس</a>" +
      '<p class="muted">' + esc(K.getDomain(lesson.domain).title) + " · " + esc(lesson.minutes) + " دقائق</p>" +
      '<h1 class="font-display h-lesson">' + esc(lesson.title) + "</h1>" +
      '<p class="lesson-intro muted">' + esc(lesson.intro) + "</p>" +
      '<div class="rise mt-lg">' + A.lessonArt(lesson.illustration, "art") + "</div>" +
      '<div class="lesson-body">' + lesson.body.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>" +
      '<div class="takeaway">' + icon("bulb", "icon-lg") + '<div><p class="font-display strong">الخلاصة</p><p class="lead mt-xs" data-testid="text-takeaway">' + esc(lesson.takeaway) + "</p></div></div>" +
      (lesson.quiz ? quizBox(lesson) : "") +
      '<div class="complete-wrap"><button type="button" class="btn-lg ' + (done ? "btn-deep" : "btn-outline-strong") + '" aria-pressed="' + done + '" data-action="toggle-lesson" data-id="' + esc(lesson.id) + '" data-fk="toggle-lesson" data-testid="button-toggle-complete">' +
        '<span class="complete-dot' + (done ? " is-on" : "") + '">' + (done ? icon("check") : "") + "</span> أكملت الدرس</button>" +
        '<p aria-live="polite" class="muted">' + (done ? "سُجّل الدرس كمكتمل. يمكنك إلغاء ذلك بالضغط مرة أخرى." : "") + "</p></div>" +
      safetyNote(true) +
      '<nav aria-label="التنقل بين الدروس" class="lesson-nav">' +
        (prev ? '<a href="' + link("/journey/" + esc(prev.id)) + '" class="nav-card" data-testid="link-prev-lesson"><span class="small muted flex-c">' + icon("arrowRight") + ' السابق</span><span class="strong">' + esc(prev.title) + "</span></a>" : "<span></span>") +
        (next ? '<a href="' + link("/journey/" + esc(next.id)) + '" class="nav-card" data-testid="link-next-lesson"><span class="small muted flex-c">التالي ' + icon("arrowLeft") + '</span><span class="strong">' + esc(next.title) + "</span></a>" : "") +
      "</nav></article>";
  }

  function taskRow(t) {
    var done = has(S.data.completedTasks, t.id);
    return '<li><label class="task print-card' + (done ? " is-done" : "") + '" data-testid="task-' + esc(t.id) + '">' +
      '<input type="checkbox" class="sr-only" data-action="toggle-task" data-id="' + esc(t.id) + '" data-fk="task-' + esc(t.id) + '"' + (done ? " checked" : "") + ' data-testid="checkbox-task-' + esc(t.id) + '">' +
      '<span class="task-box" aria-hidden="true">' + (done ? icon("check") : "") + "</span>" +
      '<span class="task-text">' + esc(t.text) + "</span>" +
      '<span class="print-only print-mark">' + (done ? "[تم]" : "[  ]") + "</span></label></li>";
  }

  function goalTitleText() {
    var d = S.data, g = d.goalId ? K.getGoal(d.goalId) : null;
    if (!g) return "";
    return g.id === "other" && d.otherGoalText.trim() ? d.otherGoalText.trim() : g.title;
  }

  function pageGoal() {
    seo("هدفي وخطوتي القادمة", "اختر هدفاً شخصياً يهمك، واحصل على دروس مرتبطة ومهام تخطيط وتأمل تعليمية يمكنك طباعتها.");
    var d = S.data, goal = d.goalId ? K.getGoal(d.goalId) : null;
    var html = '<div class="no-print">' +
      pageHeader("هدفي وخطوتي القادمة", "ما الشيء الذي تحب أن تعود إليه؟",
        "اختر هدفاً واحداً. سنقترح دروساً ومهام تخطيط وتأمل، وليست تعليمات تمارين. اختيارك لا يعني أن النشاط مناسب لك طبياً؛ ناقشه مع فريقك.") +
      '<fieldset class="plain"><legend class="sr-only">اختر هدفك</legend><div class="grid grid-3 gap-sm">' +
        K.GOALS.map(function (g) {
          var on = d.goalId === g.id;
          return '<label class="goal-choice' + (on ? " is-on" : "") + '" data-testid="option-goal-' + esc(g.id) + '">' +
            '<input type="radio" name="goal" class="sr-only" data-action="set-goal" data-id="' + esc(g.id) + '" data-fk="goal-' + esc(g.id) + '"' + (on ? " checked" : "") + ' data-testid="radio-goal-' + esc(g.id) + '">' +
            '<span class="goal-choice-head"><span class="font-display card-title">' + esc(g.title) + '</span><span class="radio-dot" aria-hidden="true"></span></span>' +
            '<span class="muted mt-xs">' + esc(g.description) + "</span></label>";
        }).join("") +
      "</div></fieldset>" +
      (d.goalId === "other" ?
        '<div class="rise other-goal"><label for="other-goal" class="strong lead block">اكتب هدفك بكلمات عامة</label>' +
        '<p id="other-hint" class="muted">مثل: «الذهاب إلى السوق مع ابنتي». من فضلك لا تكتب معلومات صحية أو أدوية أو أرقام.</p>' +
        '<input id="other-goal" type="text" aria-describedby="other-hint other-count" maxlength="120" value="' + esc(d.otherGoalText) + '" data-action="other-text" data-fk="other-goal" class="text-input" data-testid="input-other-goal" autocomplete="off">' +
        '<p id="other-count" class="small muted mt-xs"><span data-role="other-count">' + d.otherGoalText.length + "</span> / 120</p></div>" : "") +
      (goal ? '<button type="button" class="link-btn muted mt-sm" data-action="clear-goal" data-testid="button-clear-goal">إلغاء اختيار الهدف</button>' : "") +
      "</div>";

    if (goal) {
      html += '<section class="mt-xl" aria-labelledby="plan">' +
        '<div class="print-only print-head"><h1>خطوة نفس — خطة هدفي التعليمية</h1><p>ورقة تعليمية للتخطيط والتأمل، لمشاركتها مع فريقك الطبي. ليست وصفة علاجية أو برنامج تمارين.</p></div>' +
        '<div class="plan-head"><div><p class="muted">هدفي</p><h2 id="plan" class="font-display h-section primary-fg" data-role="goal-title" data-testid="text-goal-title">' + esc(goalTitleText()) + "</h2></div>" +
        '<button type="button" class="btn-lg btn-primary no-print" data-action="print" data-testid="button-print-plan">' + icon("printer") + " اطبع خطتي</button></div>" +
        '<h3 class="font-display h-sub mt-lg mb-sm">مهام مرتبطة بهدفي</h3><ul class="task-list">' + goal.tasks.map(taskRow).join("") + "</ul>" +
        '<h3 class="font-display h-sub mt-lg mb-sm">مهام تخطيط وتأمل عامة</h3><ul class="task-list">' + K.GENERAL_TASKS.map(taskRow).join("") + "</ul>" +
        '<h3 class="font-display h-sub mt-lg mb-sm">دروس تساعدك</h3>' +
        '<div class="no-print">' + lessonGrid(goal.lessons.map(K.getLesson).filter(Boolean)) + "</div>" +
        '<ul class="print-only print-lessons">' + goal.lessons.map(function (id) { var l = K.getLesson(id); return l ? "<li>" + esc(l.title) + "</li>" : ""; }).join("") + "</ul>" +
        '<div class="print-only mt-md"><p class="strong">أسئلتي لفريقي الطبي:</p><p>1. ..........................................................</p><p>2. ..........................................................</p><p>3. ..........................................................</p></div>' +
        '<div class="mt-lg">' + safetyNote() + "</div></section>";
    } else {
      html += '<div class="no-print empty-dashed mt-xl"><p class="font-display h-sub">اختر هدفاً من الأعلى لتظهر خطتك التعليمية.</p>' +
        '<a href="#/journey" class="text-link mt-sm inline-block" data-testid="link-goal-empty-journey">أو ابدأ بالدروس أولاً</a></div>';
    }
    return html;
  }

  function pageProgress() {
    seo("خطواتي وتقدمي", "تابع الدروس والمهام التعليمية التي أكملتها. التقدم التعليمي لا يعني تحسناً سريرياً.");
    var d = S.data, p = S.progress();
    var empty = p.lessonsDone === 0 && p.tasksDone === 0;
    var r = 70, circ = 2 * Math.PI * r;
    var doneLessons = S.allLessons.filter(function (l) { return has(d.completedLessons, l.id); });
    var pending = S.allLessons.filter(function (l) { return !has(d.completedLessons, l.id); });
    var active = p.activeTaskIds.map(function (id) { return S.allTasks.filter(function (t) { return t.id === id; })[0]; }).filter(Boolean);

    var html = pageHeader("خطواتي وتقدمي", "ما تعلّمته حتى الآن") +
      '<div role="note" class="info-note">' + icon("info", "icon-md primary-fg") +
      '<p class="lead"><strong>تنبيه مهم:</strong> هذا تقدّم تعليمي فقط (دروس قرأتها ومهام تخطيط أنجزتها). لا يقيس تحسّن حالتك الصحية، ولا شدة المرض، ولا نجاح التأهيل الرئوي.</p></div>';

    if (empty) {
      html += '<div class="panel center" data-testid="status-progress-empty">' + A.emptyPath("empty-art") +
        '<h2 class="font-display h-sub mt-sm">لم تبدأ بعد، وهذا تماماً بخير.</h2>' +
        '<p class="lead muted mt-xs">كل رحلة تبدأ بخطوة. اقرأ أول درس أو اختر هدفاً.</p>' +
        '<div class="btn-row center-row mt-md"><a href="#/journey/copd-intro" class="btn-lg btn-primary" data-testid="link-first-lesson">أول درس</a>' +
        '<a href="#/goal" class="btn-lg btn-outline" data-testid="link-empty-goal">اختر هدفاً</a></div></div>';
    } else {
      html += '<div class="progress-layout"><div class="panel center">' +
        '<svg viewBox="0 0 180 180" class="ring" role="img" aria-label="التقدم التعليمي ' + p.percent + ' بالمئة">' +
          '<circle cx="90" cy="90" r="' + r + '" fill="none" stroke="hsl(198 35% 92%)" stroke-width="16"/>' +
          '<circle class="ring-bar" cx="90" cy="90" r="' + r + '" fill="none" stroke="hsl(158 38% 38%)" stroke-width="16" stroke-linecap="round" stroke-dasharray="' + circ.toFixed(2) + '" stroke-dashoffset="' + (circ * (1 - p.percent / 100)).toFixed(2) + '" transform="rotate(-90 90 90)"/>' +
          '<text x="90" y="100" text-anchor="middle" font-size="34" font-weight="600" fill="hsl(205 45% 16%)" data-testid="text-progress-percent">' + p.percent + "٪</text></svg>" +
        '<p class="muted mt-sm">' + (p.lessonsDone + p.tasksDone) + " من " + (p.lessonsTotal + p.tasksTotal) + " عنصراً تعليمياً</p>" +
        '<dl class="stats"><div><dt class="small muted">الدروس</dt><dd data-testid="text-lessons-count">' + p.lessonsDone + "/" + p.lessonsTotal + "</dd></div>" +
        '<div><dt class="small muted">المهام</dt><dd data-testid="text-tasks-count">' + p.tasksDone + "/" + p.tasksTotal + "</dd></div></dl>" +
        (!d.goalId ? '<p class="small muted mt-sm">المهام هنا هي المهام العامة. اختر هدفاً لإضافة مهامه.</p>' : "") +
        "</div>" +
        '<div class="stack-lg">' +
          '<section><h2 class="font-display h-sub mb-sm">دروس مكتملة (' + doneLessons.length + ")</h2>" +
            (doneLessons.length ? '<ul class="tag-list">' + doneLessons.map(function (l) { return '<li><a href="' + link("/journey/" + esc(l.id)) + '" class="tag tag-done">' + esc(l.title) + "</a></li>"; }).join("") + "</ul>"
              : '<p class="muted">لا دروس مكتملة بعد.</p>') + "</section>" +
          '<section><h2 class="font-display h-sub mb-sm">دروس بانتظارك (' + pending.length + ")</h2>" +
            '<ul class="tag-list">' + pending.map(function (l) { return '<li><a href="' + link("/journey/" + esc(l.id)) + '" class="tag">' + esc(l.title) + "</a></li>"; }).join("") + "</ul></section>" +
          '<section><h2 class="font-display h-sub mb-sm">مهام التعلّم</h2><ul class="status-list">' +
            active.map(function (t) {
              var dn = has(d.completedTasks, t.id);
              return '<li><span class="status ' + (dn ? "status-done" : "status-pending") + '">' + (dn ? "مكتملة" : "معلّقة") + "</span>" + esc(t.text) + "</li>";
            }).join("") +
            '</ul><a href="#/goal" class="text-link mt-sm inline-block" data-testid="link-manage-tasks">إدارة المهام</a></section>' +
        "</div></div>";
    }

    html += '<section class="reset-box"><h2 class="font-display h-small">البدء من جديد</h2>' +
      '<p class="muted mt-xs">يمسح اختياراتك ودروسك ومهامك المحفوظة في هذا المتصفح فقط. لا يؤثر على أي شيء آخر.</p>' +
      '<button type="button" class="btn-lg btn-danger-outline mt-sm" data-action="open-reset" data-fk="open-reset" data-testid="button-reset">' + icon("reset") + " مسح بياناتي</button></section>";
    return html;
  }

  function pageFamily() {
    seo("العائلة والدعم", "كيف تدعم العائلة شخصاً يتعايش مع الانسداد الرئوي المزمن: تشجيع الاستقلالية، الدعم النفسي والاجتماعي، ومتى نتواصل مع المختصين.");
    function bullets(list, cls) {
      return '<ul class="bullets ' + cls + '">' + list.map(function (t) { return '<li><span class="bullet" aria-hidden="true"></span>' + esc(t) + "</li>"; }).join("") + "</ul>";
    }
    return '<div class="stack-xl">' +
      '<div class="split">' + pageHeader("العائلة والدعم", "أن تكون سنداً، لا بديلاً", "دعم العائلة يصنع فرقاً كبيراً. والدعم الأجمل هو الذي يحفظ للشخص استقلاليته وكرامته وقراره.") +
        A.lessonArt("table", "art") + "</div>" +
      '<section class="grid grid-2 gap-md">' +
        '<div class="soft soft-sage"><h2 class="font-display h-sub icon-title">' + icon("sprout", "icon-lg sage-fg") + " ما يساعد</h2>" + bullets(K.FAMILY_DO, "b-sage") + "</div>" +
        '<div class="soft soft-sand"><h2 class="font-display h-sub icon-title">' + icon("handHeart", "icon-lg sand-fg") + " ما يُفضّل تجنبه</h2>" + bullets(K.FAMILY_AVOID, "b-sand") + "</div>" +
      "</section>" +
      '<section class="panel"><h2 class="font-display h-sub icon-title">' + icon("message", "icon-lg primary-fg") + " الدعم النفسي والاجتماعي</h2>" +
        '<div class="grid grid-2 gap-md lead mt-sm">' +
          "<p>الاستماع دون أحكام من أقوى أشكال الدعم. أحياناً يحتاج الشخص أن يتحدث عن مخاوفه أكثر من حاجته لنصيحة.</p>" +
          "<p>ساعدوه في البقاء على تواصل مع أصدقائه وأنشطته المحببة بالطريقة التي تناسبه. والعائلة أيضاً تحتاج دعماً؛ لا بأس أن تطلبوه لأنفسكم.</p>" +
        "</div></section>" +
      '<section aria-labelledby="contact" class="contact-box"><h2 id="contact" class="font-display h-sub icon-title">' + icon("phone", "icon-lg primary-fg") + " متى نتواصل مع المختصين؟</h2>" +
        '<div class="grid grid-3 gap-md mt-md">' +
          '<div class="contact contact-urgent"><p class="strong danger-fg">مساعدة عاجلة فوراً</p><p class="mt-xs">ألم في الصدر، إغماء، ضيق نفس شديد أو غير معتاد، أو أفكار بإيذاء النفس. اتصلوا بالطوارئ واتبعوا خطة الطوارئ الشخصية.</p></div>' +
          '<div class="contact contact-muted"><p class="strong">الفريق الطبي المعالج</p><p class="mt-xs">عند تغيّر الأعراض المعتادة، أو وجود أسئلة عن النشاط أو الأدوية أو الأكسجين، أو قبل أي هدف يتطلب مجهوداً.</p></div>' +
          '<div class="contact contact-sage"><p class="strong">مختص الصحة النفسية</p><p class="mt-xs">عندما يستمر الحزن أو القلق أو الانسحاب، ويؤثر على النوم أو اليوم أو العلاقات. اسألوا الطبيب عن التحويل المناسب.</p></div>' +
        "</div></section>" +
      safetyNote() + "</div>";
  }

  var BMI_CATEGORIES = [
    { below: 18.5, title: "وزن أقل من النطاق الصحي", advice: "إذا نزل وزنك بدون قصد أو صارت الوجبات صعبة، احكِ مع فريقك الطبي أو اختصاصي التغذية عن الشهية وطريقة الحفاظ على وزنك وقوّتك." },
    { below: 25, title: "ضمن نطاق الوزن الصحي", advice: "حافظ على تنوّع وجباتك وراقب أي تغيّر غير مقصود في وزنك أو شهيتك، واذكره لفريقك الطبي." },
    { below: 30, title: "زيادة في الوزن", advice: "ناقش مع اختصاصي التغذية خطة تناسب حالتك إذا كان الوزن يؤثر على نشاطك. ابدأ بمراجعة عادات الوجبات مع الفريق بدل تحديد هدف وزن من رقم المؤشر وحده." },
    { below: Infinity, title: "ضمن نطاق السمنة", advice: "ناقش النتيجة مع فريقك الطبي أو اختصاصي التغذية. أي خطة لإدارة الوزن تحتاج تراعي حالتك التنفّسية وقوّة العضلات واحتياجاتك الغذائية." }
  ];
  var bmiNumber = new Intl.NumberFormat("ar-JO", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  function pageNutrition() {
    seo("التغذية ومؤشر كتلة الجسم", "احسب مؤشر كتلة الجسم للبالغين وتعرّف على إرشادات عامة للتغذية مع الانسداد الرئوي المزمن.");
    return pageHeader("التغذية", "التغذية ومؤشر كتلة الجسم", "احسب المؤشر باستخدام طولك ووزنك، واقرأ كيف تفهم النتيجة مع فريقك الطبي.") +
      '<section class="bmi-layout" aria-labelledby="bmi-title">' +
        '<form id="bmi-form" class="panel bmi-form" autocomplete="off" novalidate>' +
          '<h2 id="bmi-title" class="font-display h-sub">حاسبة BMI</h2>' +
          '<p id="bmi-scope" class="muted mt-xs">للبالغين من عمر ٢٠ سنة، خارج فترة الحمل. الحساب داخل متصفحك والطول والوزن ما بينحفظوا.</p>' +
          '<div class="grid grid-2 mt-md">' +
            '<div><label for="bmi-height" class="strong">الطول (سم)</label><input id="bmi-height" class="text-input" type="text" inputmode="decimal" maxlength="8" placeholder="١٧٠" aria-describedby="bmi-scope bmi-error" required></div>' +
            '<div><label for="bmi-weight" class="strong">الوزن (كغ)</label><input id="bmi-weight" class="text-input" type="text" inputmode="decimal" maxlength="8" placeholder="٧٠" aria-describedby="bmi-scope bmi-error" required></div>' +
          '</div><p id="bmi-error" class="danger-fg strong mt-xs" role="alert" hidden></p>' +
          '<div class="btn-row mt-md"><button type="submit" class="btn-lg btn-primary">احسب المؤشر</button><button type="reset" class="btn-lg btn-outline">مسح القيم</button></div>' +
        '</form>' +
        '<div class="bmi-result panel" aria-live="polite" aria-atomic="true">' +
          '<p class="small strong primary-fg">نتيجة مؤشر كتلة الجسم</p>' +
          '<p id="bmi-placeholder" class="muted mt-xs">أدخل الطول والوزن لعرض المؤشر وفئته.</p>' +
          '<div id="bmi-details" hidden><p class="bmi-score" id="bmi-score"></p>' +
          '<p id="bmi-category" class="font-display h-small"></p><p id="bmi-advice" class="mt-xs"></p></div>' +
          '<p class="small muted mt-sm">الفئة تقريبية. المؤشر وحده ما بيقيس العضلات أو يشخّص سوء التغذية، وما بيحدّد هدف وزن مناسب لك.</p>' +
        '</div></section>' +
      '<section aria-labelledby="nutrition-guide" class="mt-xl">' +
        '<h2 id="nutrition-guide" class="font-display h-section mb-md">الأكل اليومي مع الانسداد الرئوي المزمن</h2>' +
        '<div class="grid grid-3">' +
          '<div class="soft soft-sage"><h3 class="font-display h-small">نوّع وجباتك</h3><p class="mt-xs">اختَر أطعمة متنوعة، مثل العدس والبيض واللبن، مع الخضار والفواكه والحبوب الكاملة حسب ما يناسبك.</p></div>' +
          '<div class="soft soft-sand"><h3 class="font-display h-small">إذا أتعبك الأكل</h3><p class="mt-xs">جرّب وجبات أصغر ومتفرقة، وخذ وقتك أثناء الأكل. إذا استمرت صعوبة إكمال الوجبات، احكِ مع فريقك الطبي.</p></div>' +
          '<div class="soft soft-sky"><h3 class="font-display h-small">انتبه لتغيّر الوزن</h3><p class="mt-xs">إذا لاحظت نزولًا غير مقصود في وزنك أو تراجعًا في شهيتك، ناقش ذلك مع فريقك حتى لو كان مؤشر كتلة جسمك ضمن النطاق الصحي.</p></div>' +
        '</div><p class="small muted mt-md">المصادر <a class="text-link" href="https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html">فئات BMI لدى CDC</a> و<a class="text-link" href="https://www.lung.org/lung-health-diseases/lung-disease-lookup/copd/living-with-copd/nutrition">التغذية مع الانسداد الرئوي المزمن لدى جمعية الرئة الأمريكية</a>.</p></section>';
  }

  function measurement(value) {
    var digits = "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹";
    var normalized = value.trim().replace(/[٠-٩۰-۹]/g, function (digit) {
      return String(digits.indexOf(digit) % 10);
    }).replace(/[٫,]/g, ".");
    return /^\d+(\.\d+)?$/.test(normalized) ? Number(normalized) : NaN;
  }

  function clearBmiResult(form) {
    form.querySelectorAll('[aria-invalid="true"]').forEach(function (field) { field.removeAttribute("aria-invalid"); });
    document.getElementById("bmi-error").hidden = true;
    document.getElementById("bmi-details").hidden = true;
    document.getElementById("bmi-placeholder").hidden = false;
  }

  function onBmiSubmit(e) {
    var form = e.target;
    if (form.id !== "bmi-form") return;
    e.preventDefault();
    clearBmiResult(form);
    var heightField = document.getElementById("bmi-height");
    var weightField = document.getElementById("bmi-weight");
    var height = measurement(heightField.value);
    var weight = measurement(weightField.value);
    var invalidHeight = !(height >= 50 && height <= 300);
    var invalidWeight = !(weight >= 10 && weight <= 700);
    if (invalidHeight || invalidWeight) {
      var error = document.getElementById("bmi-error");
      if (invalidHeight) heightField.setAttribute("aria-invalid", "true");
      if (invalidWeight) weightField.setAttribute("aria-invalid", "true");
      error.textContent = invalidHeight ? "أدخل طولًا بين ٥٠ و٣٠٠ سم، مثل ١٧٠." : "أدخل وزنًا بين ١٠ و٧٠٠ كغ، مثل ٧٠.";
      error.hidden = false;
      (invalidHeight ? heightField : weightField).focus();
      return;
    }
    var bmi = weight * 10000 / (height * height);
    var category = BMI_CATEGORIES.find(function (item) { return bmi < item.below; });
    // عرض منزلة عشرية دون التقريب إلى فئة أعلى قرب حدود التصنيف.
    document.getElementById("bmi-score").textContent = bmiNumber.format(Math.floor(bmi * 10) / 10);
    document.getElementById("bmi-category").textContent = category.title;
    document.getElementById("bmi-advice").textContent = category.advice;
    document.getElementById("bmi-placeholder").hidden = true;
    document.getElementById("bmi-details").hidden = false;
  }

  function pageAbout() {
    seo("عن المشروع وفريق العمل", "تعرّف على خطوة نفس، المشروع الطلابي الذي يقدّم محتوى عربيًا مبسّطًا عن الانسداد الرئوي المزمن.");
    return '<div class="stack-xl">' +
      '<div class="about-intro">' + pageHeader("عن المشروع", "خطوة نفس", "مشروع طلابي تثقيفي للبالغين المتعايشين مع الانسداد الرئوي المزمن وعائلاتهم.") +
        '<p>يجمع الموقع دروسًا عربية قصيرة وإرشادات للعائلة وأدوات تساعد الزائر على اختيار هدف وتجهيز أسئلته لفريقه الطبي.</p></div>' +
      '<section aria-labelledby="about-team"><h2 id="about-team" class="font-display h-section mb-md">فريق العمل</h2>' +
        '<div class="grid grid-2">' +
          '<article class="panel about-credit"><span class="home-lesson-icon">' + icon("users") + '</span>' +
          '<h3 class="font-display h-small mt-sm">الفريق الطلابي</h3>' +
          '<p class="muted mt-xs">المشاركة في إعداد المشروع التثقيفي.</p></article>' +
          '<article class="panel about-credit"><span class="home-lesson-icon strong" aria-hidden="true" dir="ltr">FT</span>' +
          '<p class="small strong primary-fg mt-sm">التصميم والتطوير</p>' +
          '<h3 class="font-display h-small mt-xs" data-testid="about-developer"><bdi lang="en" dir="ltr">Fatima Tawalbeh</bdi></h3>' +
          '<p class="muted"><bdi lang="en" dir="ltr">Web Development Engineer</bdi></p></article>' +
        '</div></section>' +
      '<p class="muted">للاطّلاع على المصادر المستخدمة في المحتوى، افتح <a href="#/references" class="text-link">صفحة المراجع</a>.</p></div>';
  }

  function pageReferences() {
    seo("المراجع والتنويه الطبي", "مصادر موثوقة عن الانسداد الرئوي المزمن والتأهيل الرئوي، مع حدود استخدام الموقع والخصوصية والسلامة.");
    return '<div class="stack-xl">' +
      pageHeader("المراجع والتنويه الطبي", "من أين يأتي المحتوى، وما حدوده", "استندت الدروس إلى معلومات عامة من مصادر صحية معروفة. الروابط بالإنجليزية وتفتح في نافذة جديدة.") +
      '<section aria-labelledby="refs"><h2 id="refs" class="font-display h-sub icon-title mb-md">' + icon("bookmark", "icon-lg primary-fg") + " المصادر</h2>" +
        '<ul class="grid grid-2 gap-sm">' + K.REFERENCES.map(function (r, i) {
          return '<li><a href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer" class="ref-card" data-testid="link-ref-' + i + '">' +
            '<span class="small muted strong-500" dir="ltr">' + esc(r.org) + "</span>" +
            '<span class="font-display card-title mt-xs">' + esc(r.title) + "</span>" +
            '<span class="muted grow mt-xs">' + esc(r.note) + "</span>" +
            '<span class="ref-go">زيارة المصدر ' + icon("external", "icon-sm") + '<span class="sr-only">(يفتح في نافذة جديدة)</span></span></a></li>';
        }).join("") + "</ul></section>" +
      '<section class="grid grid-2 gap-md">' +
        '<div class="soft soft-rose"><h2 class="font-display h-sub icon-title">' + icon("shield", "icon-lg") + " النطاق والسلامة</h2>" +
          '<ul class="disc lead">' +
            "<li>خطوة نفس موقع تعليمي فقط، وليس خدمة طبية.</li>" +
            "<li>لا يشخّص الانسداد الرئوي المزمن أو القلق أو الاكتئاب.</li>" +
            "<li>لا يقدّم علاجاً فردياً أو وصفات تمارين (نوع، شدة، مدة، تكرار)، ولا يعدّل الأدوية أو الأكسجين.</li>" +
            "<li>أي نشاط فعلي يحتاج تقييماً وخطة من فريقك المعالج.</li>" +
            "<li>اختيارك لمجال أو هدف لا يعني أنه مناسب لك طبياً.</li>" +
            "<li>أوقف النشاط واطلب المساعدة العاجلة عند ألم الصدر أو الإغماء أو ضيق النفس الشديد أو غير المعتاد، واتبع خطة الطوارئ الخاصة بك.</li>" +
            "<li>قصة «أحمد» مثال خيالي توضيحي فقط.</li>" +
          "</ul></div>" +
        '<div class="soft soft-sky"><h2 class="font-display h-sub icon-title">' + icon("lock", "icon-lg primary-fg") + " الخصوصية</h2>" +
          '<ul class="disc lead">' +
            "<li>لا حسابات، ولا تسجيل دخول، ولا خوادم تحفظ بياناتك.</li>" +
            "<li>اختياراتك (المجالات، الهدف، الدروس والمهام المكتملة) تُحفظ في التخزين المحلي لهذا المتصفح وعلى هذا الجهاز فقط.</li>" +
            "<li>لا مزامنة بين الأجهزة، ولا يطّلع عليها فريقك الطبي أو أي جهة.</li>" +
            "<li>لا نطلب أي معلومات صحية. من فضلك لا تكتبها في خانة «هدف آخر».</li>" +
            "<li>يمكنك مسح كل شيء من صفحة «خطواتي وتقدمي».</li>" +
          "</ul></div>" +
      "</section></div>";
  }

  function pageNotFound() {
    seo("الصفحة غير موجودة", "لم نجد هذه الصفحة في خطوة نفس.");
    return '<div class="notfound">' + A.emptyPath("empty-art") +
      '<h1 class="font-display h-page mt-md">هذا الطريق لا يقود إلى مكان</h1>' +
      '<p class="lead muted mt-xs">ربما تغيّر الرابط. لنعد معاً إلى البداية.</p>' +
      '<a href="#/" class="btn-lg btn-primary mt-lg" data-testid="link-home-404">العودة للرئيسية</a></div>';
  }

  function route(path) {
    if (path === "/") return pageHome();
    if (path === "/focus") return pageFocus();
    if (path === "/cat") {
      seo("تقييم CAT", "افهم نتيجة تقييم أثر الانسداد الرئوي المزمن واختر دروسًا مرتبطة بإجاباتك.");
      return pageHeader("تقييم CAT", "أثر المرض على حياتك اليومية", "أكمل النموذج العربي الرسمي، ثم ارجع إلى هذه الصفحة وانقل درجات البنود الثمانية بالترتيب.") + window.KN_CAT.page();
    }
    if (path === "/journey") return pageJourney();
    if (path === "/breathing") {
      seo("مختبر التنفس", "تقنيات التنفّس المستخدمة في التأهيل الرئوي.");
      return pageHeader("Breathing Techniques", "مختبر التنفس", "اختر تقنية لقراءة خطواتها، ثم مشاهدة الحركة والاستماع إلى شرحها.") + window.KN_LAB.index();
    }
    var technique = window.KN_LAB.lessons.find(function (t) { return path === "/breathing/" + t.id || path === "/journey/" + t.id; });
    if (technique) { seo(technique.title, technique.intro); return window.KN_LAB.page(technique); }
    var m = path.match(/^\/journey\/([^\/]+)$/);
    if (m) return pageLesson(m[1]);
    if (path === "/goal") return pageGoal();
    if (path === "/progress") return pageProgress();
    if (path === "/nutrition") return pageNutrition();
    if (path === "/family") return pageFamily();
    if (path === "/about") return pageAbout();
    if (path === "/references") return pageReferences();
    return pageNotFound();
  }

  /* ---------- الهيكل (ترويسة، تذييل، تنبيه التخزين) ---------- */
  var main, mobileNav, menuBtn, storageBox;

  function isActive(href, loc) { return href === loc || (href === "/journey" && loc.indexOf("/journey/") === 0); }

  function renderNav(loc) {
    var desk = document.getElementById("desktop-nav-list");
    desk.innerHTML = NAV.slice(1).map(function (n) {
      var on = isActive(n.href, loc);
      return '<li><a href="#' + n.href + '" class="nav-link' + (on ? " is-on" : "") + '"' + (on ? ' aria-current="page"' : "") + ' data-testid="link-nav-' + n.href.slice(1) + '">' + esc(n.label) + "</a></li>";
    }).join("");
    document.getElementById("mobile-nav-list").innerHTML = NAV.map(function (n) {
      var on = isActive(n.href, loc);
      return '<li><a href="#' + n.href + '" class="mnav-link' + (on ? " is-on" : "") + '"' + (on ? ' aria-current="page"' : "") + ' data-testid="link-mobile-' + (n.href.slice(1) || "home") + '">' + esc(n.label) + "</a></li>";
    }).join("");
  }

  function renderFooter() {
    document.getElementById("footer-logo").innerHTML = A.logo();
    document.getElementById("header-logo").innerHTML = A.logo();
    document.getElementById("footer-nav").innerHTML = NAV.map(function (n) {
      return '<li><a href="#' + n.href + '" data-testid="link-footer-' + (n.href.slice(1) || "home") + '">' + esc(n.label) + "</a></li>";
    }).join("");
  }

  function renderStorage() {
    var st = S.status;
    if (st === "ok") { storageBox.hidden = true; storageBox.innerHTML = ""; return; }
    storageBox.hidden = false;
    storageBox.innerHTML = '<div class="storage-inner">' + icon("alert", "icon-md") + '<p class="grow">' +
      (st === "blocked"
        ? "لا يمكن حفظ اختياراتك على هذا المتصفح (التخزين المحلي غير متاح أو ممتلئ). يمكنك استخدام الموقع، لكن اختياراتك لن تُحفظ بعد إغلاق الصفحة."
        : "وجدنا بيانات محفوظة تالفة أو غير مفهومة على هذا المتصفح، فبدأنا من جديد. لن نكتب فوقها حتى تقرر: يمكنك مسح البيانات القديمة أو المتابعة.") + "</p>" +
      (st === "corrupt" ? '<div class="btn-row-sm"><button type="button" class="btn-sm btn-primary" data-action="clear-corrupt" data-testid="button-clear-corrupt">مسح البيانات القديمة</button>' +
        '<button type="button" class="btn-sm btn-current" data-action="dismiss-corrupt" data-testid="button-dismiss-corrupt">متابعة</button></div>' : "") +
      "</div>";
  }

  function setMenu(open) {
    menuBtn.setAttribute("aria-expanded", String(open));
    mobileNav.hidden = !open;
    menuBtn.querySelector(".menu-icon").innerHTML = icon(open ? "x" : "menu");
  }

  /* يعيد رسم الصفحة مع الحفاظ على التركيز */
  function render(isNav) {
    var path = currentPath();
    var active = document.activeElement;
    var fk = active && main.contains(active) ? active.getAttribute("data-fk") : null;
    window.KN_LAB.dispose();
    main.innerHTML = route(path);
    window.KN_LAB.mount(main);
    if (path === "/cat") window.KN_CAT.mount(main);
    renderNav(path);
    renderStorage();
    if (isNav) {
      setMenu(false);
      window.scrollTo({ top: 0, behavior: "instant" });
      var params = new URLSearchParams(location.hash.split("?")[1]);
      var domain = path === "/focus" && K.getDomain(params.get("domain"));
      var choice = domain && main.querySelector('[data-fk="focus-' + domain.id + '"]');
      if (choice) {
        choice.closest("label").scrollIntoView({ block: "nearest" });
        choice.focus({ preventScroll: true });
      } else {
        main.focus({ preventScroll: true });
      }
    } else if (fk) {
      var el = main.querySelector('[data-fk="' + fk + '"]');
      if (el) el.focus({ preventScroll: true });
    }
  }

  /* ---------- نافذة تأكيد المسح ---------- */
  var dialog, lastFocus;
  function openReset() {
    lastFocus = document.activeElement;
    dialog.hidden = false;
    document.querySelector(".shell").inert = true;
    document.body.classList.add("modal-open");
    dialog.querySelector('[data-action="reset-cancel"]').focus();
  }

  function welcomeFirstVisit() {
    var welcome = document.getElementById("welcome-dialog");
    var key = "khotwat-nafas:welcome:v1";
    try {
      if (window.localStorage.getItem(key) === "seen-v2") return;
    } catch (e) { /* يبقى السؤال قابلاً للتخطّي عند تعطّل التخزين */ }

    var title = document.getElementById("welcome-title");
    var description = document.getElementById("welcome-desc");
    var reasons = document.getElementById("welcome-reasons");
    var topics = document.getElementById("welcome-topics");
    var recommendation = document.getElementById("welcome-recommendation");
    var back = document.getElementById("welcome-back");
    var progress = document.getElementById("welcome-progress");
    var stepLabel = document.getElementById("welcome-step-label");
    var selectedReason;

    function showTopics(show) {
      reasons.hidden = show;
      topics.hidden = !show;
      back.hidden = !show;
      progress.value = show ? 2 : 1;
      stepLabel.textContent = show ? "السؤال ٢ من ٢" : "السؤال ١ من ٢";
      title.textContent = show ? "شو حابّ تستكشف أول؟" : "كيف نساعدك تبدأ؟";
      description.textContent = show ? "اختيارك بيفتح لك الصفحة المرتبطة بالموضوع." : "اختر العبارة الأقرب لسبب زيارتك.";
      (show ? title : selectedReason).focus();
    }

    reasons.addEventListener("click", function (e) {
      var choice = e.target.closest("[data-route]");
      if (!choice) return;
      selectedReason = choice;
      recommendation.value = choice.dataset.route;
      recommendation.querySelector("span").textContent = choice.querySelector("span").textContent;
      showTopics(true);
    });
    back.addEventListener("click", function () { showTopics(false); });

    welcome.addEventListener("close", function () {
      document.body.classList.remove("modal-open");
      try {
        window.localStorage.setItem(key, "seen-v2");
      } catch (e) { /* لا تعتمد متابعة التصفّح على نجاح التخزين */ }

      if (welcome.returnValue && currentPath() === "/") {
        location.replace(link(welcome.returnValue));
      } else {
        main.focus({ preventScroll: true });
      }
    }, { once: true });

    welcome.showModal();
    document.body.classList.add("modal-open");
  }
  function closeReset() {
    dialog.hidden = true;
    document.querySelector(".shell").inert = false;
    document.body.classList.remove("modal-open");
    var back = main.querySelector('[data-fk="open-reset"]') || lastFocus;
    if (back && back.focus) back.focus();
  }

  var toastTimer;
  function toast(msg) {
    var t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-on"); }, 4000);
  }

  /* ---------- التفاعلات (تفويض الأحداث) ---------- */
  function onChange(e) {
    var el = e.target, a = el.getAttribute && el.getAttribute("data-action");
    if (!a) return;
    var id = el.getAttribute("data-id");
    if (a === "toggle-focus") S.toggleFocus(id);
    else if (a === "toggle-task") S.toggleTask(id);
    else if (a === "set-goal") S.setGoal(id);
  }

  function onInput(e) {
    var el = e.target;
    if (el.form && el.form.id === "bmi-form") clearBmiResult(el.form);
    if (el.getAttribute && el.getAttribute("data-action") === "other-text") {
      S.setOtherText(el.value);
      var c = main.querySelector('[data-role="other-count"]');
      if (c) c.textContent = String(S.data.otherGoalText.length);
      var t = main.querySelector('[data-role="goal-title"]');
      if (t) t.textContent = goalTitleText();
    }
  }

  function onClick(e) {
    var el = e.target.closest ? e.target.closest("[data-action]") : null;
    if (!el) return;
    var a = el.getAttribute("data-action");
    switch (a) {
      case "toggle-hero-motion":
        heroMotionPaused = !heroMotionPaused;
        el.closest(".hero-art").classList.toggle("is-paused", heroMotionPaused);
        el.innerHTML = heroMotionLabel();
        break;
      case "filter": journeyFilter = el.getAttribute("data-id"); render(false); break;
      case "quiz-pick":
        if (quizPicked !== null) return;
        quizPicked = Number(el.getAttribute("data-index"));
        render(false);
        main.querySelector('[data-fk="quiz-feedback"]').focus();
        break;
      case "quiz-retry":
        quizPicked = null; render(false);
        var first = main.querySelector('[data-fk="quiz-0"]');
        if (first) first.focus({ preventScroll: true });
        break;
      case "toggle-lesson": S.toggleLesson(el.getAttribute("data-id")); break;
      case "clear-goal":
        S.setGoal(null);
        main.querySelector('input[name="goal"]').focus({ preventScroll: true });
        break;
      case "print": window.print(); break;
      case "open-reset": openReset(); break;
      case "reset-cancel": closeReset(); break;
      case "reset-confirm":
        var resetSaved = S.resetAll();
        closeReset();
        toast(resetSaved ? "تم مسح بياناتك من هذا المتصفح" : "تعذّر مسح البيانات المحفوظة في المتصفح");
        break;
      case "clear-corrupt":
        toast(S.resetAll() ? "تم مسح البيانات القديمة" : "تعذّر مسح البيانات المحفوظة في المتصفح");
        main.focus();
        break;
      case "dismiss-corrupt": S.dismissCorrupt(); main.focus(); break;
    }
  }

  function onKeydown(e) {
    if (!dialog.hidden) {
      if (e.key === "Escape") { e.preventDefault(); closeReset(); return; }
      if (e.key === "Tab") {
        var f = dialog.querySelectorAll("button");
        var firstB = f[0], lastB = f[f.length - 1];
        if (e.shiftKey && document.activeElement === firstB) { e.preventDefault(); lastB.focus(); }
        else if (!e.shiftKey && document.activeElement === lastB) { e.preventDefault(); firstB.focus(); }
      }
      return;
    }
    if (e.key === "Escape" && !mobileNav.hidden) { setMenu(false); menuBtn.focus(); return; }
    /* أسهم داخل مجموعة خيارات السؤال */
    var opt = e.target.closest && e.target.closest(".quiz-opt");
    if (opt && (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      var all = Array.prototype.slice.call(main.querySelectorAll(".quiz-opt"));
      var i = all.indexOf(opt);
      var dir = (e.key === "ArrowDown" || e.key === "ArrowLeft") ? 1 : -1;
      var n = all[(i + dir + all.length) % all.length];
      if (n) { e.preventDefault(); n.focus(); }
    }
  }

  function init() {
    main = document.getElementById("main");
    mobileNav = document.getElementById("mobile-nav");
    menuBtn = document.getElementById("menu-btn");
    storageBox = document.getElementById("storage-notice");
    dialog = document.getElementById("reset-dialog");

    renderFooter();
    setMenu(false);
    menuBtn.addEventListener("click", function () { setMenu(mobileNav.hidden); });
    mobileNav.addEventListener("click", function (e) {
      if (!e.target.closest("a")) return;
      setMenu(false);
      main.focus({ preventScroll: true });
    });
    window.matchMedia("(min-width: 78rem)").addEventListener("change", function (e) {
      if (e.matches && !mobileNav.hidden) {
        setMenu(false);
        if (mobileNav.contains(document.activeElement) || document.activeElement === menuBtn) main.focus();
      }
    });

    document.getElementById("skip-link").addEventListener("click", function (e) {
      e.preventDefault();
      main.focus();
      main.scrollIntoView();
    });

    main.addEventListener("change", onChange);
    main.addEventListener("input", onInput);
    main.addEventListener("submit", onBmiSubmit);
    main.addEventListener("reset", function (e) {
      if (e.target.id === "bmi-form") clearBmiResult(e.target);
    });
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeydown);
    dialog.addEventListener("click", function (e) { if (e.target === dialog) closeReset(); });

    S.subscribe(function (opts) { if (!opts.silent) render(false); else renderStorage(); });

    var lastPath = null;
    window.addEventListener("hashchange", function () {
      var h = location.hash;
      if (h && h.indexOf("#/") !== 0) return; /* روابط داخلية غير مسارات */
      var p = currentPath();
      if (p === lastPath) return;
      if (!dialog.hidden) closeReset();
      if ((lastPath && lastPath.indexOf("/journey/") === 0) || p.indexOf("/journey/") === 0) quizPicked = null;
      if (p === "/journey" && lastPath !== "/journey") journeyFilter = "all";
      lastPath = p;
      render(true);
    });
    lastPath = currentPath();
    render(false);
    welcomeFirstVisit();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
