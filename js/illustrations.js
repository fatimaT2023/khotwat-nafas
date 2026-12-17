/* =====================================================================
   خطوة نفس — الرسوم التوضيحية (SVG) والأيقونات
   كل دالة تعيد نص SVG ثابتاً (لا يحتوي على أي مدخلات من المستخدم).
   ===================================================================== */
(function () {
  "use strict";

  var C = {
    sky: "hsl(198 70% 86%)",
    skyDeep: "hsl(202 62% 38%)",
    sage: "hsl(150 35% 80%)",
    sageDeep: "hsl(158 38% 34%)",
    sand: "hsl(32 80% 88%)",
    apricot: "hsl(24 78% 62%)",
    cream: "hsl(45 60% 97%)",
    ink: "hsl(205 45% 20%)"
  };

  function cls(c) { return c ? ' class="' + c + '"' : ""; }

  /* الرئتان ومجرى الهواء في المشهد التعليمي على الصفحة الرئيسية */
  function heroScene(className) {
    return `<svg viewBox="0 0 520 420"${cls(className)} role="img" aria-label="رئتان تتصلان بالقصبة الهوائية التي تتفرع إلى مجارٍ أصغر داخل كل رئة" focusable="false">
      <defs>
        <linearGradient id="hero-lung-fill" x1=".15" y1="0" x2=".85" y2="1">
          <stop stop-color="#8ed2a7" stop-opacity=".55"/>
          <stop offset="1" stop-color="#2c705b" stop-opacity=".35"/>
        </linearGradient>
        <linearGradient id="hero-lung-edge" x1=".2" y1="0" x2=".8" y2="1">
          <stop stop-color="#c9f2ba"/>
          <stop offset="1" stop-color="#5b9c84"/>
        </linearGradient>
        <path id="hero-air-left" pathLength="100" d="M260 63V152Q260 176 243 188Q218 206 201 230Q175 262 160 305"/>
        <path id="hero-air-right" pathLength="100" d="M260 63V152Q260 176 277 188Q302 206 319 230Q345 262 360 305"/>
      </defs>
      <g fill="none" stroke="#a8d8ba" stroke-opacity=".19">
        <circle cx="260" cy="210" r="173"/>
        <circle cx="260" cy="210" r="155" stroke-dasharray="2 8"/>
        <circle cx="260" cy="210" r="132"/>
        <path d="M260 20v18m0 344v18M70 210h18m344 0h18"/>
      </g>
      <g class="hero-lungs" fill="url(#hero-lung-fill)" stroke="url(#hero-lung-edge)" stroke-width="2.25">
        <path d="M230 180C236 144 222 111 201 103C180 95 151 116 132 145C105 186 88 239 91 279C93 318 116 341 151 342C179 343 217 331 229 311C240 292 236 268 231 244C226 220 225 202 230 180Z"/>
        <path d="M290 180C284 144 298 111 319 103C340 95 369 116 388 145C415 186 432 239 429 279C427 318 404 341 369 342C341 343 303 331 291 311C280 292 284 268 289 244C294 220 295 202 290 180Z"/>
        <path d="M104 257C144 253 183 270 226 295M416 257C376 253 337 270 294 295" fill="none" stroke-opacity=".42"/>
      </g>
      <g fill="none" stroke="#a6dbc0" stroke-linecap="round" stroke-linejoin="round">
        <use href="#hero-air-left" stroke-width="13" stroke-opacity=".24"/>
        <use href="#hero-air-right" stroke-width="13" stroke-opacity=".24"/>
        <use href="#hero-air-left" stroke-width="4" stroke-opacity=".92"/>
        <use href="#hero-air-right" stroke-width="4" stroke-opacity=".92"/>
        <path d="M218 211Q196 182 186 161M204 228Q178 223 153 239M183 254Q183 283 190 301M171 278L139 286M302 211Q324 182 334 161M316 228Q342 223 367 239M337 254Q337 283 330 301M349 278L381 286" stroke-width="2.5" stroke-opacity=".77"/>
        <path d="M186 161L165 151M189 166L193 145M153 239L131 237M190 300L200 313M139 286L128 300M334 161L355 151M331 166L327 145M367 239L389 237M330 300L320 313M381 286L392 300" stroke-width="1.5" stroke-opacity=".56"/>
        <path d="M253 82h14m-14 12h14m-14 12h14m-14 12h14m-14 12h14m-14 12h14" stroke-width="1.5" stroke-opacity=".55"/>
      </g>
      <g class="hero-airflow" fill="none" stroke="#e5eeaf" stroke-width="5" stroke-linecap="round">
        <use href="#hero-air-left"/>
        <use href="#hero-air-right"/>
      </g>
    </svg>`;
  }

  function domainGlyph(id, className) {
    var open = '<svg viewBox="0 0 80 80"' + cls(className) + ' aria-hidden="true" focusable="false">';
    switch (id) {
      case "movement":
        return open + '<circle cx="40" cy="40" r="36" fill="' + C.sky + '"/>' +
          '<path d="M14 56 C28 44 40 52 52 38 S66 26 70 24" stroke="' + C.skyDeep + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="1 9"/>' +
          '<circle cx="62" cy="28" r="6" fill="' + C.apricot + '"/></svg>';
      case "mental":
        return open + '<circle cx="40" cy="40" r="36" fill="' + C.sage + '"/>' +
          '<circle cx="40" cy="40" r="20" fill="none" stroke="' + C.sageDeep + '" stroke-width="3" class="anim-breathe"/>' +
          '<circle cx="40" cy="40" r="9" fill="' + C.sageDeep + '"/></svg>';
      case "social":
        return open + '<circle cx="40" cy="40" r="36" fill="' + C.sand + '"/>' +
          '<circle cx="30" cy="34" r="8" fill="' + C.apricot + '"/><circle cx="50" cy="34" r="8" fill="' + C.skyDeep + '"/>' +
          '<path d="M16 60 a14 12 0 0 1 28 0Z" fill="' + C.apricot + '"/><path d="M36 60 a14 12 0 0 1 28 0Z" fill="' + C.skyDeep + '"/></svg>';
      default:
        return open + '<circle cx="40" cy="40" r="36" fill="hsl(190 50% 85%)"/>' +
          '<path d="M40 16 L46 40 L40 64 L34 40Z" fill="' + C.skyDeep + '"/>' +
          '<path d="M16 40 L40 34 L64 40 L40 46Z" fill="' + C.apricot + '" opacity=".8"/>' +
          '<circle cx="40" cy="40" r="4" fill="' + C.cream + '"/></svg>';
    }
  }

  /* رسوم الدروس: مبسطة ومعبرة، غير تشريحية دقيقة عمداً */
  function lessonArt(kind, className) {
    function frame(inner, bg) {
      return '<svg viewBox="0 0 320 180"' + cls(className) + ' aria-hidden="true" focusable="false"><rect width="320" height="180" rx="22" fill="' + bg + '"/>' + inner + "</svg>";
    }
    var i, out;
    switch (kind) {
      case "lungs":
        return frame('<rect x="155" y="30" width="10" height="50" rx="5" fill="' + C.skyDeep + '"/>' +
          '<path d="M155 75 C120 60 95 90 100 130 C104 155 140 155 152 140 Z" fill="hsl(198 55% 70%)" class="anim-breathe"/>' +
          '<path d="M165 75 C200 60 225 90 220 130 C216 155 180 155 168 140 Z" fill="hsl(198 55% 70%)" class="anim-breathe"/>' +
          '<path d="M126 100 q10 10 4 26 M194 100 q-10 10 -4 26" stroke="' + C.cream + '" stroke-width="3" fill="none" stroke-linecap="round"/>', C.sky);
      case "team":
        out = "";
        var xs = [90, 160, 230], cols = [C.skyDeep, C.sageDeep, C.apricot];
        for (i = 0; i < 3; i++) {
          out += '<circle cx="' + xs[i] + '" cy="72" r="18" fill="' + cols[i] + '"/>' +
            '<path d="M' + (xs[i] - 32) + ' 150 a32 34 0 0 1 64 0Z" fill="' + cols[i] + '" opacity=".8"/>';
        }
        return frame(out + '<path d="M60 158 H260" stroke="' + C.ink + '" stroke-width="2" opacity=".2"/>', C.sage);
      case "battery":
        return frame('<rect x="70" y="60" width="160" height="66" rx="14" fill="none" stroke="' + C.ink + '" stroke-width="5"/>' +
          '<rect x="232" y="80" width="14" height="26" rx="4" fill="' + C.ink + '"/>' +
          '<rect x="82" y="72" width="40" height="42" rx="6" fill="' + C.sageDeep + '"/>' +
          '<rect x="128" y="72" width="40" height="42" rx="6" fill="' + C.sageDeep + '" opacity=".7"/>' +
          '<rect x="174" y="72" width="40" height="42" rx="6" fill="' + C.apricot + '" opacity=".7"/>', C.sand);
      case "path":
        return frame('<path d="M20 160 C90 120 120 150 170 110 S260 60 300 50" stroke="' + C.cream + '" stroke-width="18" fill="none" stroke-linecap="round"/>' +
          '<path d="M20 160 C90 120 120 150 170 110 S260 60 300 50" stroke="' + C.skyDeep + '" stroke-width="3" fill="none" stroke-dasharray="2 14" stroke-linecap="round"/>' +
          '<circle cx="300" cy="50" r="12" fill="' + C.apricot + '"/>' +
          '<rect x="150" y="70" width="40" height="28" rx="6" fill="' + C.sageDeep + '"/>' +
          '<path d="M162 84 l6 6 l12 -12" stroke="' + C.cream + '" stroke-width="3" fill="none"/>', C.sage);
      case "wind":
        return frame('<g stroke="' + C.skyDeep + '" stroke-width="5" fill="none" stroke-linecap="round" class="anim-drift">' +
          '<path d="M50 70 H210 a22 22 0 1 0 -22 -22"/><path d="M70 100 H240 a20 20 0 1 1 -20 20" opacity=".7"/>' +
          '<path d="M40 130 H170" opacity=".45"/></g>', C.sky);
      case "cloud":
        return frame('<g class="anim-drift" fill="' + C.cream + '"><circle cx="130" cy="80" r="30"/><circle cx="170" cy="70" r="38"/>' +
          '<circle cx="210" cy="86" r="26"/><rect x="110" y="84" width="120" height="30" rx="15"/></g>' +
          '<circle cx="250" cy="45" r="18" fill="' + C.apricot + '" opacity=".8"/>' +
          '<path d="M60 150 H260" stroke="' + C.sageDeep + '" stroke-width="4" stroke-linecap="round" opacity=".5"/>', "hsl(205 40% 84%)");
      case "table":
        out = '<ellipse cx="160" cy="120" rx="100" ry="20" fill="' + C.cream + '"/>';
        var tx = [80, 130, 190, 240], tc = [C.skyDeep, C.apricot, C.sageDeep, "hsl(198 55% 60%)"];
        for (i = 0; i < 4; i++) out += '<circle cx="' + tx[i] + '" cy="80" r="16" fill="' + tc[i] + '"/>';
        return frame(out + '<rect x="145" y="105" width="30" height="10" rx="5" fill="' + C.apricot + '" opacity=".6"/>', C.sand);
      case "compass":
        return frame('<circle cx="160" cy="90" r="56" fill="' + C.cream + '"/>' +
          '<circle cx="160" cy="90" r="56" fill="none" stroke="' + C.skyDeep + '" stroke-width="4"/>' +
          '<path d="M160 44 L172 90 L160 136 L148 90Z" fill="' + C.skyDeep + '"/>' +
          '<path d="M160 44 L172 90 H148Z" fill="' + C.apricot + '"/>', "hsl(190 45% 86%)");
      default: /* bench */
        return frame('<path d="M0 140 C80 120 200 150 320 130 V180 H0Z" fill="hsl(155 32% 70%)"/>' +
          '<rect x="110" y="104" width="100" height="10" rx="4" fill="' + C.skyDeep + '"/>' +
          '<rect x="110" y="86" width="100" height="7" rx="3" fill="' + C.skyDeep + '"/>' +
          '<rect x="118" y="114" width="6" height="22" fill="' + C.skyDeep + '"/>' +
          '<rect x="196" y="114" width="6" height="22" fill="' + C.skyDeep + '"/>' +
          '<circle cx="260" cy="50" r="22" fill="' + C.apricot + '" class="anim-breathe"/>', C.sky);
    }
  }

  function emptyPath(className) {
    return '<svg viewBox="0 0 240 140"' + cls(className) + ' aria-hidden="true" focusable="false">' +
      '<path d="M20 120 C70 90 110 120 150 80 S210 40 225 30" stroke="hsl(200 28% 80%)" stroke-width="4" fill="none" stroke-dasharray="3 12" stroke-linecap="round"/>' +
      '<circle cx="20" cy="120" r="9" fill="' + C.apricot + '" class="anim-breathe"/>' +
      '<circle cx="225" cy="30" r="7" fill="hsl(200 28% 80%)"/></svg>';
  }

  function logo() {
    return '<span class="logo"><svg viewBox="0 0 44 44" class="logo-mark" aria-hidden="true" focusable="false">' +
      '<circle cx="22" cy="22" r="21" fill="#e5eeaf"/>' +
      '<path d="M9 30 C16 22 22 28 28 20 S35 12 36 11" stroke="#173e33" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<circle cx="36" cy="11" r="3.5" fill="#a65c29"/></svg>' +
      '<span class="logo-text"><span class="logo-ar font-display">خطوة نفس</span><span class="logo-en" dir="ltr">KHOTWAT NAFAS</span></span></span>';
  }

  /* أيقونات خطية بسيطة (بديل محلي عن مكتبة الأيقونات) */
  var P = {
    arrowLeft: '<path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>',
    arrowRight: '<path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    checkCircle: '<circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/>',
    xCircle: '<circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    play: '<path d="m8 5 12 7-12 7z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M9 5v14m6-14v14"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>',
    alert: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4M12 16h.01"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
    bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"/>',
    printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    footprints: '<path d="M4 16v-2.4C4 11.5 3 10.5 3 8c0-2.7 1.5-6 4.5-6C9.4 2 10 3.8 10 5.5c0 3.1-2 5.7-2 8.7V16a2 2 0 1 1-4 0z"/><path d="M20 20v-2.4c0-2.1 1-3.1 1-5.6 0-2.7-1.5-6-4.5-6C14.6 6 14 7.8 14 9.5c0 3.1 2 5.7 2 8.7V20a2 2 0 1 0 4 0z"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    sprout: '<path d="M7 20h10"/><path d="M12 20v-9"/><path d="M12 11C12 7 9 4 4 4c0 4 3 7 8 7z"/><path d="M12 13c0-3 2.5-6 8-6 0 3.5-2.5 6-8 6z"/>',
    handHeart: '<path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/><path d="M7 20l1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.8-2.9l-4.2 3.9"/><path d="M2 15l6 6"/><path d="M19.5 8.5A2.4 2.4 0 0 0 16 5.3a2.4 2.4 0 0 0-3.5 3.2L16 12z"/>',
    message: '<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.7A8.5 8.5 0 1 1 21 11.5z"/><path d="M15.8 9.6a1.8 1.8 0 0 0-3.3-1 1.8 1.8 0 0 0-3.3 1c0 1.9 3.3 3.7 3.3 3.7s3.3-1.8 3.3-3.7z"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14L21 3"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    bookmark: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M10 2v8l3-2 3 2V2"/>',
    lungs: '<path d="M12 3v8"/><path d="M12 11c-1-2-2-4-3-5-2 1-4 4-5 7-1 3-1 6 1 7 2 1 5-1 7-4"/><path d="M12 11c1-2 2-4 3-5 2 1 4 4 5 7 1 3 1 6-1 7-2 1-5-1-7-4"/><path d="M9 10l3 3 3-3"/>',
    airflow: '<path d="M3 7h11a3 3 0 1 0-3-3"/><path d="M2 12h16a3 3 0 1 1-3 3"/><path d="M4 17h7a3 3 0 1 0-3 3"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    progress: '<path d="M3 20V13h5v7M10 20V8h5v12M17 20V4h5v16"/>'
  };

  function icon(name, className) {
    return '<svg viewBox="0 0 24 24" class="icon ' + (className || "") + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (P[name] || "") + "</svg>";
  }

  window.KN_ART = { heroScene: heroScene, domainGlyph: domainGlyph, lessonArt: lessonArt, emptyPath: emptyPath, logo: logo, icon: icon };
})();
