/* صفحة تثقيفية عن الحركة والنشاط، دون وصفة تمرين موحدة. */
(function () {
  "use strict";
  var KEY = "khotwat-nafas:activity-guide:v1";
  var options = {
    outing: {
      title: "الخروج أو المشي",
      copy: "فكّر في المكان والمسار وفترات الراحة التي تناسبك. ناقش ملاءمة النشاط مع فريقك المعالج قبل البدء أو زيادة الجهد.",
      links: '<a class="btn-sm btn-outline" href="#/journey/pacing">تنظيم الجهد</a><a class="btn-sm btn-outline" href="#/breathing/pursed-lip">مختبر التنفس</a><a class="btn-sm btn-outline" href="#/journey/activity-plan">حضّر أسئلتك للفريق</a>'
    },
    stairs: {
      title: "الحركة وصعود الدرج",
      copy: "دوّن متى يصبح التنقل أصعب، واسأل فريقك عن طرق الحركة والراحة الملائمة لحالتك. لا تحاول مجاراة سرعة الآخرين.",
      links: '<a class="btn-sm btn-outline" href="#/journey/pacing">تعلّم توزيع الجهد</a><a class="btn-sm btn-outline" href="#/journey/activity-plan">حضّر أسئلتك للفريق</a><a class="btn-sm btn-outline" href="#/breathing">مختبر التنفس</a>'
    },
    daily: {
      title: "الأنشطة اليومية في البيت",
      copy: "اختر مهمة تهمك، ورتب أدواتها لتكون قريبة، وقسّمها إلى أجزاء مع وقت للراحة. اطلب المساعدة التي تفضلها أنت.",
      links: '<a class="btn-sm btn-outline" href="#/journey/pacing">توفير الطاقة</a><a class="btn-sm btn-outline" href="#/breathing">مهارات التنفس</a><a class="btn-sm btn-outline" href="#/family">الدعم العائلي</a>'
    }
  };
  function initialChoice() {
    try {
      var saved = localStorage.getItem(KEY);
      if (saved && options[saved]) return saved;
    } catch (e) {}
    return "outing";
  }
  function markup() {
    var selected = initialChoice();
    return '<div class="activity-page rise"><header class="nutrition-infographic-header activity-title"><span class="nutrition-apple" aria-hidden="true">↗</span><div><h1 class="font-display">الحركة والنشاط البدني</h1><p>حركة مناسبة تساعدك في أنشطتك اليومية</p></div></header>' +
      '<section class="activity-hero"><figure class="activity-poster"><img src="assets/activity/activity-walk-photo.jpg" alt="رجل مسن يمشي بهدوء في مسار أخضر" width="1472" height="1024" fetchpriority="high"><figcaption>ابدأ بخطوة مريحة تناسب يومك</figcaption></figure><div class="activity-intro"><p class="eyebrow">حركة على مقاسك</p><h2 class="font-display h-section">حركة آمنة تناسب يومك</h2><p class="lead mt-xs">اكتشف أفكاراً عملية للحركة اليومية، وتنظيم الجهد والراحة. اختر النشاط الذي تريد أن تتعرّف عليه، وناقش ما يناسب حالتك مع فريقك المعالج.</p>' +
      '<div class="activity-benefits mt-md"><span>تنظيم الجهد</span><span>تخطيط أوقات الراحة</span><span>حركة ضمن توجيه فريقك</span></div></div></section>' +
      '<section class="activity-planner panel mt-lg" aria-labelledby="activity-planner-title"><div><p class="eyebrow">اختر ما يشغلك اليوم</p><h2 id="activity-planner-title" class="font-display h-section">أي نشاط تحب أن يكون أسهل؟</h2><p class="muted mt-xs">اختيارك يغيّر الاقتراحات هنا فقط، ويمكن تغييره متى شئت.</p></div><div class="activity-choice-list mt-md" role="group" aria-label="اختر نوع النشاط">' +
      [['outing','الخروج أو المشي'],['stairs','صعود الدرج والتنقل'],['daily','المهام اليومية في البيت']].map(function (item) { return '<button type="button" class="activity-choice' + (selected === item[0] ? ' is-selected' : '') + '" data-activity-choice="' + item[0] + '" aria-pressed="' + String(selected === item[0]) + '">' + item[1] + '</button>'; }).join("") +
      '</div><article id="activity-suggestion" class="activity-suggestion mt-md" aria-live="polite"></article></section>' +
      '<section class="activity-safety-grid mt-md"><article class="soft soft-sage"><h2 class="font-display h-small">قبل أي نشاط</h2><p class="mt-xs">ناقش ما يناسب حالتك مع فريقك المعالج، خصوصاً إذا كنت تفكر ببدء نشاط جديد أو زيادة الجهد. اتبع تعليماته بشأن الأدوية أو الأكسجين.</p></article><article class="soft soft-sand"><h2 class="font-display h-small">متى أتوقف؟</h2><p class="mt-xs">أوقف النشاط إذا ظهر ألم في الصدر أو دوار أو ضعف أو زيادة غير معتادة في ضيق النفس، واتبع خطة فريقك واطلب المشورة الطبية. لا تتمرن عند وجود حمى أو عدوى دون توجيه مناسب.</p></article></section>' +
      '<p class="small muted mt-md">المحتوى للتثقيف والتخطيط فقط؛ لا يقيّم قدرتك على التمرين ولا يحدد برنامجاً أو شدة مناسبة لك. <a class="text-link" href="https://www.lung.org/lung-health-diseases/lung-disease-lookup/copd/living-with-copd/physical-activity" target="_blank" rel="noopener noreferrer">مصدر تثقيفي عن النشاط مع COPD</a>.</p></div>';
  }
  function mount(root) {
    var box = root.querySelector("#activity-suggestion");
    var buttons = Array.from(root.querySelectorAll("[data-activity-choice]"));
    function show(id) {
      var item = options[id] || options.outing;
      buttons.forEach(function (b) { var on = b.getAttribute("data-activity-choice") === id; b.classList.toggle("is-selected", on); b.setAttribute("aria-pressed", String(on)); });
      box.innerHTML = '<h3 class="font-display h-small">' + item.title + '</h3><p class="mt-xs">' + item.copy + '</p><div class="activity-links mt-sm">' + item.links + '</div>';
      try { localStorage.setItem(KEY, id); } catch (e) {}
    }
    buttons.forEach(function (button) { button.addEventListener("click", function () { show(button.getAttribute("data-activity-choice")); }); });
    show(initialChoice());
  }
  window.KN_ACTIVITY = { markup: markup, mount: mount };
})();
