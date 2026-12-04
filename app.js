const FEATURE_FLAGS = Object.freeze({
  smallTalk: false,
  cloudSync: false
});

const STORAGE_KEY = "possum_school_multi_state_v4";

class StorageService {
  static defaultCourseProgress() {
    return {
      xp: 0,
      currentClusterIndex: 0,
      clusterScores: {}
    };
  }

  static defaultState() {
    return {
      userId: null,
      updatedAt: "2026-12-04T00:00:00.000Z",
      activeCourseId: "pl-b2",
      freeAccessMode: false,
      reduceMotion: false,
      progressByCourse: {
        "pl-b2": StorageService.defaultCourseProgress(),
        "en-a1": StorageService.defaultCourseProgress()
      }
    };
  }

  static normalizeCourseProgress(rawProg, courseId) {
    const base = StorageService.defaultCourseProgress();
    if (!rawProg || typeof rawProg !== "object") return base;
    const courseObj = typeof COURSES !== "undefined" ? COURSES[courseId] : null;
    const maxIdx = Math.max(0, (courseObj ? courseObj.clusters.length : 3) - 1);

    const normalizedScores = {};
    if (rawProg.clusterScores && typeof rawProg.clusterScores === "object") {
      Object.entries(rawProg.clusterScores).forEach(([cid, sc]) => {
        if (sc && typeof sc === "object") {
          const m1 = Math.max(0, Number(sc.module1) || 0);
          const m2 = Math.max(0, Number(sc.module2) || 0);
          const m3 = Math.max(0, Number(sc.module3) || 0);
          normalizedScores[cid] = {
            module1: m1,
            module2: m2,
            module3: m3,
            total: m1 + m2 + m3,
            passed: Boolean(sc.passed)
          };
        }
      });
    }

    const totalFromScores = Object.values(normalizedScores).reduce((sum, item) => sum + item.total, 0);
    return {
      xp: Number.isFinite(Number(rawProg.xp)) ? Math.max(0, Number(rawProg.xp), totalFromScores) : totalFromScores,
      currentClusterIndex: Math.min(Math.max(0, Number(rawProg.currentClusterIndex) || 0), maxIdx),
      clusterScores: normalizedScores
    };
  }

  static normalizeState(raw) {
    const base = StorageService.defaultState();
    if (!raw || typeof raw !== "object") return base;
    const validCourses = typeof COURSES !== "undefined" ? Object.keys(COURSES) : ["pl-b2", "en-a1"];
    const activeCourseId = validCourses.includes(raw.activeCourseId) ? raw.activeCourseId : "pl-b2";

    const rawProgressMap = raw.progressByCourse && typeof raw.progressByCourse === "object" ? raw.progressByCourse : {};
    const progressByCourse = {};
    validCourses.forEach((cid) => {
      progressByCourse[cid] = StorageService.normalizeCourseProgress(rawProgressMap[cid], cid);
    });

    return {
      userId: raw.userId ?? null,
      updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : new Date().toISOString(),
      activeCourseId,
      freeAccessMode: Boolean(raw.freeAccessMode),
      reduceMotion: Boolean(raw.reduceMotion),
      progressByCourse
    };
  }

  static getState() {
    try {
      const serialized = window.localStorage.getItem(STORAGE_KEY);
      if (!serialized) {
        const initial = StorageService.defaultState();
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
        return initial;
      }
      return StorageService.normalizeState(JSON.parse(serialized));
    } catch (_) {
      return StorageService.defaultState();
    }
  }

  static _persist(nextState) {
    const payload = {
      ...StorageService.normalizeState(nextState),
      updatedAt: new Date().toISOString()
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return payload;
  }

  static evaluatePassCriteria(scores) {
    const m1 = Number(scores?.module1) || 0;
    const m2 = Number(scores?.module2) || 0;
    const m3 = Number(scores?.module3) || 0;
    const total = m1 + m2 + m3;
    const passed = total >= 42 && m1 >= 9 && m2 >= 12 && m3 >= 15;
    const failedModules = [];
    if (m1 < 9) failedModules.push({ module: 1, score: m1, required: 9, max: 15 });
    if (m2 < 12) failedModules.push({ module: 2, score: m2, required: 12, max: 20 });
    if (m3 < 15) failedModules.push({ module: 3, score: m3, required: 15, max: 25 });
    return { total, passed, failedModules };
  }

  static setActiveCourse(courseId) {
    const current = StorageService.getState();
    if (!COURSES[courseId]) return current;
    return StorageService._persist({
      ...current,
      activeCourseId: courseId
    });
  }

  static saveModuleScore(courseId, clusterId, moduleId, score) {
    const current = StorageService.getState();
    const courseProg = current.progressByCourse[courseId] || StorageService.defaultCourseProgress();
    const prevCluster = courseProg.clusterScores[clusterId] || {
      module1: 0,
      module2: 0,
      module3: 0,
      total: 0,
      passed: false
    };
    const safeScore = Math.max(0, Number(score) || 0);
    const updatedCluster = {
      ...prevCluster,
      [moduleId]: Math.max(prevCluster[moduleId] || 0, safeScore)
    };
    const evalRes = StorageService.evaluatePassCriteria(updatedCluster);
    updatedCluster.total = evalRes.total;
    updatedCluster.passed = prevCluster.passed || evalRes.passed;

    const nextClusterScores = {
      ...courseProg.clusterScores,
      [clusterId]: updatedCluster
    };
    const nextCourseXp = Object.values(nextClusterScores).reduce((acc, item) => acc + item.total, 0);

    return StorageService._persist({
      ...current,
      progressByCourse: {
        ...current.progressByCourse,
        [courseId]: {
          ...courseProg,
          xp: Math.max(courseProg.xp, nextCourseXp),
          clusterScores: nextClusterScores
        }
      }
    });
  }

  static unlockNextCluster(courseId) {
    const current = StorageService.getState();
    const courseObj = COURSES[courseId];
    const courseProg = current.progressByCourse[courseId];
    if (!courseObj || !courseProg) return current;

    const activeCluster = courseObj.clusters[courseProg.currentClusterIndex];
    if (!activeCluster) return current;

    const evalRes = StorageService.evaluatePassCriteria(courseProg.clusterScores[activeCluster.id]);
    if (!evalRes.passed) return current;

    const nextIdx = Math.min(courseObj.clusters.length - 1, courseProg.currentClusterIndex + 1);
    return StorageService._persist({
      ...current,
      progressByCourse: {
        ...current.progressByCourse,
        [courseId]: {
          ...courseProg,
          currentClusterIndex: nextIdx
        }
      }
    });
  }

  static setFreeAccess(bool) {
    const current = StorageService.getState();
    return StorageService._persist({
      ...current,
      freeAccessMode: Boolean(bool)
    });
  }

  static setReduceMotion(bool) {
    const current = StorageService.getState();
    return StorageService._persist({
      ...current,
      reduceMotion: Boolean(bool)
    });
  }

  static exportProgressCode() {
    const state = StorageService.getState();
    const jsonStr = JSON.stringify(state);
    const bytes = new TextEncoder().encode(jsonStr);
    let binary = "";
    bytes.forEach((b) => {
      binary += String.fromCharCode(b);
    });
    return window.btoa(binary);
  }

  static importProgressCode(base64OrJson) {
    if (typeof base64OrJson !== "string" || !base64OrJson.trim()) {
      return { ok: false, error: "Порожній код прогресу." };
    }
    const trimmed = base64OrJson.trim();
    let parsed = null;
    try {
      parsed = JSON.parse(trimmed);
    } catch (_) {
      try {
        const binary = window.atob(trimmed);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i += 1) {
          bytes[i] = binary.charCodeAt(i);
        }
        const decoded = new TextDecoder().decode(bytes);
        parsed = JSON.parse(decoded);
      } catch (err) {
        return { ok: false, error: "Некоректний формат JSON або Base64." };
      }
    }

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, error: "Код повинен містити об'єкт стану." };
    }

    const hasStructure =
      "progressByCourse" in parsed ||
      "activeCourseId" in parsed ||
      "freeAccessMode" in parsed ||
      "reduceMotion" in parsed;

    if (!hasStructure) {
      return { ok: false, error: "Структура JSON не відповідає формату Possum School v4." };
    }

    const saved = StorageService._persist(parsed);
    return { ok: true, state: saved };
  }
}

