(function () {
  "use strict";
  const key = "khotwat-nafas:cat:v1";
  const official = "https://www.catestonline.org/patient-site-test-page-arabic-egypt.html";
  const guide = "https://www.catestonline.org/content/dam/global/catestonline/documents/CAT_HCP%20User%20Guide.pdf";
  const domains = [
    ["السعال", "copd-intro", "ابدأ بفهم الأعراض وجهّز أسئلتك للفريق المعالج."],
    ["البلغم", "copd-intro", "راجع تعريف المرض ودوّن ما تود سؤاله عن تغيّر الأعراض."],
    ["انزعاج الصدر", "breathing-awareness", "تعرّف على موضوع التنفّس وما تناقشه مع الفريق المعالج."],
    ["ضيق النفس عند صعود الدرج أو المرتفعات", "pacing", "استكشف طرق توزيع الجهد على نشاطات يومك."],
    ["النشاط داخل المنزل", "activity-plan", "اقرأ عن التخطيط للأنشطة مع فريقك الطبي."],
    ["الثقة بالخروج من المنزل", "family-participation", "استكشف دور شخص قريب في التخطيط لخروج يناسبك."],
    ["النوم", "pacing", "ناقش صعوبة النوم مع فريقك، واقرأ عن تنظيم الجهد نهارًا."],
    ["الطاقة", "pacing", "اقرأ كيف ترتّب المهام وفترات الراحة حسب أولوياتك."]
  ];
  const number = new Intl.NumberFormat("ar-JO");
  function valid(values) {
    return Array.isArray(values) && values.length === 8 && values.every(v => Number.isInteger(v) && v >= 0 && v <= 5);
  }
  function lesson(id) {
    return '<a class="text-link" href="#/journey/' + id + '">' + window.KN_CONTENT.getLesson(id).title + '</a>';
  }
  function page() {
    const rows = domains.map(([name], i) => '<label class="cat-row"><span>البند ' + number.format(i + 1) + ' · ' + name + '</span><select required aria-label="درجة البند ' + number.format(i + 1) + '، ' + name + '"><option value="">اختر الدرجة</option>' +
      [0,1,2,3,4,5].map(n => '<option value="' + n + '">' + number.format(n) + '</option>').join("") + '</select></label>').join("");
    return '<section class="cat-infographic rise" aria-labelledby="cat-title"><header class="nutrition-infographic-header"><span class="nutrition-apple cat-mark" aria-hidden="true">✓</span><div><h1 id="cat-title" class="font-display">تقييم أثر COPD · CAT</h1><p>افهم كيف تؤثر الأعراض على يومك</p></div></header>' +
      '<div class="cat-board"><aside class="cat-overview"><div class="cat-clipboard-art" aria-hidden="true"><span>CAT</span><i>✓</i><i>✓</i><i>✓</i></div><h2 class="font-display h-sub">ما هو التقييم؟</h2><p>ثمانية بنود تساعدك على وصف أثر المرض على حياتك اليومية خلال الأسابيع الأربعة الماضية.</p><a class="btn-lg btn-primary mt-md" href="' + official + '" target="_blank" rel="noopener noreferrer">ابدأ النموذج العربي الرسمي ↗</a><a class="text-link cat-guide-link" href="' + guide + '" target="_blank" rel="noopener noreferrer">دليل CAT الرسمي</a><div class="cat-scale" aria-label="مستويات مجموع النقاط"><strong>مجموع النقاط: ٠–٤٠</strong><div><span class="cat-band cat-band-low">أثر أقل<br>٠–٩</span><span class="cat-band cat-band-mid">متوسط<br>١٠–٢٠</span><span class="cat-band cat-band-high">مرتفع<br>٢١–٣٠</span><span class="cat-band cat-band-vhigh">مرتفع جداً<br>٣١–٤٠</span></div><p class="small muted">كلما زادت النتيجة، زاد الأثر الذي تصفه إجاباتك.</p></div></aside>' +
      '<div class="cat-entry"><form class="panel" id="cat-form"><div class="cat-form-heading"><span class="cat-step-number">٨</span><div><h2 class="font-display h-sub">انقل درجات إجاباتك</h2><p class="muted">اختر درجة كل بند من النموذج الرسمي. تُحسب النتيجة تلقائياً بعد اكتمالها.</p></div></div><div class="cat-rows">' + rows + '</div></form></div></div>' +
      '<section class="cat-result-area mt-md" id="cat-result" aria-live="polite"></section><div class="panel cat-disclaimer mt-md"><p>هذا التقييم يصف أثر المرض ولا يشخّصه أو يحدد العلاج. ناقش نتيجتك مع الفريق المعالج. عند أعراض شديدة أو جديدة، اتبع خطة الرعاية واطلب المساعدة المناسبة.</p><div class="btn-row mt-sm"><button type="button" id="cat-save" class="btn-lg btn-primary" hidden>احفظ النتيجة على هذا الجهاز</button><button type="button" id="cat-restart" class="btn-lg btn-outline">إعادة التقييم</button><button type="button" id="cat-delete" class="btn-lg btn-danger-outline" hidden>احذف النتيجة المحفوظة</button></div><p class="small muted mt-xs">الحفظ اختياري ويشمل الدرجات على هذا المتصفح فقط.</p><p id="cat-status" role="status"></p></div></section>';
  }
  function mount(root) {
    const form = root.querySelector("#cat-form");
    const fields = Array.from(form.querySelectorAll("select"));
    const result = root.querySelector("#cat-result");
    const save = root.querySelector("#cat-save");
    const remove = root.querySelector("#cat-delete");
    const status = root.querySelector("#cat-status");
    const values = () => fields.map(f => f.value === "" ? null : Number(f.value));
    function update() {
      const scores = values();
      save.hidden = !valid(scores);
      if (save.hidden) { result.innerHTML = ""; return; }
      const sum = scores.reduce((a,b) => a + b, 0);
      const level = sum < 10 ? "منخفض" : sum <= 20 ? "متوسط" : sum <= 30 ? "مرتفع" : "مرتفع جدًا";
      const peak = Math.max(...scores);
      const next = domains.map(([name,id,tip], i) => scores[i] === peak && peak > 0 ?
        '<li><strong>' + name + ' (' + number.format(peak) + '/٥)</strong> — ' + tip + ' ' + lesson(id) + '</li>' : '').join('');
      const highest = i => peak > 0 && scores[i] === peak;
      const areaCards = [];
      if (highest(3) || highest(4)) areaCards.push(
        '<section class="mt-md"><h4 class="font-display h-small">الحركة والنشاط</h4><p>ظهرت صعوبة النشاط أو الدرج ضمن أعلى إجاباتك. ابدأ بدليل الحركة لتختار محتوى يناسب احتياجك، ثم ناقش ملاءمة النشاط مع فريقك.</p><ul class="disc"><li><a class="text-link" href="#/activity">افتح دليل الحركة والنشاط البدني</a> لاختيار نوع النشاط الذي يشغلك.</li><li>وزّع المهام، وخطّط لفترات راحة، ورتّب الأدوات لتكون قريبة. ' + lesson("pacing") + '</li><li>تعرّف على مهارات التنفس المستخدمة أثناء النشاط عبر <a class="text-link" href="#/breathing">مختبر التنفس</a>.</li><li>ناقش الحركة المناسبة لك ضمن خطة فريقك المعالج. ' + lesson("activity-plan") + '</li></ul></section>'
      );
      if (highest(2) || highest(3) || highest(5)) areaCards.push(
        '<section class="mt-md"><h4 class="font-display h-small">القلق والخوف من ضيق النفس</h4><p>إذا كان ضيق النفس يثير القلق أو الخوف لديك، تعرّف على العلاقة بينهما، وأفكار الاسترخاء والتوعية، ومتى تطلب دعمًا من مختص.</p><p>' + lesson("anxiety") + ' · ' + lesson("feelings") + '</p></section>'
      );
      if (highest(6) || highest(7)) areaCards.push(
        '<section class="mt-md"><h4 class="font-display h-small">النوم والطاقة</h4><ul class="disc"><li>راجع عادات النوم، ودوّن ما يؤثر في راحتك لمناقشته مع فريقك المعالج.</li><li>اطّلع على <a class="text-link" href="https://www.lung.org/lung-health-diseases/lung-disease-lookup/copd/living-with-copd/nutrition" target="_blank" rel="noopener noreferrer">معلومات التغذية والوجبات مع COPD</a>.</li><li>إذا استمر التعب، ناقشه مع فريقك. ويمكنك استكشاف ' + lesson("pacing") + ' لتنظيم الجهد.</li></ul></section>'
      );
      if (highest(5)) areaCards.push(
        '<section class="mt-md"><h4 class="font-display h-small">العائلة والحياة الاجتماعية</h4><p>أفكار لطلب المساعدة بالطريقة التي تناسبك، والمحافظة على التواصل، والتخطيط للعودة إلى الأنشطة المهمة بالتنسيق مع فريقك.</p><p>' + lesson("family-participation") + ' · ' + lesson("personal-goals") + '</p></section>'
      );
      result.innerHTML = '<div class="panel"><h2 class="font-display h-sub">نتيجتك ' + number.format(sum) + ' من ٤٠ · تأثير ' + level +
        '</h2><h3 class="font-display h-small mt-md">خطوتك القادمة</h3>' + (next ? '<p>هذه أعلى الدرجات في إجاباتك، مع مواد تعليمية لكل مجال.</p><ul class="disc">' + next + '</ul>' :
        '<p>جميع درجاتك صفر. يمكنك استكشاف ما يهمّك في <a class="text-link" href="#/journey">المكتبة التعليمية</a>.</p>') +
        (areaCards.length ? '<div class="mt-md">' + areaCards.join("") + '</div>' : '') +
        (peak > 0 && scores[3] === peak ? '<p class="mt-sm">لأن ضيق النفس مع الجهد كان من أعلى درجاتك، نقترح <a class="text-link" href="#/breathing">مختبر التنفس</a> للتعرّف بالصوت والرسم على تقنيات التنفّس المستخدمة في التأهيل الرئوي.</p>' : '') +
        (peak > 0 && scores[5] === peak ? '<p class="mt-sm">إذا كان القلق يشغلك أيضًا، يمكنك قراءة ' + lesson("anxiety") + '.</p>' : '') + '</div>';
    }
    form.addEventListener("change", () => { status.textContent = ""; update(); });
    function reset() { form.reset(); update(); fields[0].focus(); }
    root.querySelector("#cat-restart").onclick = () => {
      reset(); status.textContent = remove.hidden ? "يمكنك إدخال درجات جديدة." : "يمكنك إدخال درجات جديدة. تبقى النتيجة السابقة محفوظة حتى تحذفها أو تحفظ نتيجة أخرى.";
    };
    save.onclick = () => {
      const scores = values();
      if (!valid(scores)) return;
      try { localStorage.setItem(key, JSON.stringify(scores)); remove.hidden = false; status.textContent = "حُفظت النتيجة على هذا الجهاز."; }
      catch { status.textContent = "تعذّر الحفظ في هذا المتصفح."; }
    };
    remove.onclick = () => {
      try { localStorage.removeItem(key); remove.hidden = true; reset(); status.textContent = "حُذفت النتيجة المحفوظة."; }
      catch { status.textContent = "تعذّر حذف النتيجة من تخزين المتصفح."; }
    };
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return;
      remove.hidden = false;
      const scores = JSON.parse(raw);
      if (!valid(scores)) throw Error();
      fields.forEach((f,i) => { f.value = String(scores[i]); });
      update(); status.textContent = "هذه آخر نتيجة حفظتها على هذا الجهاز.";
    } catch { status.textContent = "تعذّر تحميل نتيجة محفوظة. يمكنك إدخال درجاتك الآن."; }
  }
  window.KN_CAT = { page, mount };
})();
