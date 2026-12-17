/* =====================================================================
   خطوة نفس — مساحة نفسية تفاعلية موجهة للمريض
   لا تحفظ اختيار الشعور ولا تُجري فحصاً أو تشخيصاً.
   ===================================================================== */
(function () {
  "use strict";
  var K = window.KN_CONTENT;
  var S = window.KN_STORE;

  function esc(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function myGoal() {
    var goal = S.data.goalId ? K.getGoal(S.data.goalId) : null;
    if (!goal) return null;
    return { id: goal.id, title: goal.id === "other" && S.data.otherGoalText ? S.data.otherGoalText : goal.title, description: goal.description };
  }
  function goalSupport(goal) {
    if (!goal) return '<div class="soft soft-sky"><h3 class="font-display h-small">لم تسجّل هدفاً بعد</h3><p class="mt-xs">اختيار هدف خطوة تساعدنا نربط المحتوى بما يهمك، لكنك لست مطالباً أن تختار هدفاً الآن.</p><a class="btn-lg btn-outline mt-sm" href="#/goal">استكشف أهدافك</a></div>';
    var prompts = {
      "match": ["ما الجزء الذي يهمك أكثر: التحضير، الوصول، أو مشاركة شخص تثق به؟", "اكتب سؤالاً واحداً تريد مناقشته مع فريقك عن الاستعداد للحضور."],
      "grandchildren-play": ["ما النشاط الذي تحب أن تشاركه مع أحفادك؟", "اختر فكرة واحدة وتحدث مع عائلتك وفريقك عن الطريقة المناسبة لك."],
      "family-outing": ["ما التفصيل الذي يجعل الخروج أقرب لراحتك؟", "اختر المكان أو الوقت الذي تود مناقشته مع عائلتك."],
      "visit-friends": ["من الشخص الذي تود أن تتواصل معه؟", "قد تكون البداية رسالة أو مكالمة تختارها أنت."],
      "park-walk": ["ما الذي تحب أن تراه أو تفعله في الحديقة؟", "ناقش ملاءمة النشاط وطريقته مع فريقك؛ لا يلزمك البدء قبل أخذ توجيههم."],
      "independence": ["ما المهمة التي يهمك أن تقوم بها بنفسك؟", "اكتب سؤالاً لفريقك عن أي مساعدة أو تهيئة قد تفيدك."],
      "other": ["ما الخطوة الصغيرة التي تقرّبك من هذا الهدف؟", "إن كان الهدف يتضمن نشاطاً بدنياً، ناقش تفاصيله مع فريقك قبل البدء."]
    };
    var lines = prompts[goal.id] || prompts.other;
    return '<div class="mental-goal-card"><span class="small strong primary-fg">هدفك المسجّل</span><h3 class="font-display h-sub mt-xs">' + esc(goal.title) + '</h3><p class="muted mt-xs">' + esc(goal.description || "هدف اخترته لأنّه مهم لك.") + '</p><div class="mental-goal-prompt mt-md"><p class="strong">' + esc(lines[0]) + '</p><p class="mt-xs">' + esc(lines[1]) + '</p></div><div class="btn-row mt-md"><a class="btn-lg btn-outline" href="#/goal">تعديل هدفي</a><a class="btn-lg btn-outline" href="#/journey/anxiety">درس القلق وضيق النفس</a></div></div>';
  }
  function markup() {
    var goal = myGoal();
    return '<div class="mental-support-page" id="mental-support-page">' +
      '<section class="mental-welcome panel-sage"><p class="eyebrow">هذه المساحة إلك</p><h2 class="font-display h-sub">ما في طريقة واحدة لازم تحس فيها</h2><p class="mt-xs">القلق أو الإحباط أو الخوف قد تظهر خلال التعايش مع مرض مزمن. اختر ما يناسبك الآن، أو تجاوز النشاط. هذا ليس اختباراً ولا تشخيصاً.</p></section>' +
      '<section class="mental-section panel" aria-labelledby="mental-check-title"><div class="mental-heading"><span class="guide-kicker">وقفة قصيرة</span><h2 id="mental-check-title" class="font-display h-section">كيف تشعر الآن؟</h2><p class="muted">اختر أقرب وصف لك. اختيارك مؤقت ولا يُحفظ.</p></div><div class="mental-feelings mt-md" role="group" aria-label="اختر شعوراً إن رغبت"><button type="button" class="btn-lg btn-outline" data-mental-feeling="worried" aria-pressed="false">قلق أو توتر</button><button type="button" class="btn-lg btn-outline" data-mental-feeling="low" aria-pressed="false">إحباط أو ثقل</button><button type="button" class="btn-lg btn-outline" data-mental-feeling="hesitant" aria-pressed="false">تردد أو خوف</button><button type="button" class="btn-lg btn-outline" data-mental-feeling="okay" aria-pressed="false">مرتاح الآن</button></div><div id="mental-feeling-response" class="mental-response mt-md" role="status" aria-live="polite" hidden></div></section>' +
      '<section class="mental-section panel" aria-labelledby="mental-ground-title"><div class="mental-heading"><span class="guide-kicker">نشاط اختياري</span><h2 id="mental-ground-title" class="font-display h-section">ارجع للحظة الحالية</h2><p class="muted">خطوات ملاحظة بسيطة. لا تحتاج إلى أخذ نفس عميق أو حبس النفس. يمكنك التوقف أو التخطي في أي وقت.</p></div><div class="mental-ground-card mt-md"><p class="small strong primary-fg" id="mental-ground-count">الخطوة ١ من ٤</p><p class="lead mt-xs" id="mental-ground-step" aria-live="polite">اجلس بطريقة مريحة إن أمكن، ولاحظ تماس قدميك مع الأرض أو دعم الكرسي.</p><div class="btn-row mt-md"><button type="button" class="btn-lg btn-outline" id="mental-ground-back" disabled>السابقة</button><button type="button" class="btn-lg btn-primary" id="mental-ground-next">الخطوة التالية</button><button type="button" class="btn-lg btn-outline" id="mental-ground-reset">ابدأ من جديد</button></div></div></section>' +
      '<section class="mental-section panel" aria-labelledby="mental-goal-title"><div class="mental-heading"><span class="guide-kicker">خطوتك على مقاسك</span><h2 id="mental-goal-title" class="font-display h-section">خطوة قريبة من هدفك</h2><p class="muted">المحتوى يتغير حسب الهدف الذي اخترته. هدفك اتجاه تحبه، وليس امتحاناً عليك إنجازه.</p></div><div class="mt-md" id="mental-goal-content">' + goalSupport(goal) + '</div></section>' +
      '<section class="mental-help-grid"><article class="soft soft-sage"><h2 class="font-display h-small">متى أطلب دعماً مختصاً؟</h2><p class="mt-xs">إذا استمر القلق أو الحزن، أو أثّر على نومك أو يومك أو علاقاتك، احكِ مع طبيبك أو مختص صحة نفسية. يمكنك تجهيز ما تود قوله في <a class="text-link" href="#/journey/anxiety">درس القلق وضيق النفس</a>.</p></article><article class="soft soft-sand"><h2 class="font-display h-small">إذا احتجت مساعدة عاجلة</h2><p class="mt-xs">إذا شعرت أنك قد تؤذي نفسك أو أنك غير آمن الآن، أخبر شخصاً تثق به واطلب المساعدة العاجلة من خدمات الطوارئ المحلية أو فريقك الطبي.</p><p class="small mt-sm"><strong>وضيق النفس الشديد أو غير المعتاد:</strong> لا تفترض أنه قلق فقط؛ اتبع خطة الطوارئ واطلب الرعاية الطبية.</p></article></section>' +
      '<p class="small muted">محتوى تثقيفي لا يشخّص القلق أو الاكتئاب ولا يحل محل الرعاية النفسية. يمكنك مشاركة ما تريده فقط مع من تثق بهم.</p>' +
      '<section class="mental-sources mt-md" aria-label="مصادر"><a class="text-link" href="https://www.nhlbi.nih.gov/health/copd/living-with" target="_blank" rel="noopener noreferrer">الصحة النفسية والتعايش مع COPD — NHLBI</a><span aria-hidden="true"> · </span><a class="text-link" href="https://www.lung.org/lung-health-diseases/lung-disease-lookup/copd/living-with-copd/coping-with-emotions" target="_blank" rel="noopener noreferrer">الصحة العاطفية مع COPD — جمعية الرئة الأمريكية</a></section>' +
      '</div>';
  }
  function mount(root) {
    var page = root.querySelector("#mental-support-page");
    var responses = {
      worried: "من المفهوم أن يجيء القلق أحياناً. جرّب ملاحظة ما حولك خطوة خطوة، أو اختر شخصاً تثق به لتخبره بما تحتاجه الآن.",
      low: "لا يلزمك حل كل شيء الآن. يمكنك اختيار خطوة صغيرة تخص هدفك أو تأجيلها، وقيمتك لا تعتمد على إنجاز الهدف.",
      hesitant: "التردد لا يعني أنك فشلت. اسأل نفسك ما المعلومة أو المساندة التي قد تجعل الخطوة أوضح، وناقش الأسئلة الصحية مع فريقك.",
      okay: "من الجميل أن تلاحظ لحظة هادئة. ما الشيء الذي ساعدك على الشعور بهذا الارتياح؟ يمكنك الاحتفاظ به لنفسك أو مشاركته إذا رغبت."
    };
    var feelings = page.querySelectorAll("[data-mental-feeling]");
    var response = page.querySelector("#mental-feeling-response");
    feelings.forEach(function (button) {
      button.addEventListener("click", function () {
        feelings.forEach(function (item) {
          var selected = item === button;
          item.classList.toggle("is-on", selected);
          item.setAttribute("aria-pressed", String(selected));
        });
        response.textContent = responses[button.getAttribute("data-mental-feeling")];
        response.hidden = false;
      });
    });
    var steps = [
      "اجلس بطريقة مريحة إن أمكن، ولاحظ تماس قدميك مع الأرض أو دعم الكرسي.",
      "انظر حولك وسمّ ثلاثة أشياء تراها، بصوت منخفض أو في نفسك.",
      "لاحظ صوتين حولك، من دون أن تضطر إلى تغيير طريقة تنفسك.",
      "اسأل نفسك: ما الشيء الصغير الذي أحتاجه الآن؟ يمكن أن يكون راحة أو تواصلاً مع شخص تثق به."
    ];
    var index = 0;
    var step = page.querySelector("#mental-ground-step");
    var count = page.querySelector("#mental-ground-count");
    var back = page.querySelector("#mental-ground-back");
    var next = page.querySelector("#mental-ground-next");
    function showStep() {
      step.textContent = steps[index];
      count.textContent = "الخطوة " + new Intl.NumberFormat("ar-JO").format(index + 1) + " من " + new Intl.NumberFormat("ar-JO").format(steps.length);
      back.disabled = index === 0;
      next.disabled = index === steps.length - 1;
    }
    back.addEventListener("click", function () { if (index > 0) { index -= 1; showStep(); } });
    next.addEventListener("click", function () { if (index < steps.length - 1) { index += 1; showStep(); } });
    page.querySelector("#mental-ground-reset").addEventListener("click", function () { index = 0; showStep(); });
  }

  window.KN_MENTAL_SUPPORT = { markup: markup, mount: mount };
})();
