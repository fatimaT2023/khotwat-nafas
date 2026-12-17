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
    { href: "/focus", label: "اكتشف ما يهمك", icon: "compass" },
    { href: "/respiratory-guide", label: "دليل التنفّس", icon: "lungs" },
    { href: "/cat", label: "تقييم CAT", icon: "checkCircle" },
    { href: "/journey", label: "رحلتي التعليمية", icon: "book" },
    { href: "/breathing", label: "مختبر التنفس", icon: "airflow" },
    { href: "/activity", label: "الحركة والنشاط", icon: "footprints" },
    { href: "/nutrition", label: "التغذية", icon: "sprout" },
    { href: "/goal", label: "هدفي", icon: "target" },
    { href: "/progress", label: "خطواتي", icon: "progress" },
    { href: "/family", label: "الدعم العائلي", icon: "users" },
    { href: "/mental-support", label: "الدعم النفسي", icon: "message" },
    { href: "/references", label: "المراجع", icon: "bookmark" }
  ];

  /* ---------- تحويل المسارات القديمة (مثل /journey/pulmonary-rehab) إلى hash ---------- */
  (function normalizeLegacyPath() {
    if (location.protocol === "file:") return;
    var h = location.hash;
    if (h && h.indexOf("#/") === 0) return;
    var m = location.pathname.match(/^(.*?)\/(focus|journey(?:\/[^\/]+)?|respiratory-guide|goal|progress|nutrition|activity|family|mental-support|references|about)\/?$/);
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
  function pageHeader(eyebrow, title, bodyHtml, extraClass) {
    return '<header class="page-header rise' + (extraClass ? ' ' + esc(extraClass) : '') + '"><p class="eyebrow">' + esc(eyebrow) + "</p>" +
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

  function lessonPhoto(lesson, className) {
    return '<img class="lesson-photo ' + (className || "") + '" src="assets/journey-photos/' + esc(lesson.id) + '.jpg" alt="صورة واقعية لدرس ' + esc(lesson.title) + '" loading="lazy" decoding="async">';
  }

  var domainPhotoLesson = {
    movement: "pacing",
    mental: "anxiety",
    social: "family-participation",
    life: "copd-intro"
  };

  function domainPhoto(domain) {
    var representative = K.getLesson(domainPhotoLesson[domain.id]);
    return representative ? lessonPhoto(representative, "domain-photo") : A.domainGlyph(domain.id, "glyph-md");
  }

  function lessonCard(l) {
    var done = has(S.data.completedLessons, l.id);
    return '<a href="' + link("/journey/" + esc(l.id)) + '" class="lesson-card" data-testid="card-lesson-' + esc(l.id) + '">' +
      '<div class="lesson-card-art">' + lessonPhoto(l, "card-photo") +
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
      '<section class="home-affiliation" aria-label="الجهة الأكاديمية للمشروع">' +
        '<img src="assets/respiratory-therapy-program-logo.jpeg" alt="شعار برنامج العلاج التنفسي في جامعة العلوم والتكنولوجيا الأردنية" width="72" height="72" loading="lazy">' +
        '<div><p class="small strong">مشروع طلابي من برنامج العلاج التنفسي</p><p class="small">جامعة العلوم والتكنولوجيا الأردنية</p></div>' +
      '</section>' +
      '<section class="hero">' +
        '<div class="hero-copy rise">' +
          '<p class="eyebrow">دليل عربي للانسداد الرئوي المزمن</p>' +
          '<h1 class="font-display hero-title">كل حلم إله طريق...<br><span>وكل خطوة بتقرّبك منه.</span></h1>' +
          '<p class="lead">تعلّم عن صحة التنفس، اكتشف ما يساعدك، واختَر هدفك الشخصي. رحلتك تبدأ بخطوة صغيرة.</p>' +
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

      window.KN_MENTAL_SUPPORT.dailyMarkup() +
      window.KN_GOAL_JOURNEY.nextMarkup() +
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
    return '<header class="nutrition-infographic-header focus-page-title rise" aria-labelledby="focus-title"><span class="nutrition-apple journey-title-mark" aria-hidden="true">' + icon("compass") + '</span><div><h1 id="focus-title" class="font-display">شو أكثر إشي حابب تركز عليه في رحلتك؟</h1><p>اكتشف المجالات الأقرب لما يهمك</p></div></header>' +
      '<p class="focus-page-description muted">اختر مجالاً أو أكثر. يمكنك تعديل اختيارك في أي وقت، وهو لا يعني شيئاً عن حالتك الصحية.</p>' +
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
    return '<header class="nutrition-infographic-header journey-page-title rise" aria-labelledby="journey-title"><span class="nutrition-apple journey-title-mark" aria-hidden="true">' + icon("book") + '</span><div><h1 id="journey-title" class="font-display">رحلتي التعليمية</h1><p>دروس قصيرة، بلغة قريبة منك</p></div></header>' +
      '<p class="journey-progress-summary muted">أكملت <strong class="fg" data-testid="text-lessons-done">' + p.lessonsDone + "</strong> من " + p.lessonsTotal + " دروس. خذ وقتك، لا يوجد ترتيب إلزامي.</p>" +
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
          return '<section aria-labelledby="dom-' + esc(dm.id) + '"><div class="domain-head">' + domainPhoto(dm) +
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
      '<div class="rise mt-lg lesson-hero-photo">' + lessonPhoto(lesson, "detail-photo") + "</div>" +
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
    seo("رحلة هدفي وخطوتي القادمة", "رحلة تفاعلية من اختيار هدف شخصي إلى تحديد التحديات والمحتوى والخطوات والإنجازات.");
    return '<header class="nutrition-infographic-header goal-page-title rise" aria-labelledby="goal-page-title"><span class="nutrition-apple goal-title-mark" aria-hidden="true">' + icon("target") + '</span><div><h1 id="goal-page-title" class="font-display">هدفك، رحلتك، وخطوتك القادمة</h1><p>خمس مراحل تساعدك تربط هدفك بما تتعلمه وتختار إنجازه</p></div></header>' + window.KN_GOAL_JOURNEY.markup();
  }

  function pageProgress() {
    seo("خطواتي وتقدمي", "تابع الدروس والمهام التعليمية التي أكملتها. التقدم التعليمي لا يعني تحسناً سريرياً.");
    var d = S.data, p = S.progress();
    var empty = p.lessonsDone === 0 && p.tasksDone === 0;
    var r = 70, circ = 2 * Math.PI * r;
    var doneLessons = S.allLessons.filter(function (l) { return has(d.completedLessons, l.id); });
    var pending = S.allLessons.filter(function (l) { return !has(d.completedLessons, l.id); });
    var active = p.activeTaskIds.map(function (id) { return S.allTasks.filter(function (t) { return t.id === id; })[0]; }).filter(Boolean);

    var html = pageHeader("خطواتي وتقدّمي", "ما تعلّمته حتى الآن", "تابع الدروس والمهام التي أنجزتها، واختر خطوتك التالية على مهل.", "progress-page-header") +
      '<div role="note" class="info-note">' + icon("info", "icon-md primary-fg") +
      '<p class="lead"><strong>تنبيه مهم:</strong> هذا تقدّم تعليمي فقط (دروس قرأتها ومهام تخطيط أنجزتها). لا يقيس تحسّن حالتك الصحية، ولا شدة المرض، ولا نجاح التأهيل الرئوي.</p></div>';

    if (empty) {
      html += '<div class="panel center" data-testid="status-progress-empty">' + A.emptyPath("empty-art") +
        '<h2 class="font-display h-sub mt-sm">لم تبدأ بعد، وهذا تماماً بخير.</h2>' +
        '<p class="lead muted mt-xs">كل رحلة تبدأ بخطوة. اقرأ أول درس أو اختر هدفاً.</p>' +
        '<div class="btn-row center-row mt-md"><a href="#/journey/copd-intro" class="btn-lg btn-primary" data-testid="link-first-lesson">أول درس</a>' +
        '<a href="#/goal" class="btn-lg btn-outline" data-testid="link-empty-goal">اختر هدفاً</a></div></div>';
    } else {
      html += '<div class="progress-layout"><div class="panel center progress-summary-panel">' +
        '<svg viewBox="0 0 180 180" class="ring" role="img" aria-label="التقدم التعليمي ' + p.percent + ' بالمئة">' +
          '<circle cx="90" cy="90" r="' + r + '" fill="none" stroke="hsl(198 35% 92%)" stroke-width="16"/>' +
          '<circle class="ring-bar" cx="90" cy="90" r="' + r + '" fill="none" stroke="hsl(158 38% 38%)" stroke-width="16" stroke-linecap="round" stroke-dasharray="' + circ.toFixed(2) + '" stroke-dashoffset="' + (circ * (1 - p.percent / 100)).toFixed(2) + '" transform="rotate(-90 90 90)"/>' +
          '<text x="90" y="100" text-anchor="middle" font-size="34" font-weight="600" fill="hsl(205 45% 16%)" data-testid="text-progress-percent">' + p.percent + "٪</text></svg>" +
        '<p class="muted mt-sm">' + (p.lessonsDone + p.tasksDone) + " من " + (p.lessonsTotal + p.tasksTotal) + " عنصراً تعليمياً</p>" +
        '<dl class="stats"><div><dt class="small muted">الدروس</dt><dd data-testid="text-lessons-count">' + p.lessonsDone + "/" + p.lessonsTotal + "</dd></div>" +
        '<div><dt class="small muted">المهام</dt><dd data-testid="text-tasks-count">' + p.tasksDone + "/" + p.tasksTotal + "</dd></div></dl>" +
        (!d.goalId ? '<p class="small muted mt-sm">المهام هنا هي المهام العامة. اختر هدفاً لإضافة مهامه.</p>' : "") +
        "</div>" +
        '<div class="stack-lg progress-content-stack">' +
          '<section class="panel progress-section"><h2 class="font-display h-sub mb-sm">دروس مكتملة (' + doneLessons.length + ")</h2>" +
            (doneLessons.length ? '<ul class="tag-list">' + doneLessons.map(function (l) { return '<li><a href="' + link("/journey/" + esc(l.id)) + '" class="tag tag-done">' + esc(l.title) + "</a></li>"; }).join("") + "</ul>"
              : '<p class="muted">لا دروس مكتملة بعد.</p>') + "</section>" +
          '<section class="panel progress-section"><h2 class="font-display h-sub mb-sm">دروس بانتظارك (' + pending.length + ")</h2>" +
            '<ul class="tag-list">' + pending.map(function (l) { return '<li><a href="' + link("/journey/" + esc(l.id)) + '" class="tag">' + esc(l.title) + "</a></li>"; }).join("") + "</ul></section>" +
          '<section class="panel progress-section"><h2 class="font-display h-sub mb-sm">مهام التعلّم</h2><ul class="status-list">' +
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
    seo("الدعم العائلي", "أدوات عملية لمساندة شخص عزيز مع الحفاظ على استقلاليته وربط المساعدة بهدفه الشخصي.");
    return pageHeader("Family Support", "كيف أساند شخصاً أحبه؟", "مساحة عملية للعائلة ومقدّمي الرعاية: استمعوا، خططوا معاً، واسألوا الشخص عن نوع الدعم الذي يفضله.", "family-page-header") + window.KN_FAMILY_SUPPORT.markup();
  }

  function pageMentalSupport() {
    seo("الدعم النفسي", "مساحة تفاعلية للمريض للتعامل مع المشاعر واختيار خطوة صغيرة مرتبطة بهدفه الشخصي.");
    return window.KN_MENTAL_SUPPORT.markup();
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
    return '<section class="nutrition-infographic rise" aria-labelledby="nutrition-title"><header class="nutrition-infographic-header"><span class="nutrition-apple" aria-hidden="true">🍏</span><div><h1 id="nutrition-title" class="font-display">التغذية الصحية لمرضى COPD</h1><p>غذاء متوازن… لحياة أجمل</p></div></header>' +
      '<div class="nutrition-board"><figure class="nutrition-senior-card"><img src="assets/nutrition/healthy-meal-senior.jpg" alt="رجل مسن يستمتع بوجبة صحية من الخضار" width="430" height="573"><figcaption>وجبات متنوعة… وقوة لليوم</figcaption></figure>' +
      '<div class="nutrition-board-side"><section class="nutrition-food-panel nutrition-foods"><h2><span aria-hidden="true">✓</span> ماذا نأكل؟</h2><div class="nutrition-food-grid">' +
      '<article><span aria-hidden="true">🥦</span><p>خضار وفواكه طازجة</p></article><article><span aria-hidden="true">🌾</span><p>حبوب كاملة</p></article><article><span aria-hidden="true">🐟</span><p>بروتين صحي: سمك، بيض، وبقوليات</p></article><article><span aria-hidden="true">🥛</span><p>لبن ومنتجات ألبان</p></article></div></section>' +
      '<section class="nutrition-food-panel nutrition-limit"><h2><span aria-hidden="true">⌄</span> ماذا نخفّف؟</h2><div class="nutrition-food-grid nutrition-limit-grid"><article><span aria-hidden="true">🍟</span><p>الأطعمة المقلية والدسمة</p></article><article><span aria-hidden="true">🍩</span><p>الحلويات والسكريات</p></article><article><span aria-hidden="true">🧂</span><p>الأطعمة كثيرة الملح</p></article></div></section>' +
      '<section class="nutrition-food-panel nutrition-key-tips"><h2><span aria-hidden="true">✦</span> نصائح مهمة</h2><ul><li>وزّع أكلك على وجبات أصغر إذا كانت الوجبة الكبيرة تتعبك.</li><li>أضف مصدراً للبروتين إلى وجباتك لدعم القوة والعضلات.</li><li>إذا نزل وزنك دون قصد أو قلت شهيتك، شارك ذلك مع اختصاصي التغذية.</li></ul></section></div></div>' +
      '<a class="nutrition-bmi-jump" href="#bmi-title">احسب مؤشر كتلة الجسم <span aria-hidden="true">↓</span></a></section>' +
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
      window.KN_NUTRITION.markup() +
      '<p class="small muted mt-xl">المؤشر والفئات تقديرية ولا تشخّص سوء التغذية أو تحدد خطة شخصية. المصادر: <a class="text-link" href="https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html">CDC</a> و<a class="text-link" href="https://www.lung.org/lung-health-diseases/lung-disease-lookup/copd/living-with-copd/nutrition">جمعية الرئة الأمريكية</a>.</p>';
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
    var studentTeam = [
      { name: "Salma Al-ghawanmeh", email: "salma_kefah1@icloud.com", image: "assets/team-salma.jpg" },
      { name: "Esra Hasan", email: "esrraa912@gmail.com", image: "assets/team-esraa.jpg" },
      { name: "Mayar Momani", email: "mayarmomani337@gmail.com", image: "assets/team-mayar.jpg" },
      { name: "Ibrahim Mustafa", email: "iomustafa22@ams.just.edu.jo" },
      { name: "Ayh Aleroud", email: "afalarood22@ams.just.edu.jo", image: "assets/team-afalarood.jpg" },
      { name: "Areeg Alshurman", email: "areejbassem66@gmail.com" }
    ];
    var teamCards = studentTeam.map(function (member, index) {
      var initials = member.name.split(/\s+/).map(function (part) { return part.charAt(0); }).join("").slice(0, 2).toUpperCase();
      var portrait = member.image
        ? '<img class="team-photo" src="' + member.image + '" alt="صورة عضو من فريق المشروع" width="112" height="112" loading="lazy">'
        : '<span class="team-photo team-photo-empty" aria-label="لا توجد صورة متاحة">' + esc(initials) + '</span>';
      return '<article class="panel team-card">' + portrait +
        '<div><p class="small strong primary-fg">عضو في الفريق الطلابي · ' + String(index + 1).padStart(2, "0") + '</p>' +
        '<h3 class="font-display h-small mt-xs"><bdi lang="en" dir="ltr">' + esc(member.name) + '</bdi></h3>' +
        '<a class="team-email" href="mailto:' + esc(member.email) + '" dir="ltr">' + esc(member.email) + '</a></div></article>';
    }).join("");
    return '<div class="stack-xl about-page">' +
      '<div class="about-intro">' + pageHeader("عن المشروع وفريق العمل", "خطوة نفس", "مشروع طلابي تثقيفي للبالغين المتعايشين مع الانسداد الرئوي المزمن وعائلاتهم.", "about-page-header") +
        '<p>يجمع الموقع دروسًا عربية قصيرة وإرشادات للعائلة وأدوات تساعد الزائر على اختيار هدف وتجهيز أسئلته لفريقه الطبي.</p></div>' +
      '<section class="program-affiliation panel" aria-label="الجهة الأكاديمية الداعمة للمشروع">' +
        '<img src="assets/respiratory-therapy-program-logo.jpeg" alt="شعار برنامج العلاج التنفسي، جامعة العلوم والتكنولوجيا الأردنية" width="128" height="128" loading="lazy">' +
        '<div><p class="eyebrow">الجهة الأكاديمية</p><h2 class="font-display h-small">برنامج العلاج التنفسي</h2>' +
        '<p class="muted mt-xs">جامعة العلوم والتكنولوجيا الأردنية</p></div></section>' +
      '<section aria-labelledby="about-team"><div class="team-section-heading"><div><p class="eyebrow">الأفكار والعمل المشترك</p><h2 id="about-team" class="font-display h-section">فريق العمل</h2><p class="muted mt-xs">الطلاب المشاركون في إعداد مشروع خطوة نفس.</p></div><span class="team-count">' + studentTeam.length + ' طلاب</span></div><div class="grid grid-3 team-grid">' + teamCards + '</div></section>' +
      '<section class="team-lead-grid" aria-label="الإشراف والتطوير">' +
        '<article class="panel team-lead team-lead-supervisor"><img class="team-photo team-supervisor-photo" src="assets/team-alaa-ashour.jpg" alt="الدكتور علاء عاشور" width="112" height="112" loading="lazy">' +
        '<div><p class="team-role-label">الإشراف الأكاديمي</p><h2 class="font-display h-small mt-xs"><bdi lang="en" dir="ltr">D. Alaa Ashour</bdi></h2>' +
        '<a class="team-email" href="mailto:afashour@just.edu.jo" dir="ltr">afashour@just.edu.jo</a></div></article>' +
        '<article class="panel team-lead team-lead-developer"><img class="team-photo team-developer-photo" src="assets/team-fatima.jpg" alt="Fatima Tawalbeh" width="112" height="112" loading="lazy">' +
        '<div><p class="team-role-label">تصميم وتطوير الموقع</p><h2 class="font-display h-small mt-xs" data-testid="about-developer"><bdi lang="en" dir="ltr">Fatima Tawalbeh</bdi></h2>' +
        '<p class="team-developer-title"><bdi lang="en" dir="ltr">Web Development Engineer</bdi></p><div class="team-developer-contact" aria-label="روابط التواصل">' +
        '<a class="team-contact-link team-linkedin-link" href="https://www.linkedin.com/in/fatima-tawalbeh/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>' +
        '<a class="team-contact-link team-whatsapp-link" href="https://wa.me/962772574463" target="_blank" rel="noopener noreferrer" aria-label="راسل Fatima على واتساب 0772574463">WhatsApp <bdi dir="ltr">0772574463</bdi></a>' +
        '<a class="team-contact-link" href="tel:+962776549218" dir="ltr">0776549218</a></div></div></article>' +
      '</section>' +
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
    if (path === "/respiratory-guide") {
      seo("دليلك للتنفّس", "شرح عربي مبسط عن الانسداد الرئوي المزمن، أعراضه وأسبابه وفحوصاته وخيارات التعامل معه.");
      return '<header class="nutrition-infographic-header respiratory-guide-title rise" aria-labelledby="respiratory-guide-title"><span class="nutrition-apple respiratory-title-mark" aria-hidden="true"><img src="assets/respiratory-guide/healthy-lungs.jpg" alt=""></span><div><h1 id="respiratory-guide-title" class="font-display">دليلك للتنفّس</h1><p>افهم الرئتين والأعراض وخيارات الرعاية بلغة بسيطة</p></div></header>' + window.KN_RESPIRATORY_GUIDE.markup();
    }
    if (path === "/cat") {
      seo("تقييم CAT", "افهم نتيجة تقييم أثر الانسداد الرئوي المزمن واختر دروسًا مرتبطة بإجاباتك.");
      return window.KN_CAT.page();
    }
    if (path === "/journey") return pageJourney();
    if (path === "/breathing") {
      seo("مختبر التنفس", "تقنيات التنفّس المستخدمة في التأهيل الرئوي.");
      return '<header class="nutrition-infographic-header breathing-index-title rise" aria-labelledby="breathing-index-title"><span class="nutrition-apple respiratory-title-mark" aria-hidden="true"><img src="assets/respiratory-guide/healthy-lungs.jpg" alt=""></span><div><h1 id="breathing-index-title" class="font-display">مختبر التنفّس</h1><p>اختر تقنية، ثم اقرأ خطواتها وشاهد محاكاتها</p></div></header>' + window.KN_LAB.index();
    }
    if (path === "/activity") {
      seo("الحركة والنشاط البدني", "أفكار تثقيفية لتخطيط الحركة والنشاط مع COPD، مع ربطها بالهدف الشخصي ومختبر التنفس.");
      return window.KN_ACTIVITY.markup();
    }
    var technique = window.KN_LAB.lessons.find(function (t) { return path === "/breathing/" + t.id || path === "/journey/" + t.id; });
    if (technique) { seo(technique.title, technique.intro); return window.KN_LAB.page(technique); }
    var m = path.match(/^\/journey\/([^\/]+)$/);
    if (m) return pageLesson(m[1]);
    if (path === "/goal") return pageGoal();
    if (path === "/progress") return pageProgress();
    if (path === "/nutrition") return pageNutrition();
    if (path === "/family") return pageFamily();
    if (path === "/mental-support") return pageMentalSupport();
    if (path === "/about") return pageAbout();
    if (path === "/references") return pageReferences();
    return pageNotFound();
  }

  /* ---------- الهيكل (ترويسة، تذييل، تنبيه التخزين) ---------- */
  var main, mobileNav, menuBtn, storageBox;

  function isActive(href, loc) { return href === loc || (href === "/journey" && loc.indexOf("/journey/") === 0); }

  function renderNav(loc) {
    var desk = document.getElementById("desktop-nav-list");
    var primaryNav = NAV.slice(1, 10);
    var moreNav = NAV.slice(10);
    desk.innerHTML = primaryNav.map(function (n) {
      var on = isActive(n.href, loc);
      return '<li><a href="#' + n.href + '" class="nav-link' + (on ? " is-on" : "") + '"' + (on ? ' aria-current="page"' : "") + ' data-testid="link-nav-' + n.href.slice(1) + '"><span class="nav-icon">' + icon(n.icon) + '</span><span class="nav-label">' + esc(n.label) + "</span></a></li>";
    }).join("") + '<li class="nav-more-item"><details class="nav-more"' + (moreNav.some(function (n) { return isActive(n.href, loc); }) ? " open" : "") + '><summary class="nav-link nav-more-trigger' + (moreNav.some(function (n) { return isActive(n.href, loc); }) ? " is-on" : "") + '"><span class="nav-icon">' + icon("users") + '</span><span class="nav-label">الدعم والمراجع</span><span class="nav-more-chevron" aria-hidden="true">⌄</span></summary><ul class="nav-more-menu">' + moreNav.map(function (n) {
      var on = isActive(n.href, loc);
      return '<li><a href="#' + n.href + '" class="nav-link' + (on ? " is-on" : "") + '"' + (on ? ' aria-current="page"' : "") + ' data-testid="link-nav-' + n.href.slice(1) + '"><span class="nav-icon">' + icon(n.icon) + '</span><span class="nav-label">' + esc(n.label) + "</span></a></li>";
    }).join("") + "</ul></details></li>";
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
    if (path === "/activity") window.KN_ACTIVITY.mount(main);
    if (path === "/nutrition") window.KN_NUTRITION.mount(main);
    if (path === "/respiratory-guide") window.KN_RESPIRATORY_GUIDE.mount(main);
    if (path === "/family") window.KN_FAMILY_SUPPORT.mount(main);
    if (path === "/mental-support") window.KN_MENTAL_SUPPORT.mount(main);
    if (path === "/goal") window.KN_GOAL_JOURNEY.mount(main);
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
      case "goal-step-done":
        if (window.KN_GOAL_JOURNEY.completeNext()) { toast("سُجّل إنجاز الخطوة. تقدّمك يُبنى على الوتيرة التي تناسبك."); render(false); }
        break;
      case "clear-goal":
        S.setGoal(null);
        main.querySelector('input[name="goal"]').focus({ preventScroll: true });
        break;
      case "print": window.print(); break;
      case "open-reset": openReset(); break;
      case "reset-cancel": closeReset(); break;
      case "reset-confirm":
        var resetSaved = S.resetAll();
        window.KN_MENTAL_SUPPORT.clear();
        window.KN_GOAL_JOURNEY.clear();
        closeReset();
        toast(resetSaved ? "تم مسح بياناتك من هذا المتصفح" : "تعذّر مسح البيانات المحفوظة في المتصفح");
        break;
      case "clear-corrupt":
        var resetOk = S.resetAll();
        window.KN_MENTAL_SUPPORT.clear();
        window.KN_GOAL_JOURNEY.clear();
        toast(resetOk ? "تم مسح البيانات القديمة" : "تعذّر مسح البيانات المحفوظة في المتصفح");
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