function normalizeAnswer(str) {
  return String(str || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function checkExercise1Answer(userValue, acceptedList) {
  const normUser = normalizeAnswer(userValue);
  if (!normUser) return false;
  return acceptedList.some((acc) => normalizeAnswer(acc) === normUser);
}

const AppState = {
  screen: "welcome", // 'welcome' | 'hub' | 'lesson' | 'result'
  selectedClusterOverride: null,
  activeModule: 1, // 1 | 2 | 3
  m2Step: "2A", // '2A' | '2B'
  lastFocusedInputId: null,
  settingsOpen: false,
  revealedVocab: {},
  m1ClosedAnswers: {},
  m1Checked: false,
  m1OpenShown: false,
  m2Ex1Inputs: {},
  m2Ex1Checked: false,
  m2Ex2Selects: {},
  m2Ex2Checked: false,
  m2Ex3Choices: {},
  m2Ex3Checked: false,
  m2DetectorSelectedToken: null,
  m2DetectorFound: {},
  m2DetectorStatusMsg: "",
  m3StepIndex: 0,
  m3StepChoices: {},
  m3StepChecked: false,
  m3SpeakingOpen: {},
  m3SpatialAnswers: {},
  m3SpatialChecked: false,
  importStatus: null
};

function getActiveCourse(state) {
  return COURSES[state.activeCourseId] || COURSES["pl-b2"];
}

function getActiveClusterIndex(state, course) {
  const prog = state.progressByCourse[course.id] || StorageService.defaultCourseProgress();
  if (state.freeAccessMode && AppState.selectedClusterOverride !== null) {
    return Math.min(Math.max(0, AppState.selectedClusterOverride), course.clusters.length - 1);
  }
  return Math.min(Math.max(0, prog.currentClusterIndex), course.clusters.length - 1);
}

function applyMotionPreference(state) {
  const systemReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const shouldReduce = Boolean(state.reduceMotion || systemReduced);
  document.documentElement.classList.toggle("reduced-motion", shouldReduce);
}

function insertDiacriticAtCursor(char) {
  const targetId = AppState.lastFocusedInputId;
  if (!targetId) return;
  const el = document.getElementById(targetId);
  if (!el) return;
  const start = el.selectionStart ?? el.value.length;
  const end = el.selectionEnd ?? el.value.length;
  const nextVal = el.value.slice(0, start) + char + el.value.slice(end);
  el.value = nextVal;
  AppState.m2Ex1Inputs[targetId] = nextVal;
  el.focus();
  const nextPos = start + char.length;
  el.setSelectionRange(nextPos, nextPos);
}

function renderCourseSwitcher(state) {
  return `
    <div class="course-switcher" role="tablist" aria-label="Вибір мовного курсу">
      ${Object.values(COURSES)
        .map((c) => {
          const isActive = c.id === state.activeCourseId;
          return `
            <button type="button" class="course-tab ${isActive ? "active" : ""}" data-switch-course="${c.id}">
              ${c.flag} ${c.shortTitle}
            </button>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderDiacriticsBar(course) {
  if (!Array.isArray(course.diacritics) || course.diacritics.length === 0) {
    return "";
  }
  return `
    <div class="diacritics-bar" role="group" aria-label="Панель спеціальних символів">
      ${course.diacritics
        .map((ch) => `<button type="button" class="diacritic-key" data-diacritic="${ch}">${ch}</button>`)
        .join("")}
    </div>
  `;
}

function renderSettingsModal(state) {
  if (!AppState.settingsOpen) return "";
  const course = getActiveCourse(state);
  const courseProg = state.progressByCourse[course.id] || StorageService.defaultCourseProgress();
  const exportedCode = StorageService.exportProgressCode();

  return `
    <div class="modal-backdrop" id="settings-backdrop">
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="Налаштування">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <h2 style="margin:0;font-size:20px;">Налаштування</h2>
          <button type="button" class="btn btn-secondary" id="close-settings-btn">Закрити</button>
        </div>

        <div class="card">
          <div style="font-weight:700;margin-bottom:8px;">Активний мовний курс</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            ${Object.values(COURSES)
              .map((c) => {
                const cXp = (state.progressByCourse[c.id]?.xp) || 0;
                const active = c.id === state.activeCourseId;
                return `
                  <button type="button" class="btn-chip ${active ? "selected" : ""}" data-switch-course="${c.id}">
                    <div><strong>${c.flag} ${c.shortTitle}</strong></div>
                    <div style="font-size:12px;color:var(--text-secondary);">${cXp} / 180 XP</div>
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>

        <div class="card">
          <label style="display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;">
            <span><strong>Відкрити всі уроки (Вільний доступ)</strong></span>
            <input type="checkbox" id="toggle-free-access" ${state.freeAccessMode ? "checked" : ""} />
          </label>

          ${
            state.freeAccessMode
              ? `<div style="margin-top:12px;display:flex;flex-direction:column;gap:8px;">
                  ${course.clusters
                    .map((cl, idx) => {
                      const sc = courseProg.clusterScores[cl.id]?.total || 0;
                      const isSel = getActiveClusterIndex(state, course) === idx;
                      return `
                        <button type="button" class="btn-chip ${isSel ? "selected" : ""}" data-select-free-cluster="${idx}" style="text-align:left;justify-content:space-between;display:flex;">
                          <span>Кластер ${cl.number}: ${cl.titleUa}</span>
                          <strong>${sc} / 60 XP</strong>
                        </button>
                      `;
                    })
                    .join("")}
                </div>`
              : ""
          }
        </div>

        <div class="card">
          <label style="display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;">
            <span><strong>Вимкнути анімації (Reduce Motion)</strong></span>
            <input type="checkbox" id="toggle-reduce-motion" ${state.reduceMotion ? "checked" : ""} />
          </label>
        </div>

        <div class="card">
          <h3 style="margin:0 0 8px;font-size:16px;">Резервна копія прогресу (Base64 / JSON)</h3>
          <textarea id="export-code-box" class="input-field" rows="3" readonly>${exportedCode}</textarea>
          <div style="margin-top:8px;">
            <button type="button" class="btn btn-secondary" id="copy-progress-btn">Скопіювати код прогресу</button>
          </div>

          <h4 style="margin:14px 0 6px;font-size:15px;">Відновити прогрес з коду</h4>
          <textarea id="import-code-input" class="input-field" rows="3" placeholder="Вставте код прогресу..."></textarea>
          <div style="margin-top:8px;">
            <button type="button" class="btn btn-secondary" id="import-progress-btn">Відновити</button>
          </div>
          ${
            AppState.importStatus
              ? `<div class="feedback-box ${AppState.importStatus.ok ? "feedback-success" : "feedback-error"}">${AppState.importStatus.message}</div>`
              : ""
          }
        </div>
      </div>
    </div>
  `;
}

function renderWelcomeScreen(state) {
  const motionClass = state.reduceMotion ? "" : "mascot-float";
  const course = getActiveCourse(state);
  const courseProg = state.progressByCourse[course.id] || StorageService.defaultCourseProgress();
  const hasProgress = courseProg.xp > 0;

  return `
    <div class="topbar">
      <div class="topbar-brand">
        <strong>Possum School</strong>
      </div>
      <button type="button" class="btn btn-secondary" id="open-settings-btn">⚙ Налаштування</button>
    </div>

    ${renderCourseSwitcher(state)}

    <div class="card" style="text-align:center;padding:22px 18px;">
      <img src="./media/possum_school_logo.jpg" alt="Талісман Possum School" class="mascot-hero ${motionClass}" />
      <h1 style="margin:0 0 6px;font-size:24px;">Possum School</h1>
      <p style="margin:0 0 12px;color:var(--text-secondary);">
        Навчальна платформа для україномовних: <strong>${course.flag} ${course.title}</strong>
      </p>
      <div style="margin-bottom:14px;">
        <span class="xp-pill">${hasProgress ? `Ваш прогрес: ${courseProg.xp} / 180 XP` : "Пакет 1 • 3 тематичні кластери"}</span>
      </div>
      <button type="button" class="btn btn-primary" id="welcome-start-btn">
        ${hasProgress ? "Продовжити навчання" : "Розпочати навчання"}
      </button>
    </div>
  `;
}

function renderHubScreen(state) {
  const motionClass = state.reduceMotion ? "" : "mascot-float";
  const course = getActiveCourse(state);
  const courseProg = state.progressByCourse[course.id] || StorageService.defaultCourseProgress();
  const clusterIdx = getActiveClusterIndex(state, course);
  const lesson = course.clusters[clusterIdx] || course.clusters[0];
  const scoreObj = courseProg.clusterScores[lesson.id] || { module1: 0, module2: 0, module3: 0, total: 0 };

  return `
    <div class="topbar">
      <div class="topbar-brand">
        <img src="./media/possum_school_logo.jpg" alt="Опосум" class="mascot-avatar ${motionClass}" />
        <div>
          <div style="font-weight:700;font-size:16px;">${course.flag} ${course.title}</div>
          <div style="font-size:13px;color:var(--text-secondary);">${course.mascotHint}</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <span class="xp-pill">${courseProg.xp} / 180 XP</span>
        <button type="button" class="btn btn-secondary" id="open-settings-btn" aria-label="Налаштування">⚙</button>
      </div>
    </div>

    ${renderCourseSwitcher(state)}

    ${
      state.freeAccessMode
        ? `<div class="card">
            <label for="hub-free-cluster-select" style="display:block;font-weight:600;margin-bottom:6px;">Вільний доступ — оберіть кластер:</label>
            <select id="hub-free-cluster-select" class="input-field">
              ${course.clusters
                .map(
                  (cl, idx) =>
                    `<option value="${idx}" ${idx === clusterIdx ? "selected" : ""}>Кластер ${cl.number}: ${cl.titleUa} (${cl.titleTarget})</option>`
                )
                .join("")}
            </select>
          </div>`
        : ""
    }

    <div class="card hero-card">
      <div class="hero-media-wrap">
        <img src="${lesson.image}" alt="${lesson.titleUa}" class="cluster-hero-img" />
        <span class="hero-step-badge">Крок ${lesson.number} з ${course.clusters.length} • ${lesson.duration}</span>
      </div>
      <div class="hero-card-body">
        <h2 style="margin:0 0 4px;font-size:20px;">${lesson.titleUa}</h2>
        <div style="font-size:14px;color:var(--text-secondary);margin-bottom:10px;">${lesson.titleTarget}</div>

        <div class="module-pills-row">
          <div class="mod-status-pill ${scoreObj.module1 >= 9 ? "done" : ""}">Модуль 1: ${scoreObj.module1}/15 XP</div>
          <div class="mod-status-pill ${scoreObj.module2 >= 12 ? "done" : ""}">Модуль 2: ${scoreObj.module2}/20 XP</div>
          <div class="mod-status-pill ${scoreObj.module3 >= 15 ? "done" : ""}">Модуль 3: ${scoreObj.module3}/25 XP</div>
        </div>

        <div class="feedback-box feedback-hint" style="margin-bottom:12px;">
          Для відкриття наступного уроку: <strong>≥ 70% (42 / 60 XP)</strong> та <strong>≥ 60%</strong> у кожному модулі. Поточний бал: <strong>${scoreObj.total} / 60 XP</strong>.
        </div>

        <button type="button" class="btn btn-primary" id="start-active-cluster-btn">
          ${scoreObj.total > 0 ? "Продовжити урок" : "Розпочати урок"}
        </button>
      </div>
    </div>
  `;
}

function renderModule1(lesson) {
  const m1 = lesson.module1;
  let closedCorrect = 0;
  m1.closedQuestions.forEach((q) => {
    if (AppState.m1ClosedAnswers[q.id] === q.correct) closedCorrect += 1;
  });

  return `
    <div class="card">
      <h3 style="margin:0 0 10px;">1.1. Ключова лексика (8 слів/фраз)</h3>
      ${m1.vocabulary
        .map((v, idx) => {
          const isOpen = Boolean(AppState.revealedVocab[idx]);
          return `
            <div class="card" style="padding:12px;margin-bottom:8px;background:var(--bg-primary);">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <strong>${v.term}</strong>
                <button type="button" class="btn btn-secondary vocab-toggle-btn" data-vocab-idx="${idx}" style="min-height:40px;padding:6px 10px;font-size:13px;">
                  ${isOpen ? "Сховати переклад" : "Переклад UA"}
                </button>
              </div>
              <div style="font-size:13px;color:var(--text-secondary);margin-top:4px;">${m1.vocabLabel}: ${v.extra}</div>
              ${isOpen ? `<div class="feedback-box feedback-hint" style="margin-top:8px;"><strong>${v.translation}</strong></div>` : ""}
            </div>
          `;
        })
        .join("")}
    </div>

    <div class="card">
      <h3 style="margin:0 0 8px;">1.2. ${m1.readingTitle}</h3>
      ${m1.readingLines
        .map((line) => {
          const colonIdx = line.indexOf(":");
          if (colonIdx > 0 && colonIdx < 16) {
            const speaker = line.slice(0, colonIdx + 1);
            const rest = line.slice(colonIdx + 1);
            return `<p class="dialogue-line"><span class="speaker-name">${speaker}</span>${rest}</p>`;
          }
          return `<p style="margin:0 0 8px;">${line}</p>`;
        })
        .join("")}
    </div>

    <div class="card">
      <h3 style="margin:0 0 10px;">1.3. Перевірка розуміння (3 питання вибору + 1 відкрите)</h3>
      ${m1.closedQuestions
        .map((q, qIdx) => {
          const chosen = AppState.m1ClosedAnswers[q.id];
          return `
            <div style="margin-bottom:14px;">
              <div style="font-weight:600;margin-bottom:8px;">${qIdx + 1}. ${q.question}</div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${q.options
                  .map((opt) => {
                    let cls = "btn-chip";
                    if (chosen === opt) cls += " selected";
                    if (AppState.m1Checked) {
                      if (opt === q.correct) cls += " correct";
                      else if (chosen === opt) cls += " incorrect";
                    }
                    return `<button type="button" class="${cls} m1-closed-opt" data-qid="${q.id}" data-val="${opt}">${opt}</button>`;
                  })
                  .join("")}
              </div>
            </div>
          `;
        })
        .join("")}

      <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border-color);">
        <div style="font-weight:600;margin-bottom:8px;">4. Відкрите питання: ${m1.openQuestion.question}</div>
        <button type="button" class="btn btn-secondary" id="toggle-model-answer-btn">
          ${AppState.m1OpenShown ? "Сховати еталонну відповідь" : "Показати еталонну відповідь"}
        </button>
        ${
          AppState.m1OpenShown
            ? `<div class="feedback-box feedback-success" style="margin-top:10px;"><strong>Зразкова відповідь:</strong> ${m1.openQuestion.modelAnswer}</div>`
            : ""
        }
      </div>

      <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-secondary" id="check-m1-btn">Перевірити відповіді</button>
        <button type="button" class="btn btn-secondary" id="save-m1-btn">Зберегти бали Модуля 1</button>
      </div>
      ${
        AppState.m1Checked
          ? `<div class="feedback-box feedback-hint">Правильних відповідей у тестах: ${closedCorrect} / ${m1.closedQuestions.length}.</div>`
          : ""
      }
    </div>
  `;
}

function renderModule2(course, lesson) {
  const m2 = lesson.module2;
  const is2A = AppState.m2Step === "2A";

  return `
    <div class="stepper-row">
      <button type="button" class="step-pill ${is2A ? "active" : ""}" id="m2-step-2a">Крок 2А (Правила, Вправи 1–2)</button>
      <button type="button" class="step-pill ${!is2A ? "active" : ""}" id="m2-step-2b">Крок 2Б (Вправи 3–4)</button>
    </div>

    ${
      is2A
        ? `
          <details class="card">
            <summary style="font-weight:700;cursor:pointer;">Правило (UA) — натисніть, щоб розгорнути</summary>
            <div style="margin-top:10px;">
              ${m2.grammarRules.map((r) => `<p style="margin:0 0 8px;"><strong>${r.title}:</strong> ${r.content}</p>`).join("")}
            </div>
          </details>

          <div class="card">
            <h3 style="margin:0 0 10px;">${m2.exercise1.title}</h3>
            ${m2.exercise1.items
              .map((item) => {
                const val = AppState.m2Ex1Inputs[item.id] ?? "";
                const isOk = checkExercise1Answer(val, item.accepted);
                return `
                  <div style="margin-bottom:12px;">
                    <label for="${item.id}" style="display:block;font-weight:500;margin-bottom:6px;">${item.prompt}</label>
                    <input type="text" id="${item.id}" class="input-field m2-ex1-input" value="${val}" placeholder="Введіть коротку відповідь" />
                    ${
                      AppState.m2Ex1Checked
                        ? `<div class="feedback-box ${isOk ? "feedback-success" : "feedback-error"}">
                            ${isOk ? "Правильно!" : `Допустимі варіанти: <strong>${item.accepted.join(" / ")}</strong>`}
                          </div>`
                        : ""
                    }
                  </div>
                `;
              })
              .join("")}
            ${renderDiacriticsBar(course)}
            <div style="margin-top:10px;">
              <button type="button" class="btn btn-secondary" id="check-m2-ex1-btn">Перевірити Вправу 1</button>
            </div>
          </div>

          <div class="card">
            <h3 style="margin:0 0 10px;">${m2.exercise2.title}</h3>
            <p style="font-size:16px;line-height:1.85;">
              ${m2.exercise2.segments
                .map((seg) => {
                  if (seg.type === "text") return seg.value;
                  const selected = AppState.m2Ex2Selects[seg.id] || "";
                  let borderStyle = "";
                  if (AppState.m2Ex2Checked && selected) {
                    borderStyle =
                      selected === seg.answer
                        ? "border-color:#3E8E63;background:#EAF5EE;"
                        : "border-color:#C85A53;background:#FDF0EE;";
                  }
                  return `
                    <select class="select-inline m2-ex2-select" data-sel-id="${seg.id}" style="${borderStyle}">
                      <option value="">-- оберіть --</option>
                      ${seg.options.map((o) => `<option value="${o}" ${selected === o ? "selected" : ""}>${o}</option>`).join("")}
                    </select>
                  `;
                })
                .join("")}
            </p>
            <button type="button" class="btn btn-secondary" id="check-m2-ex2-btn">Перевірити Вправу 2</button>
          </div>
        `
        : `
          <div class="card">
            <h3 style="margin:0 0 10px;">${m2.exercise3.title}</h3>
            ${m2.exercise3.items
              .map((item) => {
                const chosen = AppState.m2Ex3Choices[item.id];
                return `
                  <div style="margin-bottom:14px;">
                    <div style="font-weight:600;margin-bottom:6px;">${item.prompt}</div>
                    <div style="display:flex;flex-direction:column;gap:8px;">
                      ${item.options
                        .map((opt) => {
                          let cls = "btn-chip";
                          if (chosen === opt) cls += " selected";
                          if (AppState.m2Ex3Checked) {
                            if (opt === item.answer) cls += " correct";
                            else if (chosen === opt) cls += " incorrect";
                          }
                          return `<button type="button" class="${cls} m2-ex3-opt" data-ex3-id="${item.id}" data-val="${opt}" style="text-align:left;justify-content:flex-start;">${opt}</button>`;
                        })
                        .join("")}
                    </div>
                  </div>
                `;
              })
              .join("")}
            <button type="button" class="btn btn-secondary" id="check-m2-ex3-btn">Перевірити Вправу 3</button>
          </div>

          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              <h3 style="margin:0;">${m2.exercise4.title}</h3>
              <span class="xp-pill">Знайдено помилок: ${Object.keys(AppState.m2DetectorFound).length} / 3</span>
            </div>
            <div class="detector-paragraph">
              ${m2.exercise4.tokens
                .map((tok) => {
                  const isFound = Boolean(AppState.m2DetectorFound[tok.id]);
                  const isSelected = AppState.m2DetectorSelectedToken === tok.id;
                  let cls = "detector-token";
                  if (isFound) cls += " found-error";
                  else if (isSelected) cls += " selected";
                  return `<span class="${cls}" data-tok-id="${tok.id}">${isFound ? AppState.m2DetectorFound[tok.id] : tok.text}</span>`;
                })
                .join(" ")}
            </div>

            ${
              AppState.m2DetectorStatusMsg
                ? `<div class="feedback-box feedback-hint" style="margin-top:10px;">${AppState.m2DetectorStatusMsg}</div>`
                : ""
            }

            ${(() => {
              const activeTok = m2.exercise4.tokens.find(
                (t) => t.id === AppState.m2DetectorSelectedToken && t.isError
              );
              if (!activeTok || AppState.m2DetectorFound[activeTok.id]) return "";
              return `
                <div class="card" style="margin-top:10px;background:var(--bg-primary);">
                  <div style="font-weight:600;margin-bottom:8px;">Оберіть варіант заміни для «${activeTok.text}»:</div>
                  <div style="display:flex;flex-direction:column;gap:8px;">
                    ${activeTok.candidates
                      .map(
                        (cand) =>
                          `<button type="button" class="btn-chip detector-cand-btn" data-tok-id="${activeTok.id}" data-cand="${cand}" style="text-align:left;justify-content:flex-start;">${cand}</button>`
                      )
                      .join("")}
                  </div>
                </div>
              `;
            })()}

            <div style="margin-top:12px;">
              <button type="button" class="btn btn-secondary" id="save-m2-btn">Зберегти бали Модуля 2</button>
            </div>
          </div>
        `
    }
  `;
}

function renderModule3(lesson) {
  const m3 = lesson.module3;
  const activeStep = m3.steps4[AppState.m3StepIndex] || m3.steps4[0];
  const chosenStepOpt = AppState.m3StepChoices[AppState.m3StepIndex];

  return `
    <div class="card hero-card">
      <img src="${lesson.image}" alt="${lesson.titleUa}" class="cluster-hero-img" />
      <div class="hero-card-body">
        <p style="margin:0;font-size:14px;color:var(--text-secondary);">${lesson.sceneDescription}</p>
      </div>
    </div>

    <div class="card">
      <h3 style="margin:0 0 8px;">3.1. 4-кроковий конструктор опису ілюстрації</h3>
      <div class="stepper-row">
        ${m3.steps4
          .map(
            (_, i) =>
              `<button type="button" class="step-pill ${i === AppState.m3StepIndex ? "active" : ""}" data-m3-step="${i}">Крок ${i + 1}</button>`
          )
          .join("")}
      </div>
      <div style="font-weight:700;margin-bottom:8px;">${activeStep.step}</div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${activeStep.options
          .map((opt) => {
            let cls = "btn-chip";
            if (chosenStepOpt === opt) cls += " selected";
            if (AppState.m3StepChecked && chosenStepOpt) {
              if (opt === activeStep.correct) cls += " correct";
              else if (chosenStepOpt === opt) cls += " incorrect";
            }
            return `<button type="button" class="${cls} m3-step-opt-btn" data-step-idx="${AppState.m3StepIndex}" data-val="${opt}" style="text-align:left;justify-content:flex-start;">${opt}</button>`;
          })
          .join("")}
      </div>
      <div style="margin-top:10px;">
        <button type="button" class="btn btn-secondary" id="check-m3-steps-btn">Перевірити конструктор опису</button>
      </div>
    </div>

    <div class="card">
      <h3 style="margin:0 0 8px;">3.2. Відкриті питання з розкривними кліше</h3>
      ${m3.speakingQuestions
        .map((sq, idx) => {
          const isOpen = Boolean(AppState.m3SpeakingOpen[idx]);
          return `
            <div style="margin-bottom:12px;">
              <div style="font-weight:600;margin-bottom:6px;">${idx + 1}. ${sq.question}</div>
              <button type="button" class="btn btn-secondary m3-speaking-btn" data-sq-idx="${idx}">
                ${isOpen ? "Сховати кліше та підказку" : "Показати кліше та підказку"}
              </button>
              ${
                isOpen
                  ? `<div class="feedback-box feedback-hint">
                      <div><strong>Кліше:</strong> ${sq.cliches}</div>
                      <div style="margin-top:4px;"><strong>Підказка:</strong> ${sq.arguments}</div>
                    </div>`
                  : ""
              }
            </div>
          `;
        })
        .join("")}
    </div>

    <div class="card">
      <h3 style="margin:0 0 8px;">3.3. ${m3.spatialTask.title}</h3>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
        ${m3.spatialTask.bank.map((phrase) => `<span class="xp-pill">${phrase}</span>`).join("")}
      </div>
      ${m3.spatialTask.items
        .map((item) => {
          const val = AppState.m3SpatialAnswers[item.id] || "";
          return `
            <div style="margin-bottom:10px;">
              <label for="${item.id}" style="display:block;font-size:15px;margin-bottom:4px;">${item.prompt}</label>
              <select id="${item.id}" class="input-field m3-spatial-select" data-sp-id="${item.id}">
                <option value="">-- оберіть варіант --</option>
                ${m3.spatialTask.bank.map((p) => `<option value="${p}" ${val === p ? "selected" : ""}>${p}</option>`).join("")}
              </select>
              ${
                AppState.m3SpatialChecked
                  ? `<div class="feedback-box ${val === item.answer ? "feedback-success" : "feedback-error"}">
                      ${val === item.answer ? "Правильно!" : `Правильна відповідь: <strong>${item.answer}</strong>`}
                    </div>`
                  : ""
              }
            </div>
          `;
        })
        .join("")}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
        <button type="button" class="btn btn-secondary" id="check-m3-spatial-btn">Перевірити просторову лексику</button>
        <button type="button" class="btn btn-primary" id="finish-cluster-btn">Завершити урок та перевірити результат</button>
      </div>
    </div>
  `;
}

function renderLessonScreen(state) {
  const course = getActiveCourse(state);
  const courseProg = state.progressByCourse[course.id] || StorageService.defaultCourseProgress();
  const clusterIdx = getActiveClusterIndex(state, course);
  const lesson = course.clusters[clusterIdx] || course.clusters[0];

  return `
    <div class="topbar">
      <button type="button" class="btn btn-secondary" id="back-to-hub-btn">× Хаб</button>
      <div style="font-weight:700;font-size:15px;text-align:center;">
        ${course.flag} Кластер ${lesson.number} • Модуль ${AppState.activeModule}/3
      </div>
      <div style="display:flex;align-items:center;gap:6px;">
        <span class="xp-pill">${courseProg.xp} XP</span>
        <button type="button" class="btn btn-secondary" id="open-settings-btn" aria-label="Налаштування">⚙</button>
      </div>
    </div>

    <div class="stepper-row">
      <button type="button" class="step-pill ${AppState.activeModule === 1 ? "active" : ""}" data-mod-tab="1">Модуль 1</button>
      <button type="button" class="step-pill ${AppState.activeModule === 2 ? "active" : ""}" data-mod-tab="2">Модуль 2</button>
      <button type="button" class="step-pill ${AppState.activeModule === 3 ? "active" : ""}" data-mod-tab="3">Модуль 3</button>
    </div>

    ${AppState.activeModule === 1 ? renderModule1(lesson) : ""}
    ${AppState.activeModule === 2 ? renderModule2(course, lesson) : ""}
    ${AppState.activeModule === 3 ? renderModule3(lesson) : ""}
  `;
}

function computeEarnedModuleScores(lesson) {
  let m1Score = 0;
  lesson.module1.closedQuestions.forEach((q) => {
    if (AppState.m1ClosedAnswers[q.id] === q.correct) m1Score += 4;
  });
  if (AppState.m1OpenShown) m1Score += 3;
  m1Score = Math.min(15, m1Score);

  let m2Score = 0;
  lesson.module2.exercise1.items.forEach((item) => {
    const val = AppState.m2Ex1Inputs[item.id] ?? "";
    if (checkExercise1Answer(val, item.accepted)) m2Score += 1.5;
  });
  lesson.module2.exercise2.segments.forEach((seg) => {
    if (seg.type === "select" && AppState.m2Ex2Selects[seg.id] === seg.answer) m2Score += 1.5;
  });
  lesson.module2.exercise3.items.forEach((item) => {
    if (AppState.m2Ex3Choices[item.id] === item.answer) m2Score += 2;
  });
  m2Score += Math.min(6, Object.keys(AppState.m2DetectorFound).length * 2);
  m2Score = Math.min(20, Math.round(m2Score));

  let m3Score = 0;
  lesson.module3.steps4.forEach((st, idx) => {
    if (AppState.m3StepChoices[idx] === st.correct) m3Score += 2;
  });
  const openCount = Object.values(AppState.m3SpeakingOpen).filter(Boolean).length;
  m3Score += Math.min(5, openCount * 2.5);
  const spatialTotal = lesson.module3.spatialTask.items.length;
  let spCorrect = 0;
  lesson.module3.spatialTask.items.forEach((it) => {
    if (AppState.m3SpatialAnswers[it.id] === it.answer) spCorrect += 1;
  });
  m3Score += Math.round((spCorrect / Math.max(1, spatialTotal)) * 12);
  m3Score = Math.min(25, Math.round(m3Score));

  return { module1: m1Score, module2: m2Score, module3: m3Score };
}

function renderResultScreen(state) {
  const course = getActiveCourse(state);
  const courseProg = state.progressByCourse[course.id] || StorageService.defaultCourseProgress();
  const clusterIdx = getActiveClusterIndex(state, course);
  const lesson = course.clusters[clusterIdx] || course.clusters[0];
  const savedScores = courseProg.clusterScores[lesson.id] || { module1: 0, module2: 0, module3: 0, total: 0 };
  const evalRes = StorageService.evaluatePassCriteria(savedScores);
  const motionClass = state.reduceMotion ? "" : "mascot-float";

  return `
    <div class="card" style="text-align:center;">
      <img src="./media/possum_school_logo.jpg" alt="Опосум" class="mascot-result ${motionClass}" />
      <h2 style="margin:0 0 6px;">Результат: Кластер ${lesson.number}</h2>
      <p style="margin:0 0 12px;color:var(--text-secondary);">
        Загальний бал: <strong>${evalRes.total} / 60 XP</strong> (поріг: ≥ 42 XP загалом та ≥ 60% у кожному модулі)
      </p>

      <div class="module-pills-row">
        <div class="mod-status-pill ${savedScores.module1 >= 9 ? "done" : "weak"}">
          Модуль 1: ${savedScores.module1}/15 ${savedScores.module1 < 9 ? "(потрібно ≥ 9)" : "✓"}
        </div>
        <div class="mod-status-pill ${savedScores.module2 >= 12 ? "done" : "weak"}">
          Модуль 2: ${savedScores.module2}/20 ${savedScores.module2 < 12 ? "(потрібно ≥ 12)" : "✓"}
        </div>
        <div class="mod-status-pill ${savedScores.module3 >= 15 ? "done" : "weak"}">
          Модуль 3: ${savedScores.module3}/25 ${savedScores.module3 < 15 ? "(потрібно ≥ 15)" : "✓"}
        </div>
      </div>

      ${
        evalRes.passed
          ? `<div class="feedback-box feedback-success">Вітаємо! Усі пороги пройдено — наступний кластер відкрито.</div>`
          : `<div class="feedback-box feedback-error">
              Майже вийшло! Підтягніть слабкі модулі:
              ${evalRes.failedModules.map((fm) => `Модуль ${fm.module} (${fm.score}/${fm.required} XP)`).join(", ")}.
            </div>`
      }

      <div style="margin-top:16px;display:flex;flex-direction:column;gap:8px;">
        ${
          evalRes.passed && clusterIdx < course.clusters.length - 1
            ? `<button type="button" class="btn btn-primary" id="unlock-next-btn">Перейти до наступного уроку</button>`
            : ""
        }
        ${
          !evalRes.passed && evalRes.failedModules.length > 0
            ? `<button type="button" class="btn btn-primary" id="retry-weak-module-btn" data-weak-mod="${evalRes.failedModules[0].module}">
                Повторити слабкий модуль (Модуль ${evalRes.failedModules[0].module})
              </button>`
            : ""
        }
        <button type="button" class="btn btn-secondary" id="result-to-hub-btn">Повернутися до хабу</button>
      </div>
    </div>
  `;
}

function renderBottomBar(state) {
  const course = getActiveCourse(state);
  const courseProg = state.progressByCourse[course.id] || StorageService.defaultCourseProgress();

  if (AppState.screen === "welcome") {
    return `
      <div class="bottom-bar">
        <div class="bottom-bar-inner">
          <button type="button" class="btn btn-primary" id="bottom-start-btn">
            ${courseProg.xp > 0 ? "Продовжити навчання" : "Розпочати навчання"}
          </button>
        </div>
      </div>
    `;
  }
  if (AppState.screen === "hub") {
    return `
      <div class="bottom-bar">
        <div class="bottom-bar-inner">
          <button type="button" class="btn btn-primary" id="bottom-open-active-btn">Розпочати / Продовжити урок</button>
        </div>
      </div>
    `;
  }
  if (AppState.screen === "lesson") {
    const nextMod = AppState.activeModule < 3 ? AppState.activeModule + 1 : null;
    return `
      <div class="bottom-bar">
        <div class="bottom-bar-inner">
          ${
            nextMod
              ? `<button type="button" class="btn btn-primary" id="bottom-next-mod-btn">Перейти до Модуля ${nextMod}</button>`
              : `<button type="button" class="btn btn-primary" id="bottom-finish-btn">Перевірити результат кластера</button>`
          }
        </div>
      </div>
    `;
  }
  return "";
}

function render() {
  const state = StorageService.getState();
  applyMotionPreference(state);

  const appRoot = document.getElementById("app");
  const modalRoot = document.getElementById("modal-root");

  let bodyHtml = "";
  if (AppState.screen === "welcome") {
    bodyHtml = renderWelcomeScreen(state);
  } else if (AppState.screen === "hub") {
    bodyHtml = renderHubScreen(state);
  } else if (AppState.screen === "lesson") {
    bodyHtml = renderLessonScreen(state);
  } else if (AppState.screen === "result") {
    bodyHtml = renderResultScreen(state);
  }

  appRoot.innerHTML = bodyHtml + renderBottomBar(state);
  modalRoot.innerHTML = renderSettingsModal(state);
  bindEvents();
}

function resetExerciseTransientState() {
  AppState.m2Step = "2A";
  AppState.m2DetectorSelectedToken = null;
  AppState.m2DetectorStatusMsg = "";
  AppState.m3StepIndex = 0;
}

function bindEvents() {
  const state = StorageService.getState();
  const course = getActiveCourse(state);
  const clusterIdx = getActiveClusterIndex(state, course);
  const lesson = course.clusters[clusterIdx] || course.clusters[0];

  document.getElementById("open-settings-btn")?.addEventListener("click", () => {
    AppState.settingsOpen = true;
    AppState.importStatus = null;
    render();
  });

  document.getElementById("close-settings-btn")?.addEventListener("click", () => {
    AppState.settingsOpen = false;
    render();
  });

  document.querySelectorAll("[data-switch-course]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetCourseId = btn.dataset.switchCourse;
      StorageService.setActiveCourse(targetCourseId);
      AppState.selectedClusterOverride = null;
      AppState.activeModule = 1;
      resetExerciseTransientState();
      render();
    });
  });

  document.getElementById("toggle-free-access")?.addEventListener("change", (e) => {
    StorageService.setFreeAccess(e.target.checked);
    if (!e.target.checked) {
      AppState.selectedClusterOverride = null;
    }
    render();
  });

  document.querySelectorAll("[data-select-free-cluster]").forEach((btn) => {
    btn.addEventListener("click", () => {
      AppState.selectedClusterOverride = Number(btn.dataset.selectFreeCluster) || 0;
      AppState.activeModule = 1;
      resetExerciseTransientState();
      render();
    });
  });

  document.getElementById("hub-free-cluster-select")?.addEventListener("change", (e) => {
    AppState.selectedClusterOverride = Number(e.target.value) || 0;
    AppState.activeModule = 1;
    resetExerciseTransientState();
    render();
  });

  document.getElementById("toggle-reduce-motion")?.addEventListener("change", (e) => {
    StorageService.setReduceMotion(e.target.checked);
    render();
  });

  document.getElementById("copy-progress-btn")?.addEventListener("click", () => {
    const box = document.getElementById("export-code-box");
    if (box) {
      box.select();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(box.value).catch(() => {});
      }
      AppState.importStatus = { ok: true, message: "Код прогресу скопійовано!" };
      render();
    }
  });

  document.getElementById("import-progress-btn")?.addEventListener("click", () => {
    const rawInput = document.getElementById("import-code-input")?.value || "";
    const res = StorageService.importProgressCode(rawInput);
    if (res.ok) {
      AppState.selectedClusterOverride = null;
      AppState.importStatus = { ok: true, message: "Прогрес успішно відновлено!" };
    } else {
      AppState.importStatus = { ok: false, message: res.error };
    }
    render();
  });

  const goHub = () => {
    AppState.screen = "hub";
    render();
  };

  document.getElementById("welcome-start-btn")?.addEventListener("click", goHub);
  document.getElementById("bottom-start-btn")?.addEventListener("click", goHub);

  const openActiveCluster = () => {
    AppState.activeModule = 1;
    resetExerciseTransientState();
    AppState.screen = "lesson";
    render();
  };

  document.getElementById("start-active-cluster-btn")?.addEventListener("click", openActiveCluster);
  document.getElementById("bottom-open-active-btn")?.addEventListener("click", openActiveCluster);

  document.getElementById("back-to-hub-btn")?.addEventListener("click", () => {
    AppState.screen = "hub";
    render();
  });

  document.querySelectorAll("[data-mod-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      AppState.activeModule = Number(btn.dataset.modTab) || 1;
      render();
    });
  });

  document.getElementById("bottom-next-mod-btn")?.addEventListener("click", () => {
    AppState.activeModule = Math.min(3, AppState.activeModule + 1);
    render();
  });

  const persistClusterAndShowResult = () => {
    const scores = computeEarnedModuleScores(lesson);
    StorageService.saveModuleScore(course.id, lesson.id, "module1", scores.module1);
    StorageService.saveModuleScore(course.id, lesson.id, "module2", scores.module2);
    StorageService.saveModuleScore(course.id, lesson.id, "module3", scores.module3);
    AppState.screen = "result";
    render();
  };

  document.getElementById("bottom-finish-btn")?.addEventListener("click", persistClusterAndShowResult);
  document.getElementById("finish-cluster-btn")?.addEventListener("click", persistClusterAndShowResult);

  // Module 1
  document.querySelectorAll(".vocab-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.vocabIdx);
      AppState.revealedVocab[idx] = !AppState.revealedVocab[idx];
      render();
    });
  });

  document.querySelectorAll(".m1-closed-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      AppState.m1ClosedAnswers[btn.dataset.qid] = btn.dataset.val;
      render();
    });
  });

  document.getElementById("toggle-model-answer-btn")?.addEventListener("click", () => {
    AppState.m1OpenShown = !AppState.m1OpenShown;
    render();
  });

  document.getElementById("check-m1-btn")?.addEventListener("click", () => {
    AppState.m1Checked = true;
    render();
  });

  document.getElementById("save-m1-btn")?.addEventListener("click", () => {
    const scores = computeEarnedModuleScores(lesson);
    StorageService.saveModuleScore(course.id, lesson.id, "module1", scores.module1);
    render();
  });

  // Module 2
  document.getElementById("m2-step-2a")?.addEventListener("click", () => {
    AppState.m2Step = "2A";
    render();
  });
  document.getElementById("m2-step-2b")?.addEventListener("click", () => {
    AppState.m2Step = "2B";
    render();
  });

  document.querySelectorAll(".m2-ex1-input").forEach((inp) => {
    inp.addEventListener("focus", () => {
      AppState.lastFocusedInputId = inp.id;
    });
    inp.addEventListener("input", (e) => {
      AppState.m2Ex1Inputs[inp.id] = e.target.value;
    });
  });

  document.querySelectorAll("[data-diacritic]").forEach((btn) => {
    btn.addEventListener("click", () => {
      insertDiacriticAtCursor(btn.dataset.diacritic);
    });
  });

  document.getElementById("check-m2-ex1-btn")?.addEventListener("click", () => {
    AppState.m2Ex1Checked = true;
    render();
  });

  document.querySelectorAll(".m2-ex2-select").forEach((sel) => {
    sel.addEventListener("change", (e) => {
      AppState.m2Ex2Selects[sel.dataset.selId] = e.target.value;
    });
  });

  document.getElementById("check-m2-ex2-btn")?.addEventListener("click", () => {
    AppState.m2Ex2Checked = true;
    render();
  });

  document.querySelectorAll(".m2-ex3-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      AppState.m2Ex3Choices[btn.dataset.ex3Id] = btn.dataset.val;
      render();
    });
  });

  document.getElementById("check-m2-ex3-btn")?.addEventListener("click", () => {
    AppState.m2Ex3Checked = true;
    render();
  });

  document.querySelectorAll(".detector-token").forEach((span) => {
    span.addEventListener("click", () => {
      const tokId = span.dataset.tokId;
      const tok = lesson.module2.exercise4.tokens.find((t) => t.id === tokId);
      AppState.m2DetectorSelectedToken = tokId;
      if (!tok || !tok.isError) {
        AppState.m2DetectorStatusMsg = "Тут помилки немає — продовжуйте пошук.";
      } else if (AppState.m2DetectorFound[tok.id]) {
        AppState.m2DetectorStatusMsg = `Цю помилку вже виправлено: «${AppState.m2DetectorFound[tok.id]}».`;
      } else {
        AppState.m2DetectorStatusMsg = tok.note || "Оберіть правильний варіант заміни.";
      }
      render();
    });
  });

  document.querySelectorAll(".detector-cand-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tokId = btn.dataset.tokId;
      const cand = btn.dataset.cand;
      const tok = lesson.module2.exercise4.tokens.find((t) => t.id === tokId);
      if (tok && cand === tok.correct) {
        AppState.m2DetectorFound[tok.id] = cand;
        AppState.m2DetectorSelectedToken = null;
        AppState.m2DetectorStatusMsg = `Виправлено: «${cand}». ${tok.note || ""}`;
      } else {
        AppState.m2DetectorStatusMsg = "Спробуйте інший варіант заміни.";
      }
      render();
    });
  });

  document.getElementById("save-m2-btn")?.addEventListener("click", () => {
    const scores = computeEarnedModuleScores(lesson);
    StorageService.saveModuleScore(course.id, lesson.id, "module2", scores.module2);
    render();
  });

  // Module 3
  document.querySelectorAll("[data-m3-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      AppState.m3StepIndex = Number(btn.dataset.m3Step) || 0;
      render();
    });
  });

  document.querySelectorAll(".m3-step-opt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sIdx = Number(btn.dataset.stepIdx) || 0;
      AppState.m3StepChoices[sIdx] = btn.dataset.val;
      render();
    });
  });

  document.getElementById("check-m3-steps-btn")?.addEventListener("click", () => {
    AppState.m3StepChecked = true;
    render();
  });

  document.querySelectorAll(".m3-speaking-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.sqIdx);
      AppState.m3SpeakingOpen[idx] = !AppState.m3SpeakingOpen[idx];
      render();
    });
  });

  document.querySelectorAll(".m3-spatial-select").forEach((sel) => {
    sel.addEventListener("change", (e) => {
      AppState.m3SpatialAnswers[sel.dataset.spId] = e.target.value;
    });
  });

  document.getElementById("check-m3-spatial-btn")?.addEventListener("click", () => {
    AppState.m3SpatialChecked = true;
    render();
  });

  // Result screen
  document.getElementById("unlock-next-btn")?.addEventListener("click", () => {
    StorageService.unlockNextCluster(course.id);
    AppState.selectedClusterOverride = null;
    AppState.activeModule = 1;
    resetExerciseTransientState();
    AppState.screen = "hub";
    render();
  });

  document.getElementById("retry-weak-module-btn")?.addEventListener("click", (e) => {
    const weakMod = Number(e.currentTarget.dataset.weakMod) || 1;
    AppState.activeModule = weakMod;
    AppState.screen = "lesson";
    render();
  });

  document.getElementById("result-to-hub-btn")?.addEventListener("click", () => {
    AppState.screen = "hub";
    render();
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

window.addEventListener("DOMContentLoaded", render);
