/* =====================================================================
   خطوة نفس — الحفظ المحلي (localStorage)
   المفتاح: khotwat-nafas:v1  — نفس الشكل المستخدم سابقاً:
   { focuses: [], goalId: null, otherGoalText: "", completedLessons: [], completedTasks: [] }
   ===================================================================== */
(function () {
  "use strict";

  var KEY = "khotwat-nafas:v1";
  var K = window.KN_CONTENT;
  var allLessons = K.LESSONS.concat(window.KN_LAB.lessons);

  function emptyData() {
    return { focuses: [], goalId: null, otherGoalText: "", completedLessons: [], completedTasks: [] };
  }

  function toSet(list) {
    var s = {};
    list.forEach(function (x) { s[x] = true; });
    return s;
  }

  var allTasks = K.GENERAL_TASKS.slice();
  K.GOALS.forEach(function (g) { allTasks = allTasks.concat(g.tasks); });

  var valid = {
    domains: toSet(K.DOMAINS.map(function (d) { return d.id; })),
    lessons: toSet(allLessons.map(function (l) { return l.id; })),
    goals: toSet(K.GOALS.map(function (g) { return g.id; })),
    tasks: toSet(allTasks.map(function (t) { return t.id; }))
  };

  /* يبقي فقط المعرّفات المعروفة، ويزيل التكرار */
  function cleanList(v, allowed) {
    if (!Array.isArray(v)) return [];
    var seen = {}, out = [];
    v.forEach(function (x) {
      if (typeof x === "string" && Object.prototype.hasOwnProperty.call(allowed, x) && !seen[x]) {
        seen[x] = true;
        out.push(x);
      }
    });
    return out;
  }

  function sanitize(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    return {
      focuses: cleanList(raw.focuses, valid.domains),
      goalId: typeof raw.goalId === "string" && Object.prototype.hasOwnProperty.call(valid.goals, raw.goalId) ? raw.goalId : null,
      otherGoalText: typeof raw.otherGoalText === "string" ? raw.otherGoalText.slice(0, 120) : "",
      completedLessons: cleanList(raw.completedLessons, valid.lessons),
      completedTasks: cleanList(raw.completedTasks, valid.tasks)
    };
  }

  /* status: "ok" | "blocked" | "corrupt" */
  function load() {
    var s;
    try {
      s = window.localStorage.getItem(KEY);
    } catch (e) {
      return { data: emptyData(), status: "blocked" };
    }
    if (!s) return { data: emptyData(), status: "ok" };
    try {
      var d = sanitize(JSON.parse(s));
      if (!d) return { data: emptyData(), status: "corrupt" };
      return { data: d, status: "ok" };
    } catch (e2) {
      return { data: emptyData(), status: "corrupt" };
    }
  }

  var loaded = load();
  var data = loaded.data;
  var status = loaded.status;
  var listeners = [];

  function persist() {
    if (status === "blocked" || status === "corrupt") return; // لا نكتب فوق البيانات التالفة قبل أن يقرر المستخدم
    try {
      window.localStorage.setItem(KEY, JSON.stringify(data));
    } catch (e) {
      status = "blocked";
    }
  }

  function emit(opts) {
    listeners.forEach(function (fn) { fn(opts || {}); });
  }

  function commit(opts) {
    persist();
    emit(opts);
  }

  function toggleIn(list, id) {
    return list.indexOf(id) >= 0 ? list.filter(function (x) { return x !== id; }) : list.concat([id]);
  }

  var Store = {
    KEY: KEY,
    allTasks: allTasks,
    allLessons: allLessons,
    get data() { return data; },
    get status() { return status; },
    subscribe: function (fn) { listeners.push(fn); },

    toggleFocus: function (id) {
      if (!valid.domains[id]) return;
      data.focuses = toggleIn(data.focuses, id);
      commit();
    },
    setGoal: function (id) {
      data.goalId = id && valid.goals[id] ? id : null;
      commit();
    },
    /* لا يعيد رسم الصفحة (silent) حتى لا يفقد حقل النص التركيز أو موضع المؤشر */
    setOtherText: function (t) {
      data.otherGoalText = String(t || "").slice(0, 120);
      persist();
      emit({ silent: true });
    },
    toggleLesson: function (id) {
      if (!valid.lessons[id]) return;
      data.completedLessons = toggleIn(data.completedLessons, id);
      commit();
    },
    toggleTask: function (id) {
      if (!valid.tasks[id]) return;
      data.completedTasks = toggleIn(data.completedTasks, id);
      commit();
    },
    /* يمسح مفتاح هذا الموقع فقط */
    resetAll: function () {
      try {
        window.localStorage.removeItem(KEY);
        window.localStorage.removeItem("khotwat-nafas:cat:v1");
        status = "ok";
      } catch (e) {
        status = "blocked";
      }
      data = emptyData();
      emit();
      return status === "ok";
    },
    dismissCorrupt: function () {
      status = "ok";
      commit();
    },
    progress: function () {
      var goal = data.goalId ? K.getGoal(data.goalId) : null;
      var active = K.GENERAL_TASKS.concat(goal ? goal.tasks : []).map(function (t) { return t.id; });
      var tasksDone = active.filter(function (id) { return data.completedTasks.indexOf(id) >= 0; }).length;
      var lessonsDone = data.completedLessons.length;
      var lessonsTotal = allLessons.length;
      var total = lessonsTotal + active.length;
      return {
        lessonsDone: lessonsDone,
        lessonsTotal: lessonsTotal,
        tasksDone: tasksDone,
        tasksTotal: active.length,
        activeTaskIds: active,
        percent: total ? Math.round(((lessonsDone + tasksDone) / total) * 100) : 0
      };
    }
  };

  window.KN_STORE = Store;
})();
