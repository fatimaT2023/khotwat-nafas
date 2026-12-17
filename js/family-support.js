/* =====================================================================
   خطوة نفس — أدوات عملية للعائلة ومقدّمي الرعاية
   ===================================================================== */
(function () {
  "use strict";
  var K = window.KN_CONTENT;
  var S = window.KN_STORE;
  var PLAN_KEY = "khotwat-nafas:family-agreement:v1";

  function esc(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function goalName(id, otherText) {
    var goal = K.getGoal(id);
    if (!goal) return "";
    return id === "other" && otherText ? otherText : goal.title;
  }
  function goalOptions(selected) {
    return '<option value="">اختيار هدف لعرض أفكار مساعدة</option>' + K.GOALS.map(function (goal) {
      return '<option value="' + esc(goal.id) + '"' + (goal.id === selected ? " selected" : "") + '>' + esc(goal.id === "other" && S.data.otherGoalText ? S.data.otherGoalText : goal.title) + '</option>';
    }).join("");
  }
  function goalGuidance(id, otherText) {
    var title = goalName(id, otherText);
    if (!id || !title) return '<div class="family-guidance-empty"><p class="strong">لا يوجد هدف شخصي مسجّل بعد.</p><p class="muted mt-xs">اسأل الشخص الذي تحبه: ما الشيء الذي يهمك أن نعمل عليه معاً؟ ثم ساعده على تسجيل هدفه إذا رغب.</p><a class="btn-lg btn-outline mt-sm" href="#/goal">اختيار هدف معاً</a></div>';
    var messages = {
      "match": ["استمع إلى سبب أهمية المباراة له.", "خططوا معاً للتنقل والمقاعد وفترات الراحة التي يفضّلها.", "ساعده على تجهيز أسئلته للفريق المعالج حول الحضور والسفر إن وُجد.", "اسأله: كيف تحب أن أساعدك؟ شجّعه من دون وعد بأن تحقيق الهدف مضمون."],
      "grandchildren-play": ["اسأله وأحفاده عن النشاط الذي يحبونه.", "اختاروا معاً طريقة مشاركة تناسب تفضيلاته وخطته، وناقشوا الأسئلة الطبية مع الفريق.", "وفّروا مكاناً للراحة، واشرحوا للأحفاد أن جدّهم قد يحتاج استراحة.", "لا تجعلوه يشعر أنه عبء؛ اتركوا له دوراً في اختيار النشاط وطريقة المساعدة."],
      "family-outing": ["شاركه اختيار المكان والوقت.", "فكروا معاً في سهولة الوصول والمقاعد والراحة.", "تجنبوا الاستعجال ووزعوا المهام بطريقة لا ترهقه.", "اسألوه عن المساعدة التي يفضّلها قبل الخروج."],
      "visit-friends": ["اسأله من يودّ أن يزور أو يتواصل معه.", "خططوا معاً لوقت وطريقة مشاركة تناسبه.", "اتفقوا على المساندة والراحة التي يفضّلها.", "يمكن أن تكون الخطوة الأولى رسالة أو مكالمة إذا لم يرغب بالخروج الآن."],
      "park-walk": ["اسأله ما الذي يجذبه في هذه النزهة.", "شاركه اختيار المكان والوقت وترتيبات الوصول والجلوس.", "ساعده على تجهيز الأسئلة لفريقه حول الحركة المناسبة له.", "اترك له قرار المشاركة، ولا تضغط عليه ليكمل نشاطاً."],
      "independence": ["اسأله أي مهمة يومية يريد أن يقوم بها بنفسه.", "اتفقا على نوع المساعدة التي يريدها، بدلاً من إنجاز المهمة عنه تلقائياً.", "رتبوا الأدوات أو الوقت بما يسهّل خطوته.", "إذا كان النشاط يحتاج تقييماً، ساعده على سؤال الفريق المعالج."],
      "other": ["اسأله لماذا هذا الهدف مهم بالنسبة له.", "اطلب منه تحديد جزء صغير يرغب أن يبدأ به.", "ناقشوا أي أسئلة صحية مع الفريق المعالج.", "لا تضعوا هدفاً بدلاً عنه؛ هو يختار الخطوة والدعم الذي يفضّله."]
    };
    var list = messages[id] || messages.other;
    return '<div class="family-goal-current"><span class="small strong">الهدف المعروض</span><h3 class="font-display h-small mt-xs">' + esc(title) + '</h3></div><h4 class="font-display h-small mt-md">كيف أساعده في تحقيق هدفه؟</h4><ul class="disc mt-xs">' + list.map(function (item) { return '<li>' + esc(item) + '</li>'; }).join("") + '</ul><p class="small muted mt-sm">هذه أفكار للتعاون وليست خطة علاج أو وعداً بإمكانية تنفيذ النشاط.</p>';
  }
  var situations = [
    { id: "breathless", title: "عندما يشعر بضيق النفس", prompt: "كيف أتصرف في تلك اللحظة؟", options: [
      ["support", "أمنحه وقتاً ليهدأ، وأسأله كيف أساعده، وأتبع معه خطة الأعراض التي اتفق عليها مع الفريق."],
      ["pressure", "أطلب منه أن يكمل النشاط حتى لا يتوقف."],
      ["medication", "أغيّر له جرعة الدواء أو الأكسجين من نفسي."]
    ] },
    { id: "outing", title: "عندما يرفض الخروج من المنزل", prompt: "كيف أفتح الحديث؟", options: [
      ["listen", "أسأله ما الذي يقلقه، أستمع دون ضغط، ثم نناقش خيارات خروج تناسب احتياجاته."],
      ["pressure", "أضغط عليه وأقول له إنه يبالغ أو يتكاسل."],
      ["cancel", "أقرر أن نلغي كل الخروجات عنه من الآن." ]
    ] },
    { id: "fatigue", title: "عندما يتعب أثناء نشاط يومي", prompt: "كيف أحافظ على استقلاليته؟", options: [
      ["ask", "أسأله إن كان يريد مساعدة، وأقترح تقسيم المهمة وإتاحة وقت للراحة."],
      ["takeover", "أنجز المهمة كلها بدلاً عنه تلقائياً."],
      ["push", "أحثه على الإسراع حتى ننتهي." ]
    ] },
    { id: "discouraged", title: "عندما يشعر بالإحباط", prompt: "ما الرد الذي قد يشعره بأنه مسموع؟", options: [
      ["validate", "أستمع دون مقاطعة، وأعترف أن التجربة قد تكون صعبة، وأسأله ما الدعم الذي يفضّله."],
      ["dismiss", "أقول له: أنت تبالغ أو لا تفكر بالموضوع."],
      ["solve", "أبدأ بإعطائه حلولاً قبل أن أعرف ما الذي يحتاجه." ]
    ] }
  ];
  var feedback = {
    support: "هذا التصرف يتيح له الوقت والاختيار، ويربط المساعدة بالخطة التي وضعها فريقه. إذا كانت الأعراض شديدة أو غير معتادة، ساعده على طلب المساعدة وفق خطة الطوارئ.",
    pressure: "الأفضل عدم إجباره على مواصلة النشاط. أوقفوا الضغط، واسألوه عمّا يحتاجه واتبعوا خطة التعامل مع الأعراض.",
    medication: "لا تغيّر الدواء أو الأكسجين من نفسك. اتبعوا الخطة المكتوبة واسألوا الفريق المعالج عن أي تعديل.",
    listen: "الاستماع لما يقلقه ثم التخطيط معه يحفظ قراره ويجعل الخيارات أقرب لاحتياجاته.",
    cancel: "بدلاً من اتخاذ القرار عنه، اسأله ما الذي يجعل الخروج صعباً، واترك له اختيار المشاركة أو التأجيل.",
    ask: "السؤال قبل المساعدة، وتقسيم المهمة، وإتاحة الراحة يدعم استقلاليته. تفاصيل النشاط تبقى ضمن توجيه فريقه.",
    takeover: "قد تقلل المساعدة التلقائية من شعوره بالاستقلال. اسأله أولاً إن كان يريد المساعدة وما الذي يفضله.",
    push: "التعب ليس وقتاً للضغط أو الاستعجال. أعطه وقتاً واسأله ما إذا كان يريد التوقف أو الراحة.",
    validate: "الاستماع والاعتراف بالمشاعر وتركه يحدد ما يحتاجه يمنحه دعماً من دون لوم.",
    dismiss: "هذه العبارة قد تجعله يشعر أن تجربته غير مفهومة. جرّب الاستماع والسؤال بدلاً من التقليل من مشاعره.",
    solve: "قبل تقديم النصيحة، اسأله إن كان يريد أن تستمع فقط أم أن تفكر معه في خيارات."
  };

  function markup() {
    var selected = S.data.goalId || "";
    var current = goalName(S.data.goalId, S.data.otherGoalText);
    var scenarioHtml = situations.map(function (scenario) {
      return '<details class="panel family-situation"' + (scenario.id === "breathless" ? " open" : "") + '><summary class="family-situation-summary"><span><strong class="font-display h-small">' + scenario.title + '</strong><span class="muted family-situation-prompt">' + scenario.prompt + '</span></span><span class="family-accordion-mark" aria-hidden="true">＋</span></summary><div class="family-situation-content"><div class="family-choice-list">' + scenario.options.map(function (option) {
        return '<button type="button" class="family-choice" data-family-choice="' + scenario.id + '" data-family-feedback="' + option[0] + '">' + option[1] + '</button>';
      }).join("") + '</div><p class="family-feedback mt-sm" data-family-feedback-box="' + scenario.id + '" role="status" aria-live="polite" hidden></p></div></details>';
    }).join("");
    return '<div class="family-support-page" id="family-support">' +
      '<section class="family-welcome panel-sage" aria-label="دعم العائلة"><img class="family-welcome-photo" src="assets/journey-photos/family-participation.jpg" alt="رجل كبير في السن مع عائلته في جلسة دافئة، والشخصية نفسها التي تظهر في بقية صفحات الموقع"><div class="family-welcome-copy"><p class="eyebrow">للعائلة ومقدّمي الرعاية</p><blockquote>«وجودك بجانب شخص تحبه قد يصنع فرقاً كبيراً في رحلته. أحياناً أفضل مساعدة ليست أن تقوم بكل شيء بدلاً عنه، بل أن تساعده ليقوم بما يستطيع، وبالطريقة التي تناسبه».</blockquote><p class="family-welcome-caption">استمعوا إليه، وساندوه بالطريقة التي يختارها.</p></div></section>' +
      '<section class="family-section" aria-labelledby="family-scenarios-title"><div class="family-heading"><span class="guide-kicker">تعلّم بالمواقف</span><h2 id="family-scenarios-title" class="font-display h-section">اعرف كيف تساعده</h2><p class="muted">اختر التصرف الذي تراه مناسباً، ثم اقرأ الملاحظة. هذا نشاط للتعلّم وليس اختباراً للعائلة أو تقييماً لها.</p></div><div class="grid grid-2 mt-md">' + scenarioHtml + '</div></section>' +
      '<section class="panel family-goal-panel" aria-labelledby="family-goal-title"><div class="family-heading"><span class="guide-kicker">هدفه الشخصي</span><h2 id="family-goal-title" class="font-display h-section">كيف أسانده في حلمه؟</h2><p class="muted">تعرض الصفحة هدفه المسجل، ويمكنك اختيار هدف آخر لاستكشاف أفكار مختلفة من دون تغيير هدفه في الموقع.</p></div>' +
      '<div class="family-recorded-goal soft soft-sage mt-md"><span class="small strong">الهدف الذي اختاره المريض</span><p class="lead mt-xs" id="family-recorded-goal">' + (current ? esc(current) : 'لم يسجّل هدفاً بعد؛ اسأله عمّا يهمه قبل اختيار هدف نيابةً عنه.') + '</p></div>' +
      '<div class="mt-md"><label for="family-goal-preview" class="strong">استكشف إرشادات لهدف</label><select id="family-goal-preview" class="text-input mt-xs">' + goalOptions(selected) + '</select></div>' +
      '<div id="family-goal-guidance" class="family-guidance mt-md" aria-live="polite">' + goalGuidance(selected, S.data.otherGoalText) + '</div>' +
      '<p class="small muted mt-sm">' + (current ? 'اختيار هدف آخر هنا يغيّر العرض فقط، ولا يغيّر الهدف الشخصي المحفوظ للمريض.' : 'اختيار هدف هنا للاستكشاف فقط. لا يصبح هدفاً للمريض إلا إذا اختاره بنفسه من صفحة هدفي.') + ' <a class="text-link" href="#/goal">إدارة الهدف الشخصي</a></p></section>' +
      '<section class="panel family-agreement-panel" aria-labelledby="family-agreement-title"><div class="family-heading"><span class="guide-kicker">خطوة نتفق عليها</span><h2 id="family-agreement-title" class="font-display h-section">نشاط: اتفقنا على خطوة</h2><p class="muted">يشارك المريض في تحديد المساعدة. لا تتخذوا القرار عنه؛ اسألوه أولاً ما الذي يفضله.</p></div>' +
      '<details class="family-agreement-details mt-md"><summary class="family-agreement-summary"><span class="family-accordion-mark" aria-hidden="true">＋</span><span><strong>ابدؤوا اتفاقاً بسيطاً</strong><span class="small muted">حقول اختيارية لحفظ الخطوة التي اخترتماها معاً</span></span></summary><form id="family-agreement-form" class="mt-md" novalidate><div class="grid grid-2">' +
      '<div><label for="family-plan-activity" class="strong">ما النشاط أو الهدف الذي تريدان العمل عليه؟</label><input id="family-plan-activity" name="planActivity" class="text-input mt-xs" maxlength="120"' + (current ? ' value="' + esc(current) + '"' : '') + ' placeholder="مثال: نزهة قصيرة مع العائلة"></div>' +
      '<div><label for="family-plan-help" class="strong">كيف يمكنني مساعدته؟</label><input id="family-plan-help" name="planHelp" class="text-input mt-xs" maxlength="180" placeholder="مثال: أساعد في ترتيب المواصلات"></div>' +
      '<div><label for="family-plan-preferred" class="strong">ما نوع المساعدة التي يفضّلها هو؟</label><input id="family-plan-preferred" name="planPreferred" class="text-input mt-xs" maxlength="180" placeholder="اسأله واكتب ما اختاره"></div>' +
      '<div><label for="family-plan-step" class="strong">ما الخطوة الصغيرة التي اتفقتما عليها؟</label><input id="family-plan-step" name="planStep" class="text-input mt-xs" maxlength="180" placeholder="خطوة واحدة يختارها المريض والعائلة"></div></div>' +
      '<label class="family-check mt-md"><input id="family-plan-done" name="planDone" type="checkbox"><span>نفّذنا الخطوة التي اتفقنا عليها</span></label>' +
      '<label for="family-plan-note" class="strong mt-md block">ملاحظة قصيرة</label><textarea id="family-plan-note" name="planNote" class="text-input family-note mt-xs" maxlength="300" placeholder="ما الذي ساعد؟ وما الذي تودان تعديله؟"></textarea>' +
      '<div class="btn-row mt-md"><button type="submit" class="btn-lg btn-primary">احفظ الاتفاق على هذا الجهاز</button><button type="button" id="family-plan-delete" class="btn-lg btn-danger-outline" hidden>احذف الاتفاق المحفوظ</button></div><p id="family-plan-status" role="status" aria-live="polite" class="small mt-sm"></p>' +
      '<p class="small muted mt-xs">الاتفاق والملاحظة يحفظان في هذا المتصفح فقط. تجنب كتابة معلومات صحية حساسة على جهاز مشترك.</p></form></details></section>' +
      '<section class="family-contact-note"><h2 class="font-display h-small">متى أطلب مساعدة؟</h2><p class="mt-xs">إذا ظهرت أعراض شديدة أو غير معتادة، ساعده على اتباع خطة الطوارئ وطلب المساعدة العاجلة. لا تغيّر الدواء أو الأكسجين من نفسك. عند صعوبة مستمرة في الدعم، استشروا الفريق المعالج.</p></section>' +
      '<p class="family-closing">أنت لست مطالباً بأن تقوم بكل شيء عنه. أحياناً دعمك الحقيقي أن تستمع، وتفهم، وتشجعه على الخطوة التي اختارها بنفسه.</p>' +
      '<p class="small muted">للمريض مساحة مستقلة في <a class="text-link" href="#/mental-support">قسم الدعم النفسي</a>، يختار فيها ما يريد مشاركته.</p>' +
      '<p class="small muted"><a class="text-link" href="https://www.nhlbi.nih.gov/education/copd-learn-more-breathe-better/copd-caregivers-toolkit/caring-someone-COPD" target="_blank" rel="noopener noreferrer">مورد NHLBI للعائلة ومقدّمي الرعاية</a></p>' +
      '</div>';
  }

  function readPlan() {
    try {
      var value = JSON.parse(localStorage.getItem(PLAN_KEY) || "null");
      return value && typeof value === "object" ? value : null;
    } catch (e) { return null; }
  }
  function mount(root) {
    var page = root.querySelector("#family-support");
    var preview = page.querySelector("#family-goal-preview");
    var guidance = page.querySelector("#family-goal-guidance");
    var form = page.querySelector("#family-agreement-form");
    var status = page.querySelector("#family-plan-status");
    var remove = page.querySelector("#family-plan-delete");
    var initialGoal = goalName(S.data.goalId, S.data.otherGoalText);
    preview.addEventListener("change", function () {
      guidance.innerHTML = goalGuidance(preview.value, S.data.otherGoalText);
      var activityField = form.elements.planActivity;
      if (!activityField.value.trim() || activityField.value === initialGoal) activityField.value = goalName(preview.value, S.data.otherGoalText);
    });
    page.addEventListener("click", function (event) {
      var choice = event.target.closest("[data-family-choice]");
      if (!choice) return;
      var box = page.querySelector('[data-family-feedback-box="' + choice.getAttribute("data-family-choice") + '"]');
      box.textContent = feedback[choice.getAttribute("data-family-feedback")] || "فكّروا معاً في طريقة تحفظ اختياره واستقلاليته.";
      box.hidden = false;
      page.querySelectorAll('[data-family-choice="' + choice.getAttribute("data-family-choice") + '"]').forEach(function (button) {
        button.classList.toggle("is-selected", button === choice);
        button.setAttribute("aria-pressed", String(button === choice));
      });
    });
    var saved = readPlan();
    if (saved) {
      form.elements.planActivity.value = saved.activity || "";
      form.elements.planHelp.value = saved.help || "";
      form.elements.planPreferred.value = saved.preferred || "";
      form.elements.planStep.value = saved.step || "";
      form.elements.planDone.checked = saved.done === true;
      form.elements.planNote.value = saved.note || "";
      remove.hidden = false;
      status.textContent = "عُرض آخر اتفاق محفوظ على هذا الجهاز.";
    }
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var plan = {
        activity: form.elements.planActivity.value.trim().slice(0, 120),
        help: form.elements.planHelp.value.trim().slice(0, 180),
        preferred: form.elements.planPreferred.value.trim().slice(0, 180),
        step: form.elements.planStep.value.trim().slice(0, 180),
        done: form.elements.planDone.checked,
        note: form.elements.planNote.value.trim().slice(0, 300)
      };
      if (!plan.activity || !plan.step) { status.textContent = "اكتبوا النشاط والخطوة التي اتفقتما عليها قبل الحفظ."; return; }
      try { localStorage.setItem(PLAN_KEY, JSON.stringify(plan)); remove.hidden = false; status.textContent = "تم حفظ الاتفاق على هذا الجهاز."; }
      catch (e) { status.textContent = "تعذّر الحفظ. يمكنكم تدوين الخطوة خارج الموقع."; }
    });
    remove.addEventListener("click", function () {
      try { localStorage.removeItem(PLAN_KEY); form.reset(); remove.hidden = true; status.textContent = "حُذف الاتفاق المحفوظ من هذا الجهاز."; }
      catch (e) { status.textContent = "تعذّر حذف الاتفاق من هذا المتصفح."; }
    });
  }

  window.KN_FAMILY_SUPPORT = { markup: markup, mount: mount };
})();
