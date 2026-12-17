/* =====================================================================
   خطوة نفس — دليل تنفّس مبسّط وتفاعلي عن COPD
   ===================================================================== */
(function () {
  "use strict";

  var inhalers = {
    pmdi: {
      title: "بخاخ مضغوط (pMDI)",
      steps: [
        "جهّز البخاخ بالطريقة المكتوبة في نشرة جهازك، واستخدم المباعد إذا أوصى به فريقك.",
        "أخرج الهواء بهدوء بعيداً عن الفوهة.",
        "أحكم إغلاق الشفتين حول الفوهة. ابدأ شهيقاً بطيئاً، واضغط الجرعة مرة واحدة مع بداية الشهيق.",
        "أكمل الشهيق بهدوء. لا تجبر نفسك على حبس النفس؛ اتبع تعليمات جهازك واسأل الصيدلي أو الأخصائي ليعرض الطريقة أمامك."
      ]
    },
    dpi: {
      title: "بخاخ مسحوق جاف (DPI)",
      steps: [
        "حمّل الجرعة حسب تصميم جهازك؛ طريقة التحضير تختلف من جهاز لآخر.",
        "أخرج الهواء بعيداً عن الفوهة حتى لا تدخل الرطوبة إلى الجهاز.",
        "أحكم إغلاق الشفتين حول الفوهة وخذ شهيقاً قوياً وعميقاً من الجهاز.",
        "أبعد الجهاز عن الفم قبل الزفير. لا تستخدم المباعد إلا إذا كانت تعليمات جهازك تسمح بذلك."
      ]
    },
    mist: {
      title: "بخاخ رذاذ ناعم",
      steps: [
        "جهّز الجهاز وافتحه بالطريقة المحددة في النشرة.",
        "أخرج الهواء بهدوء بعيداً عن الفوهة.",
        "أحكم إغلاق الشفتين وابدأ شهيقاً بطيئاً وعميقاً؛ فعّل الرذاذ حسب نوع الجهاز وتوقيته.",
        "أكمل الشهيق بهدوء، ونظّف الجهاز كما يشرح الصيدلي أو النشرة."
      ]
    }
  };

  function art(type, label) {
    var drawings = {
      breath: '<path d="M67 95h55c11 0 11-18 23-18 10 0 10 15 22 15h32" fill="none" stroke="#6ca3ad" stroke-width="8" stroke-linecap="round"/><path d="m188 81 13 11-14 10" fill="none" stroke="#6ca3ad" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="112" cy="95" r="31" fill="#f5c5ac"/><path d="M85 92c9-26 42-32 56-10" fill="none" stroke="#bd7b61" stroke-width="6" stroke-linecap="round"/>',
      cough: '<path d="M73 127c15-43 52-45 78-14" fill="none" stroke="#527e70" stroke-width="8" stroke-linecap="round"/><path d="M149 93c24-15 41-11 56 0m-49 17c20-8 36-5 49 4m-42 12c17-2 29 2 39 11" fill="none" stroke="#df9a69" stroke-width="6" stroke-linecap="round"/><circle cx="112" cy="87" r="24" fill="#e8cbb9"/>',
      mucus: '<path d="M132 62c-20 27-38 45-38 64a38 38 0 0 0 76 0c0-19-18-37-38-64Z" fill="#b6d6c9" stroke="#68978a" stroke-width="5"/><circle cx="119" cy="121" r="7" fill="#f4f8ef"/><circle cx="142" cy="140" r="5" fill="#f4f8ef"/><path d="M90 166h83" stroke="#83a79a" stroke-width="5" stroke-linecap="round"/>',
      wheeze: '<path d="M92 70v85m53-85v85" stroke="#739a82" stroke-width="18" stroke-linecap="round"/><path d="M91 112c23-28 34 30 57 0m-57 22c23-28 34 30 57 0" fill="none" stroke="#de9a69" stroke-width="5"/><path d="M167 89c17 8 17 33 0 41m11-54c33 17 33 51 0 68" fill="none" stroke="#6ca3ad" stroke-width="5" stroke-linecap="round"/>',
      tired: '<circle cx="128" cy="97" r="32" fill="#e8cbb9"/><path d="M86 154c7-29 30-39 56-32 18 5 30 16 35 32" fill="#6a907f"/><path d="M185 72c-6 10-10 20-10 29m25-18-10 11m-29-28-3 15" stroke="#dfaa59" stroke-width="5" stroke-linecap="round"/>',
      stairs: '<path d="M77 157h38v-24h31v-24h31V85h42" fill="none" stroke="#789882" stroke-width="12" stroke-linejoin="round"/><circle cx="137" cy="64" r="13" fill="#efc3a6"/><path d="m137 78-16 29 25 16 18-25m-43 0-19 16m37-7 24 23m-41-20-12 24" fill="none" stroke="#577866" stroke-width="9" stroke-linecap="round"/>',
      smoking: '<path d="M73 127h89v20H73z" fill="#dd8d68"/><path d="M162 127h20v20h-20z" fill="#f2d7a0"/><path d="M102 117c-17-12 13-16-2-31m27 31c-17-12 13-16-2-31" fill="none" stroke="#8da89b" stroke-width="5" stroke-linecap="round"/><path d="m91 78 70 70m0-70-70 70" stroke="#bb6e55" stroke-width="8" stroke-linecap="round"/>',
      passive: '<path d="M76 146V95l48-31 49 31v51" fill="#e4eee1" stroke="#648774" stroke-width="6" stroke-linejoin="round"/><path d="M111 146v-34h28v34" fill="#bdd4c7"/><path d="M106 50c-11-11 10-15 0-26m27 27c-11-11 10-15 0-26" fill="none" stroke="#9aa99e" stroke-width="5" stroke-linecap="round"/><circle cx="208" cy="71" r="15" fill="#df9a69"/><path d="M208 90v49m-20-27 20 10 20-11m-20 28-15 20m15-20 15 20" fill="none" stroke="#5b7f6c" stroke-width="7" stroke-linecap="round"/>',
      pollution: '<path d="M65 149h180" stroke="#799889" stroke-width="7"/><path d="M83 149V99h39v50m19 0V75h48v74m14 0v-41h31v41" fill="#c9ddd1" stroke="#648774" stroke-width="5"/><path d="M160 75V49h14v26m21 0V38h13v37" fill="#e4eee1" stroke="#648774" stroke-width="5"/><path d="M74 59c16-20 31-14 39-3 20-14 42-5 43 10H77" fill="#e5e9df"/>',
      dust: '<path d="M82 144h112" stroke="#799889" stroke-width="7"/><path d="M111 78h64l-9 25h-46z" fill="#edcf86" stroke="#af9150" stroke-width="5"/><path d="M143 103v43m-23-15h45" stroke="#587c69" stroke-width="8" stroke-linecap="round"/><circle cx="91" cy="81" r="4" fill="#b8a57e"/><circle cx="197" cy="69" r="5" fill="#b8a57e"/><circle cx="204" cy="120" r="4" fill="#b8a57e"/><path d="M77 66c19-17 34-17 50-4" fill="none" stroke="#93a99b" stroke-width="5"/>',
      gene: '<path d="M106 57c76 34 19 81 95 119m0-119c-76 34-19 81-95 119" fill="none" stroke="#648774" stroke-width="7" stroke-linecap="round"/><path d="M123 70h60m-47 22h33m-31 23h29m-42 22h54m-58 22h62" stroke="#d99068" stroke-width="5" stroke-linecap="round"/>',
      spirometry: '<rect x="166" y="69" width="54" height="83" rx="12" fill="#e5eee0" stroke="#668674" stroke-width="6"/><rect x="178" y="82" width="30" height="19" rx="4" fill="#b8d2c3"/><path d="M169 115h47m-47 12h36" stroke="#88a999" stroke-width="5" stroke-linecap="round"/><path d="M62 112h67c14 0 15-20 29-20" fill="none" stroke="#69a5ad" stroke-width="9" stroke-linecap="round"/><path d="m140 80 17 12-17 12" fill="none" stroke="#69a5ad" stroke-width="6" stroke-linejoin="round"/><circle cx="85" cy="87" r="24" fill="#edc7ad"/>',
      cpap: '<path d="M96 147c3-30 20-48 48-48s45 18 48 48" fill="#e5eee2" stroke="#648774" stroke-width="6"/><path d="M124 117h41v30h-41z" rx="12" fill="#b7d3c9" stroke="#648774" stroke-width="5"/><path d="M165 130h29c17 0 20-17 22-27" fill="none" stroke="#719384" stroke-width="6"/><rect x="201" y="66" width="37" height="34" rx="8" fill="#d8e6d9" stroke="#648774" stroke-width="5"/><path d="M210 83h20" stroke="#739d8d" stroke-width="5"/>',
      rehab: '<circle cx="133" cy="64" r="13" fill="#efc3a6"/><path d="m133 79-17 31 23 17 20-25m-43 0-20 12m44 0 23 24m-45-23-10 26" fill="none" stroke="#567b68" stroke-width="9" stroke-linecap="round"/><path d="M76 158h144" stroke="#91b09b" stroke-width="7" stroke-linecap="round"/><path d="M191 77c15-17 32-17 47-1" fill="none" stroke="#6da7ad" stroke-width="5" stroke-linecap="round"/>',
      oxygen: '<rect x="112" y="69" width="64" height="88" rx="22" fill="#dcebe4" stroke="#648774" stroke-width="6"/><rect x="128" y="53" width="32" height="19" rx="5" fill="#bdd4c7" stroke="#648774" stroke-width="5"/><path d="M144 90v30m-13-15h26" stroke="#6ca3ad" stroke-width="6" stroke-linecap="round"/><path d="M175 94c28 0 24 36 50 36" fill="none" stroke="#7fa6a0" stroke-width="5"/><path d="M224 130c15-6 18 8 8 13" fill="none" stroke="#7fa6a0" stroke-width="5"/>',
      quit: '<path d="M67 129h70v19H67z" fill="#dd8d68"/><path d="M137 129h22v19h-22z" fill="#f2d7a0"/><path d="m88 102 61 60m0-60-61 60" stroke="#bd7158" stroke-width="8" stroke-linecap="round"/><path d="M196 145c0-26 17-45 39-45-1 25-14 43-39 45Zm0 0c-18-20-36-19-50-8 12 19 28 24 50 8Z" fill="#80a77c" stroke="#5f8767" stroke-width="4"/>'
    };
    return '<svg class="guide-art guide-art-' + type + '" viewBox="0 0 280 205" role="img" aria-label="' + label + '" focusable="false"><rect x="24" y="17" width="232" height="171" rx="30" fill="#f1f5ed"/><circle cx="222" cy="52" r="16" fill="#e5eeaf" opacity=".8"/>' + (drawings[type] || drawings.breath) + '</svg>';
  }
  function lungArt(copd) {
    var id = copd ? "guide-lung-copd" : "guide-lung-healthy";
    var fill = copd ? "#d58f7e" : "#88b9a4";
    var airway = copd ? "#8e5549" : "#d5a06f";
    return '<svg class="guide-lung-art" viewBox="0 0 360 250" role="img" aria-label="رسم توضيحي ' + (copd ? "لرئتين متأثرتين بالانسداد الرئوي المزمن" : "لرئتين سليمتين") + '" focusable="false"><defs><linearGradient id="' + id + '" x1="0" x2="1" y1="0" y2="1"><stop stop-color="' + (copd ? "#edb3a0" : "#bbdcc9") + '"/><stop offset="1" stop-color="' + fill + '"/></linearGradient></defs><path d="M175 30v66c0 17-16 20-29 34-15 16-28 44-32 75-3 23 10 31 34 26 28-5 53-25 53-59V48c0-14-8-22-16-18Z" fill="url(#' + id + ')" stroke="#648774" stroke-width="4"/><path d="M185 30v66c0 17 16 20 29 34 15 16 28 44 32 75 3 23-10 31-34 26-28-5-53-25-53-59V48c0-14 8-22 16-18Z" fill="url(#' + id + ')" stroke="#648774" stroke-width="4"/><path d="M180 24v76m0 0-34 29m34-29 34 29m-34-29-1 57m-33-28-16 35m17-35 18 30m48-30 16 35m-17-35-18 30" fill="none" stroke="' + airway + '" stroke-width="' + (copd ? "10" : "7") + '" stroke-linecap="round" stroke-linejoin="round"/><path d="M156 24h48" stroke="#648774" stroke-width="12" stroke-linecap="round"/>' + (copd ? '<circle cx="128" cy="187" r="12" fill="#f1c3a9" opacity=".7"/><circle cx="235" cy="194" r="15" fill="#f1c3a9" opacity=".7"/><circle cx="222" cy="158" r="9" fill="#f1c3a9" opacity=".7"/>' : '<circle cx="120" cy="181" r="5" fill="#e1f1e6"/><circle cx="238" cy="184" r="5" fill="#e1f1e6"/>') + '</svg>';
  }
  function deviceArt(kind) {
    var body = kind === "pmdi" ? '<rect x="111" y="56" width="52" height="88" rx="10" fill="#d9e7dd" stroke="#648774" stroke-width="5"/><rect x="120" y="41" width="34" height="21" rx="5" fill="#f0d99b" stroke="#648774" stroke-width="4"/><path d="M126 144h22v20h-22z" fill="#83a497"/><path class="guide-airflow" d="M149 154h49c19 0 18-23 40-23" fill="none" stroke="#65a8b2" stroke-width="7" stroke-linecap="round"/>' : kind === "dpi" ? '<circle cx="135" cy="104" r="49" fill="#d9e7dd" stroke="#648774" stroke-width="5"/><circle cx="135" cy="104" r="30" fill="#f8f4e9" stroke="#a3b8a4" stroke-width="4"/><path d="M182 104h42" stroke="#648774" stroke-width="13" stroke-linecap="round"/><path class="guide-airflow" d="M184 104h45" fill="none" stroke="#65a8b2" stroke-width="7" stroke-linecap="round"/>' : '<rect x="96" y="65" width="74" height="88" rx="25" fill="#d9e7dd" stroke="#648774" stroke-width="5"/><circle cx="133" cy="89" r="15" fill="#f0d99b" stroke="#648774" stroke-width="4"/><path d="M170 107h54" stroke="#648774" stroke-width="12" stroke-linecap="round"/><path class="guide-airflow" d="M174 107h55" fill="none" stroke="#65a8b2" stroke-width="7" stroke-linecap="round"/>';
    return '<svg class="guide-device-art" viewBox="0 0 280 205" role="img" aria-label="رسم توضيحي لجهاز ' + (inhalers[kind].title) + '" focusable="false"><rect x="24" y="17" width="232" height="171" rx="30" fill="#f1f5ed"/><circle cx="221" cy="48" r="15" fill="#e5eeaf" opacity=".8"/>' + body + '<path d="M202 124h25" stroke="#d29a69" stroke-width="5" stroke-linecap="round"/></svg>';
  }
  function markup() {
    var symptoms = [
      ["breath", "ضيق النفس", "قد يظهر أثناء المشي أو صعود الدرج، وقد يتغيّر من شخص لآخر."],
      ["cough", "السعال المستمر", "قد يكون السعال متكرراً، وأحياناً يخرج معه بلغم."],
      ["mucus", "البلغم", "قد يلاحظ بعض الناس زيادة البلغم أو تغيّر كميته."],
      ["wheeze", "الصفير أثناء التنفس", "قد يسمع صفير أو أزيز عند مرور الهواء في مجرى ضيق."],
      ["tired", "التعب والإرهاق", "قد يجعل الجهد اليومي أصعب أو يحتاج وقتاً أطول للراحة."],
      ["stairs", "صعوبة الأنشطة اليومية", "مثل ارتداء الملابس أو الأعمال المنزلية أو الخروج." ]
    ];
    var causes = [
      ["smoking", "التدخين", "دخان التبغ يحتوي مواد تهيّج الممرات الهوائية وقد تضر الرئتين مع التعرّض الطويل."],
      ["passive", "التدخين السلبي", "استنشاق دخان الآخرين يعرّض الرئتين لمهيّجات أيضاً، حتى إن لم يكن الشخص مدخناً."],
      ["pollution", "تلوث الهواء", "قد يهيّج الهواء الملوث الممرات الهوائية، ويشمل الدخان وبعض ملوثات المنزل والبيئة."],
      ["dust", "الغبار والمواد الكيميائية", "بعض أنواع الغبار والأبخرة والمواد في بيئة العمل قد تضر الرئتين مع التعرّض المتكرر."],
      ["gene", "عوامل وراثية نادرة", "بعض الحالات الوراثية، مثل نقص بروتين ألفا-١ أنتي تريبسين، قد تزيد الاحتمال. هذا لا يعني أن المرض وراثي لدى الجميع."]
    ];
    return '<div class="resp-guide">' +
      '<nav class="guide-toc" aria-label="محاور دليل التنفس"><a href="#guide-copd">ما هو COPD؟</a><a href="#guide-symptoms">الأعراض</a><a href="#guide-causes">الأسباب</a><a href="#guide-diagnosis">التشخيص</a><a href="#guide-care">التعامل والعلاج</a></nav>' +
      '<section id="guide-copd" class="guide-section panel" aria-labelledby="guide-copd-title"><div class="guide-section-heading"><span class="guide-kicker">١ · الأساسيات</span><h2 id="guide-copd-title" class="font-display h-section">ما هو مرض COPD؟</h2><p class="muted">الانسداد الرئوي المزمن مرض طويل الأمد يجعل مرور الهواء من الرئتين أصعب. لا تظهر الأعراض نفسها عند الجميع، لكن الفهم يساعدك على طرح أسئلة أفضل على فريقك.</p></div>' +
      '<div class="grid grid-2 mt-md"><details class="guide-lung-card"><summary><span class="guide-lung-label">رئة سليمة</span>' + lungArt(false) + '<span class="guide-open-hint">اضغط لقراءة الشرح</span></summary><p class="mt-sm">في الرئة السليمة تكون الممرات الهوائية مفتوحة ومرنة، وتتمدد الأكياس الهوائية الصغيرة وتعود بسهولة، فيدخل الهواء ويخرج بسلاسة.</p></details>' +
      '<details class="guide-lung-card"><summary><span class="guide-lung-label">رئة متأثرة بـ COPD</span>' + lungArt(true) + '<span class="guide-open-hint">اضغط لقراءة الشرح</span></summary><p class="mt-sm">قد تضيق الممرات الهوائية وتفقد بعض الأكياس الهوائية مرونتها. لذلك قد يخرج الهواء ببطء ويبقى جزء منه داخل الرئتين، فيشعر الشخص بضيق النفس. الرسم للتوضيح فقط، وتأثير المرض يختلف بين الناس.</p></details></div>' +
      '<div class="soft soft-sage mt-md"><p><strong>ببساطة:</strong> عندما يصعب خروج الهواء، قد يحتاج التنفس إلى جهد أكبر، خصوصاً مع الحركة. السعال والبلغم وضيق النفس تستحق التقييم الطبي، لكنها وحدها لا تثبت وجود COPD.</p></div></section>' +
      '<section id="guide-symptoms" class="guide-section" aria-labelledby="guide-symptoms-title"><div class="guide-section-heading"><span class="guide-kicker">٢ · ما قد تلاحظه</span><h2 id="guide-symptoms-title" class="font-display h-section">أعراض ممكنة</h2><p class="muted">قد تظهر بعض هذه الأعراض أو غيرها، وقد تكون لها أسباب متعددة. الطبيب هو من يقيّمها.</p></div><div class="grid grid-3 guide-card-grid">' + symptoms.map(function (item) { return '<article class="panel guide-info-card">' + art(item[0], item[1]) + '<h3 class="font-display h-small mt-sm">' + item[1] + '</h3><p class="muted mt-xs">' + item[2] + '</p></article>'; }).join("") + '</div></section>' +
      '<section id="guide-causes" class="guide-section panel" aria-labelledby="guide-causes-title"><div class="guide-section-heading"><span class="guide-kicker">٣ · عوامل قد تؤثر</span><h2 id="guide-causes-title" class="font-display h-section">أسباب وعوامل خطر</h2><p class="muted">التعرّض للمهيّجات قد يزيد احتمال الضرر، لكنه لا يعني أن كل شخص يتعرّض لها سيصاب بالمرض.</p></div><div class="grid grid-2 mt-md">' + causes.map(function (item) { return '<details class="guide-cause-card"><summary>' + art(item[0], item[1]) + '<span><strong>' + item[1] + '</strong><small>اضغط لمعرفة التأثير</small></span></summary><p class="mt-sm">' + item[2] + '</p></details>'; }).join("") + '</div></section>' +
      '<section id="guide-diagnosis" class="guide-section panel" aria-labelledby="guide-diagnosis-title"><div class="guide-section-heading"><span class="guide-kicker">٤ · الفحص</span><h2 id="guide-diagnosis-title" class="font-display h-section">كيف يتم التشخيص؟</h2><p class="muted">قد يطلب الطبيب فحص وظائف الرئة، ومن أهمها فحص قياس التنفس (Spirometry).</p></div><div class="guide-spirometry mt-md"><div class="guide-spiro-picture">' + art("spirometry", "رسم توضيحي لفحص قياس التنفس") + '<span class="guide-spiro-air" aria-hidden="true"></span></div><div><h3 class="font-display h-small">ما هو الفحص؟</h3><p class="mt-xs">تنفّس في أنبوب متصل بجهاز يقيس كمية الهواء التي تخرجها ومدى سرعة خروجها.</p><ol class="guide-numbered mt-sm"><li>يشرح لك المختص الخطوات، وقد يضع مشبكاً لطيفاً على الأنف.</li><li>تأخذ شهيقاً، ثم تنفخ في الأنبوب بقوة وبالطريقة التي يشرحها لك.</li><li>قد يكرر الفريق القياس، وأحياناً بعد دواء يفتح الممرات الهوائية.</li></ol><p class="mt-sm">تساعد النتيجة الطبيب على تقييم مرور الهواء. يفسرها مع الأعراض والتاريخ الصحي؛ الفحص لا يُجرى ذاتياً ولا يفسر النتيجة الموقع.</p></div></div></section>' +
      '<section id="guide-care" class="guide-section" aria-labelledby="guide-care-title"><div class="guide-section-heading"><span class="guide-kicker">٥ · خيارات الرعاية</span><h2 id="guide-care-title" class="font-display h-section">كيف نتعامل مع المرض؟</h2><p class="muted">الخطة تختلف بين الأشخاص. هذه البطاقات للتثقيف، والفريق المعالج يحدد ما يناسب كل مريض.</p></div>' +
      '<article class="panel guide-inhaler-panel mt-md"><div class="guide-treatment-heading">' + art("breath", "رسم توضيحي لأجهزة الاستنشاق") + '<div><h3 class="font-display h-sub">أجهزة الاستنشاق</h3><p class="muted mt-xs">توصل الدواء إلى الرئتين، لكن طريقة الاستخدام تختلف حسب الجهاز والدواء.</p></div></div><div class="guide-device-lab mt-md"><div class="guide-device-controls" id="guide-device-controls" role="group" aria-label="اختر نوع جهاز الاستنشاق"><button type="button" class="btn-lg btn-outline is-on" data-guide-device="pmdi" aria-pressed="true">بخاخ مضغوط</button><button type="button" class="btn-lg btn-outline" data-guide-device="dpi" aria-pressed="false">مسحوق جاف</button><button type="button" class="btn-lg btn-outline" data-guide-device="mist" aria-pressed="false">رذاذ ناعم</button></div><div class="guide-device-demo" id="guide-device-demo" aria-live="polite" aria-atomic="true"></div></div><p class="small muted mt-md">الرسوم والخطوات عامة وليست محاكاة لإتقان الاستخدام. الأجهزة تختلف؛ اطلب من الصيدلي أو أخصائي التنفس أن يريك جهازك نفسه. لا تغيّر الدواء أو الجرعة من نفسك.</p></article>' +
      '<div class="grid grid-2 mt-md">' +
      '<article class="panel guide-treatment-card"><div class="guide-treatment-heading">' + art("cpap", "رسم توضيحي لقناع CPAP") + '<div><h3 class="font-display h-small">جهاز CPAP</h3><p class="muted mt-xs">يحافظ على مجرى الهواء العلوي مفتوحاً بضغط هواء لطيف عبر قناع أثناء النوم.</p></div></div><details class="guide-more mt-sm"><summary>متى قد يُستخدم؟</summary><p class="mt-xs">قد يصفه الطبيب لحالات مصاحبة مثل انقطاع النفس الانسدادي أثناء النوم. ليس علاجاً أساسياً لكل مرضى COPD، ولا تبدأ استخدامه دون تقييم مختص.</p></details></article>' +
      '<article class="panel guide-treatment-card"><div class="guide-treatment-heading">' + art("rehab", "رسم توضيحي للتأهيل الرئوي") + '<div><h3 class="font-display h-small">التأهيل الرئوي</h3><p class="muted mt-xs">برنامج بإشراف مختصين يجمع التثقيف والحركة والمهارات التي تساعد في الأنشطة اليومية.</p></div></div><div class="btn-row mt-sm"><a class="btn-lg btn-outline" href="#/journey/pulmonary-rehab">ما هو التأهيل الرئوي؟</a><a class="btn-lg btn-primary" href="#/breathing">مختبر التنفس</a></div></article>' +
      '<article class="panel guide-treatment-card"><div class="guide-treatment-heading">' + art("oxygen", "رسم توضيحي لجهاز الأكسجين") + '<div><h3 class="font-display h-small">العلاج بالأكسجين</h3><p class="muted mt-xs">يوفر أكسجيناً إضافياً لبعض الأشخاص عندما تظهر الفحوص أن مستواه في الدم منخفض.</p></div></div><details class="guide-more mt-sm"><summary>هل يحتاجه كل مريض COPD؟</summary><p class="mt-xs">لا. يحدد الفريق الحاجة إليه بناءً على فحوص وتقييم طبي. استخدم الأكسجين ومعدل التدفق كما وصفهما الفريق فقط، وأبعده عن التدخين واللهب.</p></details></article>' +
      '<article class="panel guide-treatment-card"><div class="guide-treatment-heading">' + art("quit", "رسم توضيحي للإقلاع عن التدخين") + '<div><h3 class="font-display h-small">الإقلاع عن التدخين</h3><p class="muted mt-xs">التوقف عن دخان التبغ يقلل التعرّض لمهيّجات الرئة؛ وطلب الدعم من الفريق خطوة مفيدة.</p></div></div><p class="small muted mt-sm">إذا كنت تدخن، اسأل فريقك عن وسائل الدعم المناسبة لك. تجنب التدخين حول المريض أيضاً.</p></article>' +
      '</div></section>' +
      '<section class="guide-disclaimer mt-lg" aria-label="تنويه"><strong>تذكير:</strong> هذا الدليل يشرح معلومات عامة ولا يشخّص المرض ولا يختار العلاج. ناقش الأعراض والنتائج والأدوية مع الفريق المعالج.</section>' +
      '<section class="guide-sources mt-lg" aria-labelledby="guide-sources-title"><h2 id="guide-sources-title" class="font-display h-small">مصادر للمزيد</h2><ul class="guide-source-list mt-sm"><li><a class="text-link" href="https://www.nhlbi.nih.gov/sites/default/files/publications/A-QuickGuide-on-COPD-2022_0.pdf" target="_blank" rel="noopener noreferrer">دليل COPD المبسط من المعهد القومي للقلب والرئة والدم</a></li><li><a class="text-link" href="https://www.nhlbi.nih.gov/health/lung-tests" target="_blank" rel="noopener noreferrer">شرح اختبارات الرئة وقياس التنفس من NHLBI</a></li><li><a class="text-link" href="https://www.nhlbi.nih.gov/health/copd/treatment" target="_blank" rel="noopener noreferrer">خيارات العلاج والتأهيل والأكسجين من NHLBI</a></li><li><a class="text-link" href="https://www.lung.org/lung-health-diseases/lung-disease-lookup/copd/treating" target="_blank" rel="noopener noreferrer">خيارات رعاية COPD وCPAP من جمعية الرئة الأمريكية</a></li><li><a class="text-link" href="https://goldcopd.org/spirometry-quick-guide/" target="_blank" rel="noopener noreferrer">دليل قياس التنفس من GOLD</a></li></ul></section>' +
      '</div>';
  }

  function mount(root) {
    var controls = root.querySelector("#guide-device-controls");
    var demo = root.querySelector("#guide-device-demo");
    function showDevice(kind) {
      var item = inhalers[kind] || inhalers.pmdi;
      controls.querySelectorAll("[data-guide-device]").forEach(function (button) {
        var selected = button.getAttribute("data-guide-device") === kind;
        button.classList.toggle("is-on", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
      demo.innerHTML = '<div class="guide-device-visual" data-device="' + kind + '">' + deviceArt(kind) + '</div><div><h4 class="font-display h-small">' + item.title + '</h4><ol class="guide-numbered mt-sm">' + item.steps.map(function (step) { return '<li>' + step + '</li>'; }).join("") + '</ol></div>';
    }
    controls.addEventListener("click", function (event) {
      var button = event.target.closest("[data-guide-device]");
      if (button) showDevice(button.getAttribute("data-guide-device"));
    });
    showDevice("pmdi");
  }

  window.KN_RESPIRATORY_GUIDE = { markup: markup, mount: mount };
})();
