/* =====================================================================
   خطوة نفس — مؤشر متابعة الوزن ومكتبة الوجبات
   القياسات والمفضلات تحفظ محلياً في المتصفح فقط.
   ===================================================================== */
(function () {
  "use strict";

  var WEIGHTS_KEY = "khotwat-nafas:nutrition:weights:v1";
  var FAVORITES_KEY = "khotwat-nafas:nutrition:favorites:v1";
  var number = new Intl.NumberFormat("ar-JO", { maximumFractionDigits: 1 });
  var recipes = [
    { id: "eggs-labneh", title: "بيض ولبنة مع خضار", type: "egg", portion: "حصة واحدة: بيضتان، نحو ٦٠ غ لبنة، نصف رغيف صغير وخضار.", ingredients: "بيض، لبنة، خيار، بندورة، ونصف رغيف قمح صغير.", preparation: "اسلق البيض وقدّمه مع اللبنة والخضار والخبز.", calories: 390, protein: 22, carbs: 23, fat: 21 },
    { id: "lentil-soup", title: "شوربة العدس", type: "soup", portion: "وعاء متوسط، نحو ٢٥٠ مل.", ingredients: "عدس مطبوخ، جزر وبصل، ملعقة شاي زيت زيتون، وماء أو مرق قليل الملح.", preparation: "اطبخ العدس والخضار حتى تلين، ثم اهرسها جزئياً إذا رغبت.", calories: 270, protein: 15, carbs: 39, fat: 5 },
    { id: "chicken-rice", title: "دجاج مع أرز وخضار", type: "chicken", portion: "حصة واحدة: نحو ١٠٠ غ دجاج مطبوخ، نصف كوب أرز وخضار.", ingredients: "صدر دجاج، أرز مطبوخ، خضار متنوعة، وملعقة شاي زيت زيتون.", preparation: "اطبخ الدجاج جيداً وقدّمه مع الأرز والخضار المطهوة.", calories: 405, protein: 36, carbs: 40, fat: 9 },
    { id: "yogurt-nuts", title: "لبن سادة مع مكسرات", type: "yogurt", portion: "حصة واحدة: ١٧٠ غ لبن سادة، ١٥ غ مكسرات وحبة تمر.", ingredients: "لبن سادة، جوز أو لوز غير مملح، وحبة تمر اختيارية.", preparation: "قدّم المكسرات فوق اللبن. احذف المكسرات عند وجود حساسية منها.", calories: 240, protein: 9, carbs: 20, fat: 15 }
  ];

  function esc(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function parseWeight(value) {
    var digits = "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹";
    var normalized = String(value).trim().replace(/[٠-٩۰-۹]/g, function (d) { return String(digits.indexOf(d) % 10); })
      .replace(/[٫,]/g, ".");
    return /^\d+(\.\d+)?$/.test(normalized) ? Number(normalized) : NaN;
  }
  function validDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    var parts = value.split("-").map(Number);
    var date = new Date(parts[0], parts[1] - 1, parts[2]);
    return date.getFullYear() === parts[0] && date.getMonth() === parts[1] - 1 && date.getDate() === parts[2];
  }
  function dateLabel(value) {
    if (!validDate(value)) return value;
    var p = value.split("-").map(Number);
    return new Intl.DateTimeFormat("ar-JO", { year: "numeric", month: "short", day: "numeric" }).format(new Date(p[0], p[1] - 1, p[2], 12));
  }
  function readWeights() {
    try {
      var value = JSON.parse(localStorage.getItem(WEIGHTS_KEY) || "[]");
      return Array.isArray(value) ? value.filter(function (item) {
        return item && typeof item.id === "string" && /^\d{1,24}$/.test(item.id) &&
          Number.isFinite(item.weight) && item.weight >= 10 && item.weight <= 700 && validDate(item.date);
      }).sort(function (a, b) { return a.date.localeCompare(b.date) || a.id.localeCompare(b.id); }) : [];
    } catch (e) { return []; }
  }
  function readFavorites() {
    try {
      var value = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
      return Array.isArray(value) ? value.filter(function (id) { return recipes.some(function (r) { return r.id === id; }); }) : [];
    } catch (e) { return []; }
  }
  function weightText(value) { return number.format(Math.round(value * 10) / 10) + " كغ"; }
  function visual(meal) {
    var drawings = {
      egg: '<ellipse cx="160" cy="116" rx="103" ry="42" fill="#fff" stroke="#dce7df" stroke-width="6"/><ellipse cx="129" cy="107" rx="25" ry="31" fill="#fffdf5" stroke="#d7cdb9" stroke-width="3"/><circle cx="129" cy="109" r="11" fill="#efb74b"/><path d="M177 85h48a10 10 0 0 1 10 10v29a10 10 0 0 1-10 10h-48a10 10 0 0 1-10-10V95a10 10 0 0 1 10-10Z" fill="#f5f0e3" stroke="#d5cbb5" stroke-width="3"/><circle cx="85" cy="133" r="9" fill="#739c70"/><circle cx="247" cy="132" r="9" fill="#78a781"/><path d="M90 84c11-18 26-16 34-9" fill="none" stroke="#6f9870" stroke-width="7" stroke-linecap="round"/>',
      soup: '<ellipse cx="160" cy="130" rx="104" ry="34" fill="#f2c66b"/><path d="M58 103c5 59 39 74 102 74s97-15 102-74" fill="#bf6842"/><ellipse cx="160" cy="103" rx="103" ry="39" fill="#e9a64e" stroke="#f5eee0" stroke-width="8"/><circle cx="115" cy="101" r="8" fill="#9a5738"/><circle cx="159" cy="87" r="7" fill="#779260"/><circle cx="192" cy="110" r="8" fill="#f2d28a"/><circle cx="222" cy="93" r="6" fill="#738e5f"/><circle cx="140" cy="121" r="6" fill="#8d4c34"/>',
      chicken: '<ellipse cx="160" cy="120" rx="112" ry="43" fill="#fffdf5" stroke="#dce7df" stroke-width="6"/><path d="M83 111c4-26 42-38 65-15 20 20-3 47-28 48-20 0-39-13-37-33Z" fill="#d99a67" stroke="#bb7950" stroke-width="3"/><path d="M176 84h57v60h-57z" fill="#f3e7c4"/><path d="M190 89c7 8 4 18 0 25m17-25c8 10 5 18 0 26m17-25c6 9 5 16 1 23" fill="none" stroke="#fffaf0" stroke-width="3"/><circle cx="257" cy="101" r="14" fill="#79a87a"/><circle cx="247" cy="132" r="12" fill="#6f9a6c"/><circle cx="112" cy="78" r="8" fill="#829d67"/>',
      yogurt: '<path d="M94 77h132l-12 87a18 18 0 0 1-18 16h-72a18 18 0 0 1-18-16Z" fill="#fffdf7" stroke="#d7ddcb" stroke-width="5"/><ellipse cx="160" cy="79" rx="66" ry="17" fill="#f1eadc" stroke="#d7ddcb" stroke-width="4"/><path d="M100 111h120l-7 49h-106Z" fill="#f6f1e5"/><path d="M126 91c11-12 24-9 30 1-9 10-20 13-30-1Zm38-7c11-12 24-9 30 1-9 10-20 13-30-1Zm-13 29c11-12 24-9 30 1-9 10-20 13-30-1Z" fill="#9d6842"/><circle cx="143" cy="87" r="5" fill="#ceb06f"/><circle cx="183" cy="106" r="5" fill="#ceb06f"/>'
    };
    return '<svg class="meal-art" viewBox="0 0 320 205" role="img" aria-label="رسم توضيحي لوجبة ' + esc(meal.title) + '" focusable="false"><rect width="320" height="205" rx="22" fill="#f1f5ed"/><circle cx="267" cy="42" r="22" fill="#e4edb0" opacity=".8"/><ellipse cx="160" cy="174" rx="104" ry="12" fill="#dbe6dc" opacity=".75"/>' + drawings[meal.type] + '</svg>';
  }
  function markup() {
    return '<section class="mt-xl" id="weight-tracker" aria-labelledby="weight-tracker-title">' +
      '<div class="section-heading"><div><p class="eyebrow primary-fg strong">Smart Nutrition &amp; Weight Tracker</p><h2 id="weight-tracker-title" class="font-display h-section">مؤشر متابعة الوزن والتغذية</h2></div><p class="muted">سجّل قياساتك بالتاريخ، وتابع التغيّر مع الوقت. بياناتك تبقى على هذا الجهاز.</p></div>' +
      '<div class="weight-tracker-layout mt-md">' +
        '<form id="weight-form" class="panel weight-entry" novalidate>' +
          '<h3 class="font-display h-small">إضافة قياس</h3><p class="muted mt-xs">الوزن بالكيلوغرام. تاريخ اليوم محدد تلقائياً ويمكنك تغييره.</p>' +
          '<input type="hidden" id="weight-record-id" name="recordId" value="">' +
          '<div class="grid grid-2 mt-md"><div><label for="weight-value" class="strong">الوزن الحالي (كغ)</label><input id="weight-value" name="weightValue" class="text-input" type="text" inputmode="decimal" maxlength="8" placeholder="٧٠٫٥" aria-describedby="weight-error" required></div>' +
          '<div><label for="weight-date" class="strong">تاريخ القياس</label><input id="weight-date" name="weightDate" class="text-input" type="date" required></div></div>' +
          '<p id="weight-error" class="danger-fg strong mt-xs" role="alert" hidden></p>' +
          '<div class="btn-row mt-md"><button id="weight-submit" class="btn-lg btn-primary" type="submit">احفظ القياس</button><button id="weight-cancel" class="btn-lg btn-outline" type="button" hidden>إلغاء التعديل</button></div>' +
          '<p id="weight-status" class="small mt-sm" role="status" aria-live="polite"></p>' +
        '</form>' +
        '<div id="weight-output" class="weight-output" aria-label="ملخص متابعة الوزن"></div>' +
      '</div>' +
      '<section class="mt-lg" id="weight-meals" aria-labelledby="weight-meals-title"><div class="section-heading"><div><p class="eyebrow primary-fg strong">مكتبة الوجبات</p><h3 id="weight-meals-title" class="font-display h-section" tabindex="-1">وجبات تثقيفية مقترحة</h3></div>' +
      '<button id="weight-favorites-toggle" class="btn-lg btn-outline" type="button" aria-pressed="false">عرض المفضلة فقط</button></div>' +
      '<p id="weight-meal-context" class="muted mt-sm">أفكار وجبات مرنة؛ اختر منها ما يناسبك بعد مراجعة احتياجاتك مع فريقك.</p>' +
      '<div id="weight-meal-list" class="grid grid-2 mt-md" aria-live="polite"></div>' +
      '<p class="small muted mt-md">السعرات والمغذيات الكبرى تقديرية لحجم الحصة المكتوب وتتغير بحسب المكونات وطريقة التحضير. ليست وصفة علاجية أو خطة شخصية. راجع فريقك إذا لديك حساسية أو قيود غذائية أو مرض آخر. مصادر عامة: <a class="text-link" href="https://fdc.nal.usda.gov/" target="_blank" rel="noopener noreferrer">قاعدة USDA FoodData Central</a> و<a class="text-link" href="https://www.lung.org/lung-health-diseases/lung-disease-lookup/copd/living-with-copd/nutrition" target="_blank" rel="noopener noreferrer">إرشادات التغذية من جمعية الرئة الأمريكية</a>.</p></section>' +
      '<p class="small muted mt-md">هذا المؤشر يصف الأرقام التي تسجلها فقط، ولا يفسّر سبب التغيّر أو يشخّص سوء التغذية. لا يصدر تنبيهاً طبياً تلقائياً؛ ناقش التغيّر السريع أو الكبير أو غير المقصود مع طبيبك أو أخصائي التغذية.</p>' +
      '</section>';
  }
  function chart(records) {
    if (!records.length) return '<div class="weight-chart-empty"><p class="strong">سيظهر الرسم بعد تسجيل أول قياس.</p><p class="muted mt-xs">أضف قياساً ثانياً بتاريخ مختلف لمقارنة التغيّر.</p></div>';
    var width = 720, height = 250, left = 74, right = 28, top = 24, bottom = 45;
    var weights = records.map(function (r) { return r.weight; });
    var min = Math.min.apply(null, weights), max = Math.max.apply(null, weights);
    var pad = Math.max((max - min) * 0.25, 1);
    min = Math.max(0, min - pad); max += pad;
    var first = new Date(records[0].date + "T12:00:00").getTime();
    var last = new Date(records[records.length - 1].date + "T12:00:00").getTime();
    var span = last - first;
    var points = records.map(function (r, i) {
      var t = new Date(r.date + "T12:00:00").getTime();
      var x = records.length === 1 || span === 0 ? (left + width - right) / 2 : left + (t - first) / span * (width - left - right);
      var y = top + (max - r.weight) / (max - min || 1) * (height - top - bottom);
      return { x: x, y: y, item: r };
    });
    var guide = [0, 1, 2].map(function (i) {
      var y = top + i * (height - top - bottom) / 2;
      var value = max - i * (max - min) / 2;
      return '<line x1="' + left + '" y1="' + y + '" x2="' + (width - right) + '" y2="' + y + '" class="weight-chart-gridline"/><text x="' + (left - 12) + '" y="' + (y + 5) + '" text-anchor="end" class="weight-chart-label">' + number.format(value) + '</text>';
    }).join("");
    var path = points.map(function (p, i) { return (i ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1); }).join(" ");
    var dots = points.map(function (p) { return '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="6" class="weight-chart-point" tabindex="0" aria-label="' + esc(dateLabel(p.item.date) + "، " + weightText(p.item.weight)) + '"><title>' + esc(dateLabel(p.item.date) + " — " + weightText(p.item.weight)) + '</title></circle>'; }).join("");
    var labels = '<text x="' + left + '" y="' + (height - 8) + '" text-anchor="start" class="weight-chart-label">' + esc(dateLabel(records[0].date)) + '</text>' +
      (records.length > 1 ? '<text x="' + (width - right) + '" y="' + (height - 8) + '" text-anchor="end" class="weight-chart-label">' + esc(dateLabel(records[records.length - 1].date)) + '</text>' : '');
    return '<div class="weight-chart-wrap"><svg class="weight-chart" viewBox="0 0 ' + width + ' ' + height + '" role="group" aria-label="رسم تغيّر الوزن عبر القياسات المسجلة؛ كل نقطة تعرض تاريخاً ووزناً"><text x="' + (width - right) + '" y="16" text-anchor="end" class="weight-chart-unit">الوزن بالكيلوغرام</text>' +
      guide + '<path d="' + path + '" class="weight-chart-line"/>' + dots + labels + '</svg></div>';
  }
  function history(records) {
    if (!records.length) return '<p class="muted">لا توجد قياسات محفوظة بعد.</p>';
    return '<div class="weight-history-scroll"><table class="weight-history"><caption class="sr-only">سجل الوزن: التاريخ والوزن وأدوات تعديل القياس أو حذفه</caption><thead><tr><th scope="col">التاريخ</th><th scope="col">الوزن</th><th scope="col">إجراء</th></tr></thead><tbody>' +
      records.slice().reverse().map(function (r) { return '<tr><td>' + esc(dateLabel(r.date)) + '</td><td>' + esc(weightText(r.weight)) + '</td><td><div class="btn-row"><button type="button" class="btn-sm btn-outline" data-weight-edit="' + esc(r.id) + '">تعديل</button><button type="button" class="btn-sm btn-danger-outline" data-weight-delete="' + esc(r.id) + '" aria-label="حذف قياس ' + esc(dateLabel(r.date)) + '">حذف</button></div></td></tr>'; }).join("") +
      '</tbody></table></div>';
  }
  function trend(records) {
    if (records.length < 2) return { state: "none", html: '<div class="soft soft-sky mt-md"><h3 class="font-display h-small">ملخص المتابعة</h3><p class="mt-xs">' + (records.length ? 'تم تسجيل ' + esc(weightText(records[records.length - 1].weight)) + ' بتاريخ ' + esc(dateLabel(records[records.length - 1].date)) + '. أضف قياساً بتاريخ مختلف لعرض المقارنة والاتجاه.' : 'سجّل أول قياس للبدء. لن نقترح تغييراً غذائياً بناءً على قياس واحد.') + '</p></div>' };
    var previous = records[records.length - 2], current = records[records.length - 1];
    var diff = Math.round((current.weight - previous.weight) * 10) / 10;
    var days = Math.max(0, Math.round((new Date(current.date + "T12:00:00") - new Date(previous.date + "T12:00:00")) / 86400000));
    var state = Math.abs(diff) < 0.5 ? "stable" : diff > 0 ? "up" : "down";
    var headline = state === "stable" ? "لم يتغير الوزن بشكل ملحوظ بين آخر قياسين" : state === "up" ? "وزنك ارتفع مقارنة بالقياس السابق" : "وزنك انخفض مقارنة بالقياس السابق";
    var diffText = (diff > 0 ? "+" : "−") + number.format(Math.abs(diff)) + " كغ";
    var guidance = state === "down" ? '<div class="soft soft-sand mt-md"><h3 class="font-display h-small">إذا كان النزول غير مقصود</h3><p class="mt-xs">قد تساعد الوجبات الصغيرة والمتقاربة التي تضم مصدراً للبروتين والطاقة. جرّب أفكاراً مثل البيض واللبنة، شوربة العدس، الدجاج، أو اللبن مع المكسرات، مع مراعاة ما يناسبك طبياً. المحافظة على التغذية والكتلة العضلية مهمة؛ راجع الطبيب أو أخصائي التغذية إذا كان النزول غير مقصود أو مستمراً.</p><button class="btn-lg btn-primary mt-sm" type="button" data-weight-show-meals>شاهد الوجبات المناسبة</button></div>' :
      state === "up" ? '<div class="soft soft-sky mt-md"><h3 class="font-display h-small">أفكار متوازنة للوجبات</h3><p class="mt-xs">نظّم مواعيد الوجبات واختر تنوعاً من الخضار ومصادر البروتين والحبوب، بحسب احتياجاتك. لا تتبع حمية أو تغيّر هدف وزنك اعتماداً على هذا الرسم وحده. ناقش الزيادة إذا كانت غير مقصودة أو مستمرة.</p><button class="btn-lg btn-primary mt-sm" type="button" data-weight-show-meals>شاهد الوجبات المناسبة</button></div>' :
      '<div class="soft soft-sage mt-md"><h3 class="font-display h-small">استمر بالتغذية المتوازنة</h3><p class="mt-xs">القياسان متقاربان. استمر باختيار وجبات متنوعة وناقش الحفاظ على القوة والكتلة العضلية مع فريقك. هذا الملخص وصفي ولا يقيس الحالة الغذائية.</p><button class="btn-lg btn-primary mt-sm" type="button" data-weight-show-meals>شاهد الوجبات المناسبة</button></div>';
    return { state: state, html: '<div class="weight-comparison mt-md"><article class="weight-stat"><span class="small muted">القياس السابق</span><strong>' + esc(weightText(previous.weight)) + '</strong><span class="small muted">' + esc(dateLabel(previous.date)) + '</span></article><article class="weight-stat"><span class="small muted">القياس الأحدث</span><strong>' + esc(weightText(current.weight)) + '</strong><span class="small muted">' + esc(dateLabel(current.date)) + '</span></article><article class="weight-stat"><span class="small muted">الفرق بينهما</span><strong>' + esc(diffText) + '</strong><span class="small muted">الفترة: ' + number.format(days) + ' يوم</span></article></div><div class="soft ' + (state === "down" ? "soft-sand" : state === "up" ? "soft-sky" : "soft-sage") + ' mt-md"><h3 class="font-display h-small">' + headline + '</h3><p class="mt-xs">المقارنة بين القياسين المسجلين فقط. الفرق الأقل من نصف كيلوغرام يعرض كاتجاه مستقر تقريباً، وليس كتنبيه طبي.</p></div>' + guidance + '<p class="small muted mt-sm">إذا كان التغيّر سريعاً أو كبيراً أو غير مقصود، شارك القياسات مع فريقك المعالج. لا يحدد الرسم السبب أو العلاج.</p>' };
  }
  function mealCard(meal, favorites) {
    var saved = favorites.indexOf(meal.id) >= 0;
    return '<article class="panel meal-card"><div class="meal-art-wrap">' + visual(meal) + '</div><div class="meal-card-heading"><h4 class="font-display h-small">' + esc(meal.title) + '</h4><button class="btn-sm btn-outline" type="button" data-meal-favorite="' + esc(meal.id) + '" aria-pressed="' + String(saved) + '">' + (saved ? '★ محفوظة بالمفضلة' : '☆ احفظ بالمفضلة') + '</button></div><p class="small muted mt-xs">' + esc(meal.portion) + '</p><dl class="meal-macros mt-sm"><div><dt>السعرات</dt><dd>' + number.format(meal.calories) + ' ك.سعرة</dd></div><div><dt>البروتين</dt><dd>' + number.format(meal.protein) + ' غ</dd></div><div><dt>الكربوهيدرات</dt><dd>' + number.format(meal.carbs) + ' غ</dd></div><div><dt>الدهون</dt><dd>' + number.format(meal.fat) + ' غ</dd></div></dl><details class="meal-details mt-sm"><summary>المكونات وطريقة التحضير</summary><p class="mt-xs"><strong>المكونات:</strong> ' + esc(meal.ingredients) + '</p><p class="mt-xs"><strong>التحضير:</strong> ' + esc(meal.preparation) + '</p></details></article>';
  }
  function mount(root) {
    var form = root.querySelector("#weight-form");
    var output = root.querySelector("#weight-output");
    var list = root.querySelector("#weight-meal-list");
    var context = root.querySelector("#weight-meal-context");
    var status = root.querySelector("#weight-status");
    var error = root.querySelector("#weight-error");
    var favoritesToggle = root.querySelector("#weight-favorites-toggle");
    var favoritesOnly = false;
    var editingId = "";
    var trendState = "none";
    form.elements.weightDate.max = todayISO();
    form.elements.weightDate.value = todayISO();

    function renderMeals() {
      var favorites = readFavorites();
      var displayed = recipes.filter(function (meal) {
        if (favoritesOnly && favorites.indexOf(meal.id) < 0) return false;
        if (trendState === "up" && meal.id === "yogurt-nuts") return false;
        return true;
      });
      favoritesToggle.setAttribute("aria-pressed", String(favoritesOnly));
      favoritesToggle.textContent = favoritesOnly ? "عرض كل الوجبات" : "عرض المفضلة فقط";
      context.textContent = trendState === "down" ? "أفكار صغيرة ومتنوعة تضم مصادر للبروتين والطاقة؛ اختر ما يناسبك مع المختص." : trendState === "up" ? "أفكار وجبات متوازنة؛ لا تعني حمية أو هدفاً لخفض الوزن." : "أفكار وجبات مرنة؛ اختر منها ما يناسبك بعد مراجعة احتياجاتك مع فريقك.";
      list.innerHTML = displayed.length ? displayed.map(function (meal) { return mealCard(meal, favorites); }).join("") : '<div class="empty-dashed"><p class="strong">لا توجد وجبات محفوظة بالمفضلة بعد.</p><p class="muted mt-xs">احفظ الوجبة بزر المفضلة لتظهر هنا.</p></div>';
    }
    function render() {
      var records = readWeights();
      var statusView = trend(records);
      trendState = statusView.state;
      output.innerHTML = '<section class="panel weight-summary"><h3 class="font-display h-small">ملخص القياسات</h3>' + statusView.html + '<h3 class="font-display h-small mt-md">تغيّر الوزن مع الوقت</h3>' + chart(records) + '<h3 class="font-display h-small mt-md">سجل القياسات</h3>' + history(records) + '</section>';
      renderMeals();
    }
    function clearForm() {
      form.reset(); editingId = ""; form.elements.recordId.value = ""; form.elements.weightDate.value = todayISO();
      root.querySelector("#weight-submit").textContent = "احفظ القياس";
      root.querySelector("#weight-cancel").hidden = true;
      error.hidden = true; error.textContent = "";
    }
    function persist(records) {
      try { localStorage.setItem(WEIGHTS_KEY, JSON.stringify(records)); return true; }
      catch (e) { status.textContent = "تعذّر الحفظ على هذا الجهاز. تأكد من مساحة المتصفح المتاحة."; return false; }
    }
    form.addEventListener("submit", function (event) {
      event.preventDefault(); error.hidden = true; error.textContent = "";
      var weight = parseWeight(form.elements.weightValue.value);
      var date = form.elements.weightDate.value;
      if (!Number.isFinite(weight) || weight < 10 || weight > 700) {
        error.textContent = "أدخل وزناً بين ١٠ و٧٠٠ كغ، مثل ٧٠٫٥."; error.hidden = false; form.elements.weightValue.focus(); return;
      }
      if (!validDate(date) || date > todayISO()) {
        error.textContent = "اختر تاريخاً صحيحاً من اليوم أو من تاريخ سابق."; error.hidden = false; form.elements.weightDate.focus(); return;
      }
      var records = readWeights();
      var duplicate = records.find(function (r) { return r.date === date && r.id !== editingId; });
      if (duplicate) {
        error.textContent = "يوجد قياس محفوظ بهذا التاريخ. استخدم زر «تعديل» لتصحيحه."; error.hidden = false; form.elements.weightDate.focus(); return;
      }
      weight = Math.round(weight * 10) / 10;
      if (editingId) {
        records = records.map(function (r) { return r.id === editingId ? { id: editingId, date: date, weight: weight } : r; });
      } else {
        records.push({ id: String(Date.now()) + String(Math.floor(Math.random() * 1000)), date: date, weight: weight });
      }
      if (!persist(records)) return;
      status.textContent = editingId ? "تم تعديل القياس على هذا الجهاز." : "تم حفظ القياس على هذا الجهاز.";
      clearForm(); render();
    });
    root.querySelector("#weight-cancel").addEventListener("click", function () { clearForm(); status.textContent = "أُلغي تعديل القياس."; });
    favoritesToggle.addEventListener("click", function () { favoritesOnly = !favoritesOnly; renderMeals(); });
    root.querySelector("#weight-tracker").addEventListener("click", function (event) {
      var editButton = event.target.closest("[data-weight-edit]");
      var deleteButton = event.target.closest("[data-weight-delete]");
      var favoriteButton = event.target.closest("[data-meal-favorite]");
      if (editButton) {
        var record = readWeights().find(function (r) { return r.id === editButton.getAttribute("data-weight-edit"); });
        if (!record) return;
        editingId = record.id; form.elements.recordId.value = record.id;
        form.elements.weightValue.value = String(record.weight); form.elements.weightDate.value = record.date;
        root.querySelector("#weight-submit").textContent = "احفظ التعديل";
        root.querySelector("#weight-cancel").hidden = false;
        status.textContent = "عدّل الوزن أو التاريخ ثم احفظ.";
        form.elements.weightValue.focus(); form.scrollIntoView({ behavior: "smooth", block: "center" });
      } else if (deleteButton) {
        var id = deleteButton.getAttribute("data-weight-delete");
        var item = readWeights().find(function (r) { return r.id === id; });
        if (!item || !window.confirm("حذف قياس " + dateLabel(item.date) + "؟")) return;
        var next = readWeights().filter(function (r) { return r.id !== id; });
        if (!persist(next)) return;
        if (editingId === id) clearForm();
        status.textContent = "حُذف القياس من هذا الجهاز."; render();
      } else if (favoriteButton) {
        var mealId = favoriteButton.getAttribute("data-meal-favorite");
        var favoriteIds = readFavorites();
        favoriteIds = favoriteIds.indexOf(mealId) >= 0 ? favoriteIds.filter(function (id) { return id !== mealId; }) : favoriteIds.concat(mealId);
        try { localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds)); renderMeals(); }
        catch (e) { status.textContent = "تعذّر حفظ المفضلة في هذا المتصفح."; }
      } else if (event.target.closest("[data-weight-show-meals]")) {
        root.querySelector("#weight-meals-title").scrollIntoView({ behavior: "smooth", block: "start" });
        root.querySelector("#weight-meals-title").focus({ preventScroll: true });
      }
    });
    render();
  }

  window.KN_NUTRITION = { markup: markup, mount: mount };
})();
